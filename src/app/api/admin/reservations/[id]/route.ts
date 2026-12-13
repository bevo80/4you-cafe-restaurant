import { z } from "zod";
import { getDatabase } from "@/lib/neon/database";
import { jsonError } from "@/lib/neon/http";
import { requireOwner, requireSameOrigin } from "@/lib/neon/owner";

const updateSchema = z
  .object({
    status: z.enum(["confirmed", "rejected"]).optional(),
    depositStatus: z.enum(["verified", "rejected"]).optional(),
    internalNote: z.string().max(2000).optional(),
  })
  .refine(
    (update) =>
      update.status !== undefined ||
      update.depositStatus !== undefined ||
      update.internalNote !== undefined,
    "Choose an update to save."
  );

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;

  const owner = await requireOwner(request);
  if (owner.response) return owner.response;

  const { id } = await params;
  if (!z.string().uuid().safeParse(id).success) {
    return Response.json({ error: "Invalid reservation ID." }, { status: 400 });
  }

  const parsed = updateSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message || "Reservation update is invalid." },
      { status: 400 }
    );
  }
  const update = parsed.data;

  try {
    const rows = await getDatabase()`
      WITH updated AS (
        UPDATE reservation_requests
        SET
          status = COALESCE(${update.status ?? null}, status),
          deposit_status = COALESCE(${update.depositStatus ?? null}, deposit_status),
          internal_note = COALESCE(${update.internalNote ?? null}, internal_note),
          reviewed_at = CASE
            WHEN ${Boolean(update.status || update.depositStatus)} THEN now()
            ELSE reviewed_at
          END,
          reviewed_by = CASE
            WHEN ${Boolean(update.status || update.depositStatus)} THEN ${owner.user.email}
            ELSE reviewed_by
          END,
          updated_at = now()
        WHERE id = ${id}::uuid
          AND (${update.status ?? null}::text IS NULL OR status = 'pending_verification')
          AND (${update.depositStatus ?? null}::text IS NULL OR status = 'pending_verification')
          AND (
            ${update.status ?? null}::text IS DISTINCT FROM 'confirmed'
            OR COALESCE(${update.depositStatus ?? null}, deposit_status) = 'verified'
          )
        RETURNING id, status, deposit_status, internal_note
      ),
      logged AS (
        INSERT INTO reservation_events (
          reservation_id, actor_user_id, event_type, previous_status,
          new_status, deposit_status, internal_note
        )
        SELECT
          id, ${owner.user.email},
          CASE
            WHEN ${update.status ?? null}::text IS NOT NULL THEN 'reservation_status_changed'
            WHEN ${update.depositStatus ?? null}::text IS NOT NULL THEN 'deposit_reviewed'
            ELSE 'internal_note_updated'
          END,
          CASE
            WHEN ${update.status ?? null}::text IS NOT NULL THEN 'pending_verification'
            ELSE status
          END,
          status, deposit_status,
          CASE WHEN ${update.internalNote ?? null}::text IS NOT NULL THEN internal_note ELSE NULL END
        FROM updated
        RETURNING reservation_id
      )
      SELECT updated.id, updated.status, updated.deposit_status, updated.internal_note
      FROM updated
      INNER JOIN logged ON logged.reservation_id = updated.id
    `;

    if (rows.length === 0) {
      const existing = await getDatabase()`
        SELECT status FROM reservation_requests WHERE id = ${id}::uuid LIMIT 1
      `;
      return Response.json(
        {
          error: existing.length
            ? "This reservation can no longer be changed in its current state."
            : "Reservation not found.",
        },
        { status: existing.length ? 409 : 404 }
      );
    }

    return Response.json({ success: true, ...rows[0] });
  } catch (error) {
    return jsonError(error, "Could not update the reservation.");
  }
}
