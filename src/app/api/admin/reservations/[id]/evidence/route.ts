import { z } from "zod";
import { getDatabase } from "@/lib/neon/database";
import { jsonError } from "@/lib/neon/http";
import { requireOwner } from "@/lib/neon/owner";
import { createEvidenceReadUrl } from "@/lib/neon/storage";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const owner = await requireOwner(request);
  if (owner.response) return owner.response;

  const { id } = await params;
  if (!z.string().uuid().safeParse(id).success) {
    return Response.json({ error: "Invalid reservation ID." }, { status: 400 });
  }

  try {
    const rows = await getDatabase()`
      SELECT evidence_object_key
      FROM reservation_requests
      WHERE id = ${id}::uuid
      LIMIT 1
    `;
    const key = rows[0]?.evidence_object_key;
    if (typeof key !== "string" || !key) {
      return Response.json({ error: "No transfer evidence is attached." }, { status: 404 });
    }

    const url = await createEvidenceReadUrl(key);
    return new Response(null, {
      status: 302,
      headers: {
        Location: url,
        "Cache-Control": "private, no-store",
        "Referrer-Policy": "no-referrer",
      },
    });
  } catch (error) {
    return jsonError(error, "Could not open private transfer evidence.");
  }
}
