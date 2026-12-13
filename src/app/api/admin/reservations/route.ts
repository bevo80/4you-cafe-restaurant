import { z } from "zod";
import { getDatabase } from "@/lib/neon/database";
import { jsonError } from "@/lib/neon/http";
import { requireOwner } from "@/lib/neon/owner";
import type { ReservationRequest, ReservationStatus } from "@/types/domain";

type ReservationRow = {
  id: string;
  created_at: string;
  status: ReservationStatus;
  reservation_date: string;
  reservation_time: string;
  party_size: number;
  guest_name: string;
  guest_notes: string;
  payer_phone: string | null;
  payer_phone_enabled: boolean;
  transfer_proof_enabled: boolean;
  deposit_amount: string | number;
  deposit_status: "pending" | "verified" | "rejected";
  internal_note: string;
  transfer_method: string;
  evidence_object_key: string | null;
  reviewed_at: string | null;
  reviewed_by: string | null;
};

const statusSchema = z.enum(["pending_verification", "confirmed", "rejected"]);

export async function GET(request: Request) {
  const owner = await requireOwner(request);
  if (owner.response) return owner.response;

  const url = new URL(request.url);
  const statusValue = url.searchParams.get("status");
  if (statusValue && !statusSchema.safeParse(statusValue).success) {
    return Response.json({ error: "Invalid reservation status filter." }, { status: 400 });
  }

  try {
    const rows = await getDatabase()`
      SELECT id, created_at, status, reservation_date, reservation_time, party_size,
             guest_name, guest_notes, payer_phone, payer_phone_enabled,
             transfer_proof_enabled, deposit_amount, deposit_status, internal_note,
             transfer_method, evidence_object_key, reviewed_at, reviewed_by
      FROM reservation_requests
      WHERE (${statusValue}::text IS NULL OR status = ${statusValue})
      ORDER BY reservation_date DESC, reservation_time DESC, created_at DESC
      LIMIT 100
    `;

    const requests: ReservationRequest[] = (rows as ReservationRow[]).map((row) => ({
      id: row.id,
      createdAt: row.created_at,
      status: row.status,
      date: row.reservation_date,
      time: row.reservation_time,
      party: String(row.party_size),
      name: row.guest_name,
      notes: row.guest_notes,
      payerPhone: row.payer_phone || "",
      proof: "",
      evidenceEnabled: {
        payerPhone: row.payer_phone_enabled,
        transferProof: row.transfer_proof_enabled,
      },
      deposit: String(row.deposit_amount),
      depositStatus: row.deposit_status,
      internalNote: row.internal_note,
      transferMethod: row.transfer_method,
      hasEvidence: Boolean(row.evidence_object_key),
      reviewedAt: row.reviewed_at || undefined,
      reviewedBy: row.reviewed_by || undefined,
    }));

    return Response.json(requests, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    return jsonError(error, "Could not load reservation requests.");
  }
}
