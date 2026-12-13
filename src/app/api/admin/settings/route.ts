import { getDatabase } from "@/lib/neon/database";
import { jsonError } from "@/lib/neon/http";
import { requireOwner, requireSameOrigin } from "@/lib/neon/owner";
import { settingsSchema } from "@/lib/neon/schemas";

export async function PUT(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;

  const owner = await requireOwner(request);
  if (owner.response) return owner.response;

  const parsed = settingsSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message || "Settings are invalid." },
      { status: 400 }
    );
  }

  const settings = parsed.data;
  const deposit = settings.deposit === "" ? null : Number(settings.deposit);
  try {
    await getDatabase()`
      INSERT INTO site_settings (
        id, translations, media, deposit_amount, collect_payer_phone,
        require_transfer_proof, receiving_number, accepted_transfer_methods,
        address_ar, address_en, map_url, booking_enabled, available_times,
        max_party_size, updated_at
      )
      VALUES (
        'global', ${JSON.stringify(settings.translations)}::jsonb,
        ${JSON.stringify(settings.media)}::jsonb, ${deposit},
        ${settings.reservationOptions.payerPhone},
        ${settings.reservationOptions.transferProof},
        ${settings.receivingNumber.trim()},
        ${JSON.stringify(settings.acceptedTransferMethods)}::jsonb,
        ${settings.business.addressAr.trim()}, ${settings.business.addressEn.trim()},
        ${settings.business.mapUrl.trim()},
        ${settings.reservationOptions.bookingEnabled},
        ${JSON.stringify(settings.reservationOptions.availableTimes)}::jsonb,
        ${settings.reservationOptions.maxPartySize}, now()
      )
      ON CONFLICT (id) DO UPDATE SET
        translations = EXCLUDED.translations,
        media = EXCLUDED.media,
        deposit_amount = EXCLUDED.deposit_amount,
        collect_payer_phone = EXCLUDED.collect_payer_phone,
        require_transfer_proof = EXCLUDED.require_transfer_proof,
        receiving_number = EXCLUDED.receiving_number,
        accepted_transfer_methods = EXCLUDED.accepted_transfer_methods,
        address_ar = EXCLUDED.address_ar,
        address_en = EXCLUDED.address_en,
        map_url = EXCLUDED.map_url,
        booking_enabled = EXCLUDED.booking_enabled,
        available_times = EXCLUDED.available_times,
        max_party_size = EXCLUDED.max_party_size,
        updated_at = now()
    `;
    return Response.json({ success: true });
  } catch (error) {
    return jsonError(error, "Could not save site settings.");
  }
}
