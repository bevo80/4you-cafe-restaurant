import { randomUUID } from "node:crypto";
import { getDatabase } from "@/lib/neon/database";
import {
  jsonError,
  readLimitedFormData,
  RequestBodyTooLargeError,
} from "@/lib/neon/http";
import { consumeRateLimit, clientIpHash, hasRateLimitConfig } from "@/lib/neon/rate-limit";
import { requireSameOrigin } from "@/lib/neon/owner";
import { hasOwnerAuthConfig } from "@/lib/neon/owner-auth";
import {
  deleteObject,
  evidenceBucket,
  hasObjectStorageConfig,
  uploadObject,
} from "@/lib/neon/storage";

const MAX_PROOF_BYTES = 500 * 1024;
const MAX_REQUEST_BYTES = 1024 * 1024;

type ReservationSettings = {
  booking_enabled: boolean;
  deposit_amount: string | number | null;
  collect_payer_phone: boolean;
  require_transfer_proof: boolean;
  receiving_number: string;
  accepted_transfer_methods: unknown;
  available_times: unknown;
  max_party_size: number | null;
};

function parseStringArray(value: unknown): string[] {
  const parsed = typeof value === "string" ? JSON.parse(value) : value;
  if (!Array.isArray(parsed)) return [];
  return parsed.filter((item): item is string => typeof item === "string");
}

