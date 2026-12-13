# Neon and Vercel owner setup

The app uses Neon Postgres and Neon Object Storage through server-only API routes. The single owner signs in with credentials stored in Vercel's encrypted environment variables; there is no public registration or password-reset flow. The owner password is stored as a scrypt hash, never as plaintext. Reservation evidence is stored in a private bucket and is only opened through a short-lived URL after server-side owner authorization.

No Neon project, Vercel project configuration, credential, real reservation, or deployment has been created by the coding agent. Do not paste credentials, guest information, or transfer evidence into chat or Git.

## 1. Create a Neon project

1. Create a Neon project on the Free plan using the owner's Neon account.
2. Select an AWS region supported by Neon Object Storage. Current documented options include Ohio, N. Virginia, Frankfurt, and Singapore. Frankfurt is a practical latency choice for this Cairo business; choose the nearest supported region and align the Vercel function region if available.
3. Keep the project's connection string private. Use the pooled connection string for `DATABASE_URL` in the Vercel server environment.
4. Neon Free quotas and availability terms can change. At the time this guide was written, Free has limited database history and no scheduled snapshots; compute can scale to zero and cold-start. The owner accepted these risks. Confirm current limits before collecting real customer data.

Official references:

- [Neon pricing](https://neon.com/pricing)
- [Neon plans and limits](https://neon.com/docs/introduction/plans)
- [Neon regions](https://neon.com/docs/introduction/regions)
- [Neon CLI](https://neon.com/docs/cli)
- [Neon Object Storage setup](https://neon.com/docs/storage/get-started)

## 2. Provision Object Storage

The repository's `neon.ts` declares:

- `site-media`: public-read menu/site images.
- `transfer-evidence`: private transfer screenshots.

From the repository root, install/authenticate the Neon CLI if needed, link this working copy to the intended Neon project and production branch, then review the linked target before provisioning:

```powershell
npx neon@latest link
npx neon@latest branches list
npx neon@latest deploy
npx neon@latest env pull --file .env.local
```

Confirm that the CLI is linked to the correct production branch before `deploy`. The command provisions the buckets declared in `neon.ts` and pulls local connection/storage variables. The private evidence bucket must remain private; do not make it public or enable public listing. Keep `.env.local` untracked.

## 3. Apply the schema and seed the menu

In the Neon Console SQL Editor, run the complete file [`neon/migrations/20261213000100_owner_cms.sql`](../../neon/migrations/20261213000100_owner_cms.sql). It creates the owner CMS, site settings, reservation requests, audit events, and rate-limit tables. The app does not expose a database URL or Neon credentials to the browser; it uses server-side parameterized queries.

After confirming the menu in `content/menu.json` against the current owner-approved source, run locally:

```powershell
npm run db:seed
```

The seed is repeatable and imports the current categories, item names, and prices. It does not create descriptions or photos. Menu prices and placeholder photography still require owner verification before launch.

## 4. Configure the owner account locally

Create a strong unique password. Generate its scrypt hash in an interactive terminal; the password is not echoed:

```powershell
npm run owner:hash
```

Copy the printed `OWNER_PASSWORD_HASH` value directly into the local secret manager/Vercel environment form. Do not put the plaintext password in `.env.example`, source code, Git, screenshots, or chat.

Generate separate random secrets for `OWNER_SESSION_SECRET` and `RATE_LIMIT_SECRET` locally, for example:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

Set these server-only variables in `.env.local` for local verification:

- `DATABASE_URL`
- `OWNER_EMAIL`
- `OWNER_PASSWORD_HASH`
- `OWNER_SESSION_SECRET` (at least 32 characters)
- `RATE_LIMIT_SECRET` (at least 32 characters)
- `AWS_ENDPOINT_URL_S3`
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_REGION`
- `SITE_MEDIA_BUCKET=site-media`
- `EVIDENCE_BUCKET=transfer-evidence`

Never prefix these variables with `NEXT_PUBLIC_`. Changing `OWNER_SESSION_SECRET` invalidates existing admin sessions. To rotate the password, generate a new hash and update the environment variable; there is deliberately no public reset/signup endpoint.

## 5. Configure Vercel

1. Connect the owner-approved private GitHub repository to Vercel.
2. Add the same variables from step 4 to the Vercel project's server-side environment variables. Use Production for the production Neon branch; use a separate Neon branch and credentials for Preview/Development.
3. Use the same supported region for Neon and Vercel functions where practical.
4. Deploy only after the owner has reviewed the menu data, entered approved business settings, and verified the storage buckets and private access. The coding agent has not deployed this project.

The admin image uploader accepts WebP files up to 4 MB after browser-side resizing. Reservation transfer evidence is limited to 500 KB. Keep these limits in place for the Vercel-hosted API routes.

## 6. Keep reservation intake disabled until approved

Reservation intake is disabled by default and the public content API hides deposit details while disabled. In `/admin` → Reservation settings, the owner must explicitly enter and review:

- The real flat deposit amount in EGP.
- The approved receiving number and transfer methods.
- The valid arrival-time slots in `HH:MM` format.
- The maximum party size.
- Whether payer phone and transfer screenshot are independently required.

Only then enable reservation requests. These values have not been invented by the app. A request is always `pending_verification`; the manager must manually verify the transfer and confirm or reject it. Confirmation is blocked until the deposit is marked verified. The backend applies a limit of five reservation submissions per IP hash per hour and stores no raw IP address.

Before collecting real bookings, the owner must also decide the still-open operating schedule, capacity/lead-time rules, cancellation/refund policy, notification process, and retention/privacy policy for names, payer phone numbers, notes, and transfer evidence. The current schema does not enforce table capacity and does not send notifications.

## 7. Verify before launch

Run:

```powershell
npm run typecheck
npm test
npm run build
npm audit --omit=dev
```

Then verify on the deployed preview with owner-approved test credentials and synthetic data:

- Public visitors see only published categories/items.
- `/admin` requires the configured owner credentials.
- Anonymous writes to every admin endpoint return `401`.
- Public reservation submissions stay disabled until complete settings are enabled.
- A synthetic request remains pending; confirmation is unavailable until its deposit is marked verified.
- Transfer evidence is not publicly accessible; only the owner endpoint can mint the short-lived read URL.
- Site images are public, while evidence objects remain in the private bucket.
- Test Arabic/RTL and English/LTR on a phone-sized viewport.

Do not use real guest data or transfer images during validation.
