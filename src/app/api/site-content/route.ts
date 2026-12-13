import { getPublicContent } from "@/lib/neon/content";
import { hasDatabaseConfig } from "@/lib/neon/database";
import { readOwnerSession } from "@/lib/neon/owner-auth";
import { jsonError } from "@/lib/neon/http";

export async function GET(request: Request) {
  if (!hasDatabaseConfig()) {
    return Response.json(
      { configured: false, error: "Neon database is not configured." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const session = readOwnerSession(request.headers.get("cookie"));
    const content = await getPublicContent(Boolean(session));
    return Response.json(
      { configured: true, ...content },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    return jsonError(error, "Could not load site content.");
  }
}
