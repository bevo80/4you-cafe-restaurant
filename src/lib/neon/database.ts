import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let cached: { url: string; query: NeonQueryFunction<false, false> } | undefined;

export function hasDatabaseConfig(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

export function getDatabase(): NeonQueryFunction<false, false> {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not configured.");
  }

  if (!cached || cached.url !== url) {
    cached = { url, query: neon(url) };
  }

  return cached.query;
}
