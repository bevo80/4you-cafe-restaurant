import { defineConfig } from "@neon/config/v1";

export default defineConfig({
  buckets: {
    "site-media": { access: "public_read" },
    "transfer-evidence": {},
  },
});
