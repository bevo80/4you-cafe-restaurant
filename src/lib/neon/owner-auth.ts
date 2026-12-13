import { createHmac, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCallback);
const SESSION_COOKIE = "4you_owner_session";
const SESSION_TTL_SECONDS = 8 * 60 * 60;

export interface OwnerSession {
  email: string;
  expiresAt: number;
}

export function hasOwnerAuthConfig(): boolean {
  const email = process.env.OWNER_EMAIL?.trim();
  const passwordHash = process.env.OWNER_PASSWORD_HASH;
  const secret = process.env.OWNER_SESSION_SECRET;
  return Boolean(
    email &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
      passwordHash &&
      /^scrypt\$[a-f0-9]{32}\$[a-f0-9]{128}$/i.test(passwordHash) &&
      secret &&
      secret.length >= 32
  );
}

function sessionSecret(): string {
  const secret = process.env.OWNER_SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("OWNER_SESSION_SECRET must contain at least 32 characters.");
  }
  return secret;
}

function parsePasswordHash(value: string): { salt: Buffer; digest: Buffer } {
  const [algorithm, saltHex, digestHex, extra] = value.split("$");
  if (
    algorithm !== "scrypt" ||
    !saltHex ||
    !digestHex ||
    extra !== undefined ||
    !/^[a-f0-9]{32}$/i.test(saltHex) ||
    !/^[a-f0-9]{128}$/i.test(digestHex)
  ) {
    throw new Error("OWNER_PASSWORD_HASH must be a scrypt hash from the project helper.");
  }
  return { salt: Buffer.from(saltHex, "hex"), digest: Buffer.from(digestHex, "hex") };
}

export async function verifyOwnerPassword(
  email: string,
  password: string
): Promise<boolean> {
  const configuredEmail = process.env.OWNER_EMAIL?.trim().toLowerCase();
  const encodedHash = process.env.OWNER_PASSWORD_HASH;
  if (!configuredEmail || !encodedHash) {
    throw new Error("OWNER_EMAIL and OWNER_PASSWORD_HASH are not configured.");
  }

  const { salt, digest } = parsePasswordHash(encodedHash);
  const candidate = (await scrypt(password, salt, digest.length)) as Buffer;
  const passwordMatches = timingSafeEqual(candidate, digest);
  const emailMatches =
    email.trim().toLowerCase().length === configuredEmail.length &&
    timingSafeEqual(
      Buffer.from(email.trim().toLowerCase()),
      Buffer.from(configuredEmail)
    );
  return passwordMatches && emailMatches;
}

function signature(payload: string): Buffer {
  return createHmac("sha256", sessionSecret()).update(payload).digest();
}

export function createOwnerSession(email: string): {
  value: string;
  expiresAt: number;
} {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const encodedEmail = Buffer.from(email.trim().toLowerCase()).toString("base64url");
  const payload = `${encodedEmail}.${expiresAt}`;
  const value = `${payload}.${signature(payload).toString("base64url")}`;
  return { value, expiresAt };
}

export function readOwnerSession(cookieHeader: string | null): OwnerSession | null {
  const token = cookieHeader
    ?.split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${SESSION_COOKIE}=`))
    ?.slice(SESSION_COOKIE.length + 1);
  if (!token) return null;

  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [encodedEmail, expiresAtRaw, encodedSignature] = parts;
  const expiresAt = Number(expiresAtRaw);
  const ownerEmail = process.env.OWNER_EMAIL?.trim().toLowerCase();
  let email: string;
  try {
    email = Buffer.from(encodedEmail, "base64url").toString("utf8");
  } catch {
    return null;
  }
  if (
    !email ||
    !ownerEmail ||
    email !== ownerEmail ||
    !Number.isSafeInteger(expiresAt) ||
    expiresAt <= Math.floor(Date.now() / 1000)
  ) {
    return null;
  }

  try {
    const payload = `${encodedEmail}.${expiresAt}`;
    const expected = signature(payload);
    const actual = Buffer.from(encodedSignature, "base64url");
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
      return null;
    }
  } catch {
    return null;
  }

  return { email, expiresAt };
}

export function ownerSessionCookie(value: string): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${SESSION_COOKIE}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${SESSION_TTL_SECONDS}${secure}`;
}

export function clearOwnerSessionCookie(): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`;
}
