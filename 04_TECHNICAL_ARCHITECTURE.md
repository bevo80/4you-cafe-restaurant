# 04 — Proposed Technical Architecture

> This is a proposal for review, not authorization to create paid accounts, provision infrastructure, or deploy. Re-check current official documentation and pricing before implementation.

## 1. Proposed stack

- **Frontend/full-stack:** Next.js App Router + TypeScript.
- **Styling:** Tailwind CSS or the smallest styling setup that supports the approved design.
- **Deployment:** Vercel.
- **Database:** Supabase Postgres.
- **Admin authentication:** Supabase Auth using a server-side, cookie-aware Next.js integration.
- **Images:** Supabase Storage or another approved object store; use optimized responsive delivery.
- **Browser testing:** Playwright.
- **Performance:** Lighthouse plus field Core Web Vitals after launch.
- **Motion:** CSS-first; add a library only if the approved prototype needs it.

This stack is a starting proposal. The agent must validate current SDK guidance and hosting/database pricing before creating resources.

## 2. Suggested route structure

Public bilingual routes:

```text
/[locale]                 Arabic or English public experience
/[locale]/menu             Optional if a dedicated menu route is useful
/[locale]/reservation      Reservation request form
/admin/login               Staff sign-in
/admin                    Admin overview
/admin/menu               Menu management
/admin/reservations       Reservation inbox/list/calendar
/admin/reservations/[id]  Reservation detail and deposit review
/admin/settings           Business, language, deposit, and booking settings
```

Use a supported locale route segment, for example `ar` and `en`, and ensure the document `lang` and `dir` attributes are correct. The owner has confirmed two languages but has not yet confirmed the default language. Arabic-first is the proposed default.

Keep public and admin data access paths separate. A route being hard to guess does not replace authentication or authorization.

## 3. Rendering and performance strategy

### Public menu

- Prefer Server Components for the first render and menu data retrieval.
- Keep interactive Client Components small: language switch, category navigation, reservation form, and truly interactive details only.
- Avoid shipping admin code to the public menu bundle.
- Avoid loading all product images at full size on first paint.
- Use responsive image sizes and modern image formats; lazy-load below-the-fold content.
- Reserve image dimensions/aspect ratios to prevent layout shifts.
- Use font subsets and avoid loading many font weights.
- Keep initial HTML useful even if decorative JavaScript or animation fails.
- Avoid auto-play hero video, heavy WebGL, excessive carousels, scroll hijacking, or a full-page preloader.

### Motion

- CSS transitions for hover, tap, tabs, and simple reveals.
- Use IntersectionObserver only for small, progressive enhancements; the content must remain visible without it.
- Respect `prefers-reduced-motion`.
- Animate transform/opacity where possible; avoid layout-thrashing animations.
- Load any heavier motion library only where required.
- Do not delay menu readability or reservation form submission for an animation.

### Performance targets

Use the current Core Web Vitals “good” thresholds as goals at the 75th percentile:

- LCP ≤ 2.5 seconds.
- INP ≤ 200 milliseconds.
- CLS ≤ 0.1.

A single Lighthouse run is a lab measurement, not proof of real-user field performance. Record test device, network/CPU profile, route, build state, and date.

## 4. Bilingual data model

Arabic and English must cover all customer-facing content, including category names, item names, descriptions, booking labels, policy text, and validation messages.

Recommended options to evaluate:

- Separate translation tables (`category_translations`, `menu_item_translations`) for normalized relational content; or
- A JSON translation field where the data shape remains simple and strongly validated.

Choose one deliberately; do not mix patterns without reason. Missing translations must have a defined fallback or an owner-visible warning. Do not silently show empty strings.

RTL/LTR requirements:

- Set `dir="rtl"` for Arabic and `dir="ltr"` for English at the document/root level.
- Use logical CSS properties (`margin-inline`, `padding-inline`, `inset-inline`, etc.).
- Test mixed Arabic/Latin text, phone numbers, prices, and timestamps.
- Persist language choice and preserve the current page/category when switching languages where practical.

## 5. Suggested data entities

The final schema depends on the menu and booking interview. A starting model:

### `categories`
- `id`
- `sort_order`
- `is_published`
- `created_at`
- `updated_at`

### `category_translations`
- `category_id`
- `locale` (`ar` / `en`)
- `name`
- `description` (nullable)

### `menu_items`
- `id`
- `category_id`
- `price` (numeric; validate precision and non-negative value)
- `is_published`
- `is_available`
- `sort_order`
- `image_path` (nullable)
- `created_at`
- `updated_at`
- optional fields such as featured flag only after owner approval

### `menu_item_translations`
- `menu_item_id`
- `locale`
- `name`
- `description` (nullable)