function isImage(buffer: Buffer, type: string): boolean {
  if (type === "image/jpeg") {
    return buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (type === "image/png") {
    return buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  }
  return (
    type === "image/webp" &&
    buffer.length >= 12 &&
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  );
}

function cairoToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export async function POST(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_REQUEST_BYTES) {
    return Response.json({ error: "Request exceeds the upload limit." }, { status: 413 });
  }

  if (!hasOwnerAuthConfig() || !hasRateLimitConfig()) {
    return Response.json(
      { error: "Reservation service is not configured." },
      { status: 503 }
    );
  }

  try {
    const settingsRows = await getDatabase()`
      SELECT booking_enabled, deposit_amount, collect_payer_phone,
             require_transfer_proof, receiving_number, accepted_transfer_methods,
             available_times, max_party_size
      FROM site_settings
      WHERE id = 'global'
      LIMIT 1
    `;
    const settings = settingsRows[0] as ReservationSettings | undefined;
    if (
      !settings?.booking_enabled ||
      settings.deposit_amount === null ||
      Number(settings.deposit_amount) <= 0 ||
      !settings.receiving_number.trim() ||
      !settings.max_party_size
    ) {
      return Response.json(
        { error: "Reservation requests are not currently available." },
        { status: 409 }
      );
    }

    const availableTimes = parseStringArray(settings.available_times);
    const acceptedMethods = parseStringArray(settings.accepted_transfer_methods);
    if (availableTimes.length === 0 || acceptedMethods.length === 0) {
      return Response.json(
        { error: "Reservation settings are incomplete." },
        { status: 409 }
      );
    }

    let formData: FormData;
    try {
      formData = await readLimitedFormData(request, MAX_REQUEST_BYTES);
    } catch (error) {
      if (error instanceof RequestBodyTooLargeError) {
        return Response.json({ error: "Request exceeds the upload limit." }, { status: 413 });
      }
      if (error instanceof TypeError || error instanceof SyntaxError) {
        return Response.json({ error: "Reservation form could not be read." }, { status: 400 });
      }
      throw error;
    }
    const getValue = (key: string) => {
      const value = formData.get(key);
      return typeof value === "string" ? value.trim() : "";
    };
    const guestName = getValue("name");
    const date = getValue("date");
    const time = getValue("time");
    const partySize = Number(getValue("party"));
    const transferMethod = getValue("transfer_method");
    const guestNotes = getValue("notes");
    const payerPhone = getValue("payer_phone");
    const proof = formData.get("proof");

    if (!guestName || guestName.length > 120) {
      return Response.json({ error: "Enter a valid guest name." }, { status: 400 });
    }
    const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T00:00:00Z`) : null;
    if (
      !parsedDate ||
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== date ||
      date < cairoToday()
    ) {
      return Response.json({ error: "Choose a valid reservation date." }, { status: 400 });
    }
    if (!availableTimes.includes(time)) {
      return Response.json({ error: "Choose one of the currently available times." }, { status: 400 });
    }
    if (
      !Number.isInteger(partySize) ||
      partySize < 1 ||
      partySize > settings.max_party_size
    ) {
      return Response.json({ error: "Choose a valid party size." }, { status: 400 });
    }
    if (!acceptedMethods.includes(transferMethod)) {
      return Response.json({ error: "Choose an accepted transfer method." }, { status: 400 });
    }
    if (guestNotes.length > 1200) {
      return Response.json({ error: "Notes must be 1,200 characters or fewer." }, { status: 400 });
    }
    if (settings.collect_payer_phone && (!payerPhone || payerPhone.length > 40)) {
      return Response.json({ error: "Enter the deposit sender's phone number." }, { status: 400 });
    }
    if (!settings.collect_payer_phone && payerPhone) {
      return Response.json({ error: "Payer phone collection is not enabled." }, { status: 400 });
    }

    let evidence: { body: Buffer; type: string; extension: string } | undefined;
    if (settings.require_transfer_proof) {
      if (!hasObjectStorageConfig()) {
        return Response.json(
          { error: "Private evidence storage is not configured." },
          { status: 503 }
        );
      }
      if (!(proof instanceof File) || proof.size === 0 || proof.size > MAX_PROOF_BYTES) {
        return Response.json({ error: "Attach a transfer image under 500 KB." }, { status: 400 });
      }
      const extensionByType: Record<string, string> = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
      };
      const extension = extensionByType[proof.type];
      const body = Buffer.from(await proof.arrayBuffer());
      if (!extension || !isImage(body, proof.type)) {
        return Response.json({ error: "Upload a valid JPEG, PNG, or WebP image." }, { status: 400 });
      }
      evidence = { body, type: proof.type, extension };
    } else if (proof instanceof File && proof.size > 0) {
      return Response.json({ error: "Transfer proof collection is not enabled." }, { status: 400 });
    }

    if (!(await consumeRateLimit(request, "reservation-submit", 5))) {
      return Response.json(
        { error: "Too many reservation requests. Try again later." },
        { status: 429 }
      );
    }

    const id = randomUUID();
    const evidenceKey = evidence
      ? `${new Date().toISOString().slice(0, 10)}/${id}.${evidence.extension}`
      : null;
    const ipHash = clientIpHash(request);

    try {
      if (evidence && evidenceKey) {
        await uploadObject({
          bucket: evidenceBucket(),
          key: evidenceKey,
          body: evidence.body,
          contentType: evidence.type,
          cacheControl: "private, no-store",
        });
      }

      const inserted = await getDatabase()`
        WITH saved AS (
          INSERT INTO reservation_requests (
            id, guest_name, guest_notes, reservation_date, reservation_time,
            party_size, transfer_method, payer_phone, payer_phone_enabled,
            transfer_proof_enabled, transfer_methods_snapshot, deposit_amount,
            evidence_object_key, ip_hash
          )
          VALUES (
            ${id}::uuid, ${guestName}, ${guestNotes}, ${date}::date, ${time},
            ${partySize}, ${transferMethod},
            ${settings.collect_payer_phone ? payerPhone : null},
            ${settings.collect_payer_phone}, ${settings.require_transfer_proof},
            ${JSON.stringify(acceptedMethods)}::jsonb, ${Number(settings.deposit_amount)},
            ${evidenceKey}, ${ipHash}
          )
          RETURNING id, status, deposit_status
        )
        INSERT INTO reservation_events (
          reservation_id, actor_user_id, event_type, new_status, deposit_status
        )
        SELECT id, NULL, 'request_created', status, deposit_status
        FROM saved
        RETURNING reservation_id
      `;

      if (inserted.length !== 1) {
        throw new Error("Reservation request was not saved.");
      }
    } catch (error) {
      if (evidenceKey) {
        try {
          await deleteObject(evidenceBucket(), evidenceKey);
        } catch (cleanupError) {
          console.error("Could not remove orphaned reservation evidence:", cleanupError);
        }
      }
      throw error;
    }

    return Response.json(
      { id, status: "pending_verification" },
      { status: 201, headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    return jsonError(error, "Could not submit the reservation request.");
  }
}
