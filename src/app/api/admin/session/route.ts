import { z } from "zod";
import { jsonError } from "@/lib/neon/http";
import { consumeRateLimit, hasRateLimitConfig } from "@/lib/neon/rate-limit";
import {
  clearOwnerSessionCookie,
  createOwnerSession,
  hasOwnerAuthConfig,
  ownerSessionCookie,
  readOwnerSession,
  verifyOwnerPassword,
} from "@/lib/neon/owner-auth";
import { hasDatabaseConfig } from "@/lib/neon/database";
import { requireSameOrigin } from "@/lib/neon/owner";

const credentialsSchema = z.object({
  email: z.string().email().max(254),
  password: z.string().min(1).max(256),
});

export async function GET(request: Request) {
  if (!hasOwnerAuthConfig() || !hasDatabaseConfig() || !hasRateLimitConfig()) {
    return Response.json(
      { error: "Owner authentication and Neon database are not configured." },
      { status: 503 }
    );
  }

  const user = readOwnerSession(request.headers.get("cookie"));
  if (!user) {
    return Response.json({ error: "Sign in required." }, { status: 401 });
  }
  return Response.json({ email: user.email }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;

  if (!hasOwnerAuthConfig() || !hasDatabaseConfig() || !hasRateLimitConfig()) {
    return Response.json(
      { error: "Owner authentication and Neon database are not configured." },
      { status: 503 }
    );
  }

  try {
    if (!(await consumeRateLimit(request, "owner-login", 5))) {
      return Response.json(
        { error: "Too many sign-in attempts. Try again in an hour." },
        { status: 429 }
      );
    }

    const parsed = credentialsSchema.safeParse(await request.json());
    if (!parsed.success) {
      return Response.json({ error: "Enter a valid email and password." }, { status: 400 });
    }

    const valid = await verifyOwnerPassword(parsed.data.email, parsed.data.password);
    if (!valid) {
      return Response.json({ error: "Email or password is incorrect." }, { status: 401 });
    }

    const session = createOwnerSession(parsed.data.email);
    return Response.json(
      { email: parsed.data.email.trim().toLowerCase() },
      {
        headers: {
          "Cache-Control": "no-store",
          "Set-Cookie": ownerSessionCookie(session.value),
        },
      }
    );
  } catch (error) {
    return jsonError(error, "Could not sign in.");
  }
}

export async function DELETE(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;

  return Response.json(
    { success: true },
    {
      headers: {
        "Cache-Control": "no-store",
        "Set-Cookie": clearOwnerSessionCookie(),
      },
    }
  );
}