Variants, sizes, paid extras, and item-specific pricing are not confirmed. Add normalized tables only if the owner confirms these requirements.

### `business_settings`
- Branch display name and address.
- Public phone number(s).
- Map link.
- Opening hours and weekly closure.
- Social links.
- Public brand/tagline content.
- Default locale and currency.

### `reservation_settings`
- Flat deposit amount per reservation and currency (currency still requires owner confirmation).
- Accepted transfer methods (InstaPay / Vodafone Cash).
- Receiving number(s).
- `collect_payer_phone` boolean: independently controls whether the deposit-sender phone field is displayed and required for new requests.
- `require_transfer_screenshot` boolean: independently controls whether the transfer image upload is displayed and required for new requests.
- Booking date range, allowed time slots, and party-size rules (pending owner decisions).

The payer-phone and transfer-screenshot settings are independent. Either, both, or neither may be enabled. Snapshot both booleans onto each reservation at submission so later admin changes do not alter the requirements or interpretation of an existing request. Turning a setting off only affects new requests; it must not delete previously submitted values or files.
- Cancellation / late-arrival policy.

Store secrets and privileged credentials in environment variables, never in the settings table or browser bundle.

### `reservations`
Suggested fields (adjust to approved flow):

- `id` / public-safe reference code.
- `guest_name`.
- `guest_phone` (only if owner approves a separate guest contact number; still open).
- `party_size`.
- `reservation_date` (date choice still needs explicit owner confirmation).
- `arrival_time` (guest-selected; confirmed).
- `deposit_amount_snapshot` and `currency` at time of submission.
- `payment_method` (InstaPay / Vodafone Cash, subject to enabled admin settings).
- `payer_phone` (nullable when `collect_payer_phone` is off).
- `collect_payer_phone_snapshot`.
- `require_transfer_screenshot_snapshot`.
- `proof_storage_path` (nullable when screenshot upload is off; if implemented, keep private).
- `status`.
- `guest_note` (optional and bounded; do not add unless useful).
- `admin_note` (private).
- `reviewed_by`, `reviewed_at`.
- `confirmed_by`, `confirmed_at`.
- `created_at`, `updated_at`.

A snapshot of the deposit amount is important: later admin changes must not alter the amount associated with an already-submitted request.

### `admin_profiles`
- Auth user ID.
- Role / active status.
- Minimal display name.

### `audit_log`
- Admin actor.
- Entity type and ID.
- Action.
- Timestamp.
- Before/after metadata for critical changes, excluding unnecessary sensitive data.

## 6. Reservation and deposit workflow

The version-one payment process is **manual transfer verification**. Do not integrate a payment gateway or claim an automated wallet transfer unless the owner explicitly changes scope and a supported provider contract is verified.

Proposed sequence, subject to owner confirmation:

1. Guest enters their name and number of people, and chooses an arrival time. A reservation date field must not be finalized until the owner explicitly confirms it.
2. Site displays the current flat deposit amount per reservation and the currently enabled transfer methods.
3. The form conditionally displays the deposit-sender phone field if `collect_payer_phone` is enabled. If displayed, it is required.
4. The form conditionally displays transfer screenshot upload if `require_transfer_screenshot` is enabled. If displayed, a valid image is required.
5. The two evidence settings are independent: either, both, or neither may be enabled by the admin.
6. Guest follows the on-screen InstaPay / Vodafone Cash instructions. Whether transfer happens before or after form submission remains an open owner decision.
7. Server validates all enabled fields and creates a `pending_verification` record, storing the deposit amount and the two evidence-setting values as snapshots.
8. Admin checks the transfer outside the website and reviews the payer phone and/or private screenshot when collected.
9. Admin records the verification outcome and explicitly confirms or rejects the reservation.
10. The guest sees a pending message until an authorized manager confirms; expose any later status only through an approved secure notification/status mechanism.

No payment gateway or automatic wallet verification is included in version one.

### Important booking safeguards

- Submission alone never confirms the booking.
- The guest must receive a clear pending acknowledgement and a reference code.
- Prevent duplicate submissions where practical (idempotency / duplicate detection).
- Validate party size, allowed time, phone number only when its admin-controlled field is enabled, and deposit values on the server. Validate the date only after the date requirement and booking rules are confirmed.
- Enforce the server-side setting snapshot: a client cannot omit a currently required field or force a field setting off.
- Use a transaction-safe capacity/slot check if the owner wants automatic slot limits.
- Do not expose the reservation inbox or customer records through public APIs.
- Do not let a public client set a reservation status or choose its own deposit amount.
- Use rate limiting and anti-spam protection that does not create excessive friction.
- Admin transitions should be explicit, logged, and resistant to double-click/race conditions.

