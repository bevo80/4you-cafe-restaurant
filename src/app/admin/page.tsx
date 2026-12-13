import type { Metadata } from "next";
import { AdminClient } from "@/components/AdminClient";
import { getDatabase, hasDatabaseConfig } from "@/lib/neon/database";
import { getServerOwner } from "@/lib/neon/owner";
import { hasOwnerAuthConfig } from "@/lib/neon/owner-auth";
import { hasRateLimitConfig } from "@/lib/neon/rate-limit";

export const metadata: Metadata = {
  title: "4YOU — Owner CMS",
  robots: {
    index: false,
    follow: false,
  },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!hasDatabaseConfig() || !hasOwnerAuthConfig() || !hasRateLimitConfig()) {
    return <AdminClient state="setup" />;
  }

  try {
    const owner = await getServerOwner();
    if (!owner) return <AdminClient state="signed-out" />;
    await getDatabase()`SELECT 1`;
    return <AdminClient state="ready" email={owner.email} />;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Could not load the owner CMS:", message);
    return <AdminClient state="error" message="Neon is unavailable. Check server configuration and try again." />;
  }
}
