import { createHmac } from "node:crypto";
import { getDatabase } from "@/lib/neon/database";

export function hasRateLimitConfig(): boolean {
  return Boolean(process.env.RATE_LIMIT_SECRET && process.env.RATE_LIMIT_SECRET.length >= 32);
}

export function clientIpHash(request: Request): string {
  const secret = process.env.RATE_LIMIT_SECRET;
  if (!hasRateLimitConfig() || !secret) {
    throw new Error("RATE_LIMIT_SECRET must contain at least 32 characters.");
  }

  const address =
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",").pop()?.trim() ||
    "unknown";
  return createHmac("sha256", secret).update(address).digest("hex");
}

export async function consumeRateLimit(
  request: Request,
  scope: string,
  limit: number
): Promise<boolean> {
  const ipHash = clientIpHash(request);
  const result = await getDatabase()`
    INSERT INTO api_rate_limits (scope, ip_hash, window_start, request_count)
    VALUES (${scope}, ${ipHash}, date_trunc('hour', now()), 1)
    ON CONFLICT (scope, ip_hash, window_start)
    DO UPDATE SET request_count = api_rate_limits.request_count + 1
      WHERE api_rate_limits.request_count < ${limit}
    RETURNING request_count
  `;

  await getDatabase()`
    DELETE FROM api_rate_limits
    WHERE window_start < now() - interval '2 hours'
  `;
  return result.length > 0;
}