## 7. Admin security model

- No public sign-up route.
- Create admin accounts through a controlled owner-approved process.
- Enforce authentication and role authorization on the server for every protected route, Server Action, and Route Handler.
- Enable Row Level Security on database tables exposed through the Supabase Data API.
- Public users may read only published menu/business information.
- Public booking submission should go through a validated server endpoint/action. Do not grant public access to read reservations or alter statuses.
- Admin users may read and update reservations only according to their authorized role.
- Store secret/service-role credentials only on trusted server runtimes; never expose them in `NEXT_PUBLIC_*`, browser JavaScript, logs, or Git.
- Keep transfer screenshots in a private storage bucket. Validate actual file type, size, and allowed image formats server-side; use generated object names, prevent public listing, and issue short-lived signed access only to authorized admins. Never expose screenshots through public menu routes or long-lived public URLs.
- Audit deposit verification, confirmation/rejection, amount changes, and changes to the receiving number.
- Use least-privilege roles and test access denial, not only the happy path.

## 8. Privacy and data minimization

Reservation records contain personal phone numbers and may contain payment evidence. Treat them as private customer data.

- Collect only fields required to process the reservation.
- Confirm whether the guest contact number and payer phone are different; avoid collecting duplicate phone numbers unnecessarily.
- Do not expose reservations in the public menu page source or client-side data payload.
- Limit who can view, export, and delete guest details.
- Define a retention period and deletion/archive policy with the owner before launch.
- Avoid logging full phone numbers, transfer details, or uploaded proof.
- If transfer screenshots are enabled, validate file type/size, keep the bucket private, and delete them under an owner-approved retention policy.
- Do not collect payer phone numbers or transfer screenshots when their corresponding admin setting is disabled.
- Present a short privacy notice near the reservation form. Final text requires owner/legal review.

## 9. Vercel and database locality

The public menu should be cacheable when its content is published, but reservation submission and admin routes must be dynamic and secure.

Before configuring function regions:

- Check the selected Supabase project's actual region.
- Place functions close to the database when supported, rather than assuming the default Vercel region is best.
- Test from Egypt and representative mobile connections.
- Do not cache authenticated admin responses or personal reservation data at a shared CDN layer.

## 10. Environment variables and deployment

The agent must create only a placeholder `.env.example`, never real credentials. Proposed variables may include:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
```

Use the currently supported Supabase key names and SDK guidance at implementation time. Secret keys must remain server-only. Never commit `.env.local`.

Do not create Vercel/Supabase projects, incur paid usage, configure a production domain, or publish live customer data without the owner's explicit approval.

## 11. Testing plan

- Unit-test price formatting, bilingual fallback, reservation validation, and status transitions.
- Playwright test Arabic RTL and English LTR on mobile and desktop viewports.
- Test form validation, duplicate submission, unavailable dates/times, and pending-state messaging.
- Test admin authorization, unauthorized access, and every mutation.
- Test that public clients cannot read reservations or change deposit/status fields.
- Test storage privacy if proof uploads are enabled.
- Run Lighthouse on a production build.
- Verify reduced motion and keyboard navigation.
- Test actual database/function latency from Egypt when the hosting region is chosen.

## 12. Official documentation to verify during implementation

Re-check these pages before choosing package versions or writing auth/region code; framework and provider APIs may change:

- Next.js App Router internationalization: https://nextjs.org/docs/app/guides/internationalization
- Supabase Auth with Next.js: https://supabase.com/docs/guides/auth/quickstarts/nextjs
- Supabase server-side auth / cookie-based SSR: https://supabase.com/docs/guides/auth/server-side
- Supabase Row Level Security: https://supabase.com/docs/guides/database/postgres/row-level-security
- Supabase Storage access control: https://supabase.com/docs/guides/storage/security/access-control
- Vercel Function regions: https://vercel.com/docs/functions/configuring-functions/region
- Playwright device emulation: https://playwright.dev/docs/emulation
- Core Web Vitals thresholds: https://web.dev/articles/defining-core-web-vitals-thresholds

Important: Supabase's current SSR helper package and server/client integration may evolve. Follow the current official Next.js quickstart, and do not copy an old middleware/proxy pattern without checking the installed Next.js major version.


## 13. GitHub repository and collaboration

Create a private GitHub repository named `4you-cafe-restaurant` before implementation, using the account already authenticated in VS Code. Inspect the active identity and existing remotes first. If GitHub CLI is not authenticated, ask the owner to connect it; never request credentials in chat. Do not overwrite existing remotes or force-push. Add a robust `.gitignore`; never commit `.env`, secrets, local database dumps, guest records, reservation exports, or deposit screenshots. See `07_GITHUB_REPOSITORY.md`.
