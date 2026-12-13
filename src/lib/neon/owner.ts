import { cookies } from "next/headers";
import { hasDatabaseConfig } from "@/lib/neon/database";
import {
  hasOwnerAuthConfig,
  readOwnerSession,
  type OwnerSession,
} from "@/lib/neon/owner-auth";

export type OwnerCheck =
  | { user: OwnerSession; response?: never }
  | { user?: never; response: Response };

export async function requireOwner(request: Request): Promise<OwnerCheck> {
  if (!hasDatabaseConfig() || !hasOwnerAuthConfig()) {
    return {
      response: Response.json(
        { error: "Owner authentication and Neon database are not configured." },
        { status: 503 }
      ),
    };
  }

  const session = readOwnerSession(request.headers.get("cookie"));
  if (!session) {
    return {
      response: Response.json({ error: "Sign in required." }, { status: 401 }),
    };
  }

  return { user: session };
}

export function requireSameOrigin(request: Request): Response | null {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) {
    return Response.json({ error: "Origin check failed." }, { status: 403 });
  }

  try {
    if (new URL(origin).host !== host) {
      return Response.json({ error: "Cross-origin request rejected." }, { status: 403 });
    }
  } catch {
    return Response.json({ error: "Origin check failed." }, { status: 403 });
  }

  return null;
}

export async function getServerOwner(): Promise<OwnerSession | null> {
  if (!hasOwnerAuthConfig()) return null;
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("4you_owner_session")?.value;
  return readOwnerSession(
    sessionCookie ? `4you_owner_session=${sessionCookie}` : null
  );
}
