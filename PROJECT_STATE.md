# 4YOU — Current Project State

> Update this file at the beginning/end of each work session and after every major phase change. See `10_CONTEXT_CONTINUITY_AND_HANDOFF.md`.

**Last updated:** 2026-12-13

**Project phase:** Neon/Vercel production preparation. The local Next.js app now has a Neon-backed owner CMS and reservation API; real booking intake remains disabled until owner settings are approved.
**Production implementation:** Code is pushed to the private GitHub repository; no Neon project, credentials, schema application, Vercel project configuration, or deployment has been created.
**Repository:** `bevo80/4you-cafe-restaurant` is private; `main` and `redesign` contain the project and setup record. `origin` points to this repo; the previous `4you` remote to `Bavleyhesham8/4you-cafe-restaurant` is preserved and was not changed. GitHub briefly reported the new repo public after its first push; it was changed to private immediately, but the exact exposure interval is unknown.

## Current status

- [x] Brand logo and old website screenshot received and included as reference assets.
- [x] Business name, one-branch status, bilingual Arabic/English direction, and premium/modern/creative visual direction recorded.
- [x] Public scope recorded: digital menu + table reservation request + admin dashboard.
- [x] Deposit rule recorded: fixed amount per reservation, configurable by management.
- [x] Payer phone and transfer screenshot are independent admin toggles; enabled fields are required for new requests.
- [x] InstaPay and Vodafone Cash receiving number supplied: `01039052308` (must still be verified for recipient/account ownership and use by both channels).
- [x] Booking requires guest name, party size, reservation date, and guest-selected arrival time.
- [x] No separate guest contact phone field; reservation form fields are admin-editable.
- [x] Guest transfers before confirmation; manager manually verifies and confirms the booking.
- [x] Private GitHub repository created and verified; brief, assets, research, and design-system workspace pushed.
- [x] UI Clone Skills installed and verified in WSL2 Ubuntu; three skills exposed to OpenCode.
- [x] Browser, screenshot, recording, image-analysis, and comparison tooling verified.
- [x] Seven inspiration references analyzed; reports and synthesis written.
- [x] Original design direction proposed with two alternates.
- [x] Owner approved “Gold Hour”.
- [x] Semantic token baseline with measured contrast written to `docs/design-system/tokens/`.
- [x] Currency confirmed as EGP; Arabic confirmed as the default language.
- [x] Current site designated as the menu source; 20 categories / 183 items captured, with no descriptions invented.
- [x] Licensed stock photography selected for the prototype; provenance recorded in `prototype/CREDITS.md`.
- [x] Local static prototype built for home, menu, and reservation request.
- [x] Visual QA at 1440×900, 390×844, and 320 px in Arabic and English; no horizontal overflow and no console errors.
- [x] Above-the-fold hero no longer depends on a scroll reveal; keyboard focus reveals any hidden panel.
- [x] Supplied Google Maps location embedded above the footer on all public pages, with a translated title and short-link CTA.
- [x] Scroll reveals, signature spotlight, desktop photo parallax, and cross-document route transition implemented with reduced-motion overrides.
- [x] Lighthouse 100 accessibility, 100 best practices, and 100 SEO with zero flagged failures on home, menu, and reserve.
- [x] Migration Phase 1 audit delivered in `AUDIT.md`; no migration code, branch, or dependency was created.
- [x] Migration Phase 2 parity port completed on `redesign` branch (Next.js 15 App Router + TypeScript strict + Tailwind v4 + Motion + GSAP; `tsc --noEmit`, 6 Vitest parity tests, and `next build` all pass).
- [x] Phase 3 UI primitives (`Button`, `Card`, `EmptyState`), `MotionConfig reducedMotion="user"`, page transition template, and desktop-only lazy-loaded GSAP ScrollTrigger storytelling completed on `redesign`.
- [x] Scroll/header progress, rAF-throttled menu scroll spy, fine-pointer-only plate motion, reduced-motion-aware scrolling, and reservation submit/result state polish applied on `redesign`.
- [x] Signature dish cards enter alternately from each side with mobile-scaled travel and rotation settling; map/location content uses the same lightweight reveal plus a compact gold bottom ornament.
- [ ] Phase 4 live browser Lighthouse & RTL/LTR visual verification (1440/390/320 px) on `redesign`.
- [ ] Owner visual sign-off on the prototype.
- [x] Owner approval of the Phase 2 Next.js stack, parity checklist, and visual direction.
- [ ] Deposit amount, opening hours/time slots, cancellation policy, additional staff roles, contact-number publication approval, numeral style, and final photography still required.
- [x] Owner CMS and server-backed reservation workflow migrated from Supabase to Neon Postgres/Object Storage; cloud configuration and migration execution remain pending.
- [ ] Replace the legacy broken `origin` remote with the verified repository (owner approval required).

## Confirmed owner information

- Business: 4YOU Cafe & Restaurant.
- Address supplied: `4st Shebin, Salah El Din Square, Heliopolis`.
- Brand direction: premium/luxury, modern, creative.
- Approved design direction: “Gold Hour” (warm ivory canvas, espresso text, burnished gold, editorial serif + modern bilingual sans).
- Languages: Arabic and English with a switch; Arabic is the default.
- Currency: EGP for menu prices and the reservation deposit.
- Branch count: one for now.
- Guest experience: browse menu and request a table reservation.
- Reservation fields confirmed: guest name, party size, date, arrival time.
- Guest contact phone: no separate field by default.
- Reservation form: admin can edit the fields.
- Deposit: one flat amount per reservation, set by admin; amount still unknown.
- Deposit evidence: independent admin toggles for payer phone and transfer screenshot.
- Deposit channels supplied: InstaPay and Vodafone Cash.
- Deposit receiving number supplied: `01039052308`; not approved for public deployment.
- Deposit timing: guest transfers before confirmation.
- Reservation confirmation: manual admin verification.
- Menu source: `https://4you-cafe-restaurant.vercel.app/` (captured 2026-12-11; owner re-verification pending).
- Prototype photography: licensed stock (Unsplash placeholders).

## Environment and tooling

- Host: OpenCode on Windows 11 Pro; toolkit runs in WSL2 Ubuntu 24.04.1 LTS.
- Verified: `uv 0.13.14`, Node `v26.15.0`, npm `11.21.3`, Python `3.12.3`, FFmpeg `N-129876`, ImageMagick `7.1.2-31`, `dssim 3.4.0`, `agent-browser 0.45.0`, Chrome for Testing `159.0.8154.59`.
- Details, commands, limitations, and owner actions: `research/TOOL_READINESS.md`.
- Repository setup and verification: `research/GITHUB_SETUP.md`.

## Design system

- Direction and experience architecture: `research/REFERENCE_SYNTHESIS.md`.
- Token source of truth: `docs/design-system/tokens/tokens.css`.
- Token roles, type scale, and measured contrast pairs: `docs/design-system/tokens/README.md`.
- Key rules: semantic tokens only; `--color-accent-text` for small gold text; `--color-border-strong` for controls; logical CSS properties; no Latin tracking on Arabic.
- Prototype implementation: `prototype/assets/css/app.css` consumes the token file directly.
- Not yet verified: font licenses/subsets, self-hosted Arabic delivery, numeral style, licensing of final photography.

## Local prototype

- Run from the repository root: `python -m http.server 4173`, then open `http://localhost:4173/prototype/`.
- Pages: `prototype/index.html`, `prototype/menu.html`, `prototype/reserve.html`.
- Data: `content/menu.json` — 20 categories, 183 items, real Arabic/English names and EGP prices; descriptions are empty in the source.
- Instructions, data status, and pre-launch checklist: `prototype/README.md`.
- Image/font/menu provenance and licensing limits: `prototype/CREDITS.md`.
- Visual evidence: `research/prototype-review/` plus local `tmp/proto/` captures (not part of production).
- The legacy static prototype reservation flow is a client-side simulation with localStorage and no notifications. The newer Next.js app uses the server-backed Neon workflow described in the current checkpoint.

## Reference research

- Intake: `research/REFERENCE_URLS.md`.
- Synthesis and approved direction: `research/REFERENCE_SYNTHESIS.md`.
- Individual reports: `research/references/REF-01` through `REF-07`.
- ThemeForest preview URLs were blocked by a Cloudflare verification page; public vendor demos were used instead. No bypass was attempted.
- Reference evidence lives under `tmp/ref/` and is not committed. Reports contain the observed conclusions and local paths.

## Current checkpoint — Neon CMS and production preparation (2026-12-13)

- Replaced the prior Supabase integration with Neon Postgres, Neon Object Storage, server API routes, and a single-owner scrypt password hash plus signed HttpOnly session. Managed Better Auth was researched but not adopted because its current SDK requires Next.js 16; the project remains on Next.js 15.
- CMS supports bilingual site content, category/dish editing and publishing, photo uploads, business details, and reservation settings/inbox. Public content omits unpublished entries and hides deposit details unless reservation settings and server configuration are complete.
- Reservation requests are server-submitted, rate-limited, and stored as `pending_verification`; the manager must manually verify the deposit before confirmation. Evidence is stored privately and accessed only through a short-lived owner-authorized URL. Intake remains disabled by default.
- Request bodies are capped while streaming; media uploads are limited to 4 MB, and evidence uploads to 500 KB. Production Zod dependency updated to patched v4.6.7; `npm audit --omit=dev` reports zero vulnerabilities.
- Validation: `npm run typecheck`, `npm test` (9/9), `npm run build`, and `npm audit --omit=dev` pass. Actual Neon database, bucket permissions, owner login, live uploads, and Vercel deployment are unverified because no cloud project or credentials exist.
- The menu seed data and placeholder photography still require owner verification. Do not enable real booking intake before the owner confirms the business rules and privacy/retention policy.

## Open owner questions (do not ask confirmed questions again)

- Deposit amount per reservation (currency is confirmed as EGP).
- Opening hours, weekly closure, bookable time slots/capacity, booking duration, lead time, cancellation/refund policy.
- Numeral style for prices (Western Arabic digits proposed) and Arabic typography details.
- Additional staff roles and permissions (one owner account with full CMS access is confirmed).
- Notifications to manager and guest (WhatsApp, SMS, email, or on-screen only).
- Confirm the business contact digit string `0120445558401002041538`, its split, and whether the numbers plus receiving number `01039052308` may be published.
- Final photography source and rights; replacement of prototype stock images.
- Exact address spelling; the map pin and short link are supplied. Social links, domain, and launch budget remain open.
- Approval to replace the broken `origin` remote.
- Production stack and architecture approval.

## Current next actions

1. Owner creates a Neon Free project in a supported Object Storage region, links the intended production branch with the Neon CLI, reviews the target, and provisions the declared buckets.
2. Owner applies the SQL migration, verifies the source menu and prices, then seeds the database using `npm run db:seed`.
3. Owner creates local/Vercel server-only environment variables and verifies owner login, CMS edits, uploads, and disabled reservation state using synthetic data.
4. Owner connects the approved private repository to Vercel, configures Preview/Production variables for separate Neon branches, then deploys a preview and verifies it before any production release.
5. Before enabling reservations, owner confirms deposit, transfer methods/number, hours/slots, maximum party size, capacity/lead-time rules, cancellation/refund policy, notifications, and privacy/retention.
6. Keep decisions and evidence in the repository; do not share secrets or guest data in chat.

## Frontend toolkit discovery checkpoint (2026-12-12)

- Read `FRONTEND_AI_TOOLKIT_SETUP.md` as requested. The repository contains a static HTML/CSS/vanilla JS prototype and no package manifest, framework, or production admin application.
- Existing project-local toolkit files are present in `.opencode/skills/`, `.agents/skills/`, and `.impeccable/`. Their install provenance and all host connections have not been verified in this Codex session. OpenCode config declares Motion MCP, but connection is unverified.
- Python 3.13.11, Node 24.14.0, and npm 11.9.0 were observed. Local preview at `http://localhost:4173/prototype/` returned HTTP 200. Existing public site remains `https://4you-cafe-restaurant.vercel.app/`.
- The working tree already contained uncommitted toolkit files and UI edits when inspected; they were preserved. No application files were changed during this discovery checkpoint.
- Owner now explicitly wants admin-managed menu images/prices, deposit amount, editable page elements/backgrounds, item imagery, and refined motion. This expands the eventual admin scope; current prototype has no authenticated/persistent admin capability.
- Detailed checkpoint and next action: `docs/frontend/PROGRESS.md`.
- Added a clearly labeled local admin concept at `prototype/admin.html`. It can edit menu prices/images, home headline/wallpaper, and deposit amount; the local public prototype reads those settings from this browser's localStorage.
- Admin is demonstration-only: no authentication, server, cross-device persistence, database, or protected image storage. It is not production administration.
- JavaScript syntax and HTTP page/resource checks pass. Visual/interactions browser test is blocked because `agent-browser` failed to start with `Wsl/Service/E_ACCESSDENIED`.
- Ran the UI UX Pro Max design-system and focused UX searches, Impeccable source detector, and applied local Emil motion guidance. Kept approved Gold Hour tokens when generic generated suggestions conflicted. Updated motion/component inventories.
- All 183 menu items now have category-mapped stock-image placeholders; these are not asserted to depict the named dishes and must be replaced with approved item photography before public use.
- Menu/reservation page heroes now use a subtle local interior photo treatment; admin-controlled home wallpaper uses a dark overlay. High-frequency admin list search does not animate rows.
- **Exact next action:** open `http://localhost:4173/prototype/admin.html`, `menu.html`, and `reserve.html` at desktop/mobile sizes for visual review; then approve the production stack and provide/approve actual menu photography before building real administration.

## Landing page polish checkpoint (2026-12-12)

- Refined landing hero CTA size, visual hierarchy, focus treatment, and fine-pointer press/hover feedback.
- Improved the home booking bar controls with larger touch targets, clearer label contrast, stronger dark-surface control borders, keyboard focus rings, and mobile stacking.
- Recorded the existing tokenized section reveal behavior and new CTA feedback in `docs/design-system/motion/README.md`.
- Booking fields, placeholder slot policy, and manual reservation confirmation behavior remain unchanged.
- **Next action:** run static/HTTP smoke checks; review the landing page at mobile and desktop when browser tooling is available.

## Landing surface / interaction checkpoint (2026-12-12)

- Header is now solid espresso with softer corners, improved active/hover contrast, shadow, and a 2px page scroll indicator.
- Landing hero and signature section have layered warm visual surfaces and restrained 4YOU-derived ornament. Story imagery and dark reservation band remain part of the visual rhythm.
- Existing scroll reveal behavior is complemented by a one-time section heading accent reveal and optional browser View Transitions between public pages.
- Reduced-motion overrides keep navigation transitions near instant and remove unnecessary movement. No new runtime dependency.
- Syntax check, HTTP 200 for home/menu/reserve/CSS, and `git diff --check` pass. Impeccable source detector reports one existing em-dash advisory in `reserve.html`; the new repeating stripe visual was removed after detector feedback.
- **Next action:** owner visually reviews the local prototype; browser automation remains unavailable in this environment.

## Reservation controls / local admin inbox checkpoint (2026-12-12)

- Admin has independent payer-phone and transfer-proof switches. Enabled fields are shown and required for new demo requests; disabled fields are hidden. Each request snapshots those settings.
- Demo reservation submissions are stored in browser localStorage and appear in the admin inbox as pending verification. A manager can manually confirm or reject; submission never auto-confirms.
- Admin can inspect proof image, payer phone, reservation details, notes, and deposit snapshot. Demo proof images are limited to 500KB. The duplicate EGP suffix was fixed.
- Reservation form/deposit cards have softer shapes and subtle image-backed surfaces.
- **Limit:** local browser storage only, no authentication/server/database. Use synthetic data only; there is no cross-browser/device sync.
- JS syntax checks, HTTP 200 for reserve/admin/scripts/CSS, and `git diff --check` passed. Browser interaction remains unverified due to the WSL browser launch failure.
- **Next action:** check the reserve form with both fields on, phone-only, proof-only, and both off; submit synthetic requests and verify manual status changes in the admin inbox.

## Admin content / glass surfaces checkpoint (2026-12-12)

- Recovered the admin menu list by removing a stale event listener targeting a deleted button. The error had halted the script before fetching menu JSON. Browser storage reads are normalized, and fetch failures now display an explicit message instead of a blank area.
- Chrome headless confirms 183 items and rendered editor rows. Reserve/admin scripts pass syntax checks; no browser console errors matched on those routes.
- Public header/footer now have translucent dark glass effects with backdrop blur where supported. The unmodified logo is presented in circular medallions. Reservation choices and admin evidence controls are rounded/circular.
- Follow-up visual fix: the footer medallion now uses a display copy of the supplied logo with its near-black background made transparent, so the circular frame does not show a rectangular patch or crop the artwork. The owner-provided source remains unchanged. Public page footers now use a new softly blurred warm interior photo. Asset source is linked in `prototype/CREDITS.md`; Unsplash license re-verification remains required before publication.
- **Next action:** owner reviews the local admin and public pages on desktop/mobile, then test payer-phone/proof toggle modes and manual booking status changes.

## Handoff snapshot (historical, 2026-12-12)

```text
CURRENT PHASE: "Gold Hour" local prototype plus browser-only admin/reservation inbox / owner review pending
LAST COMPLETED CHECKPOINT: Home, menu, and reservation prototype built and QA'd at 1440/390/320 in Arabic and English; docs updated with EGP, Arabic default, menu source, and stock-photo decisions.
CURRENT BRANCH / COMMIT: main @ latest commit (run `git log -1`)
WORKING TREE: Contains uncommitted toolkit, prototype, and documentation changes; inspect `git status` before editing.
ACTIVE FEATURE: Static local prototype with localStorage menu/editor settings and demo reservation inbox. No production backend/admin app exists.
FILES TO READ NEXT: AGENTS.md, PROJECT_STATE.md, OWNER_DECISIONS.md, prototype/README.md, prototype/CREDITS.md, research/REFERENCE_SYNTHESIS.md, docs/design-system/tokens/README.md.
BLOCKERS: Deposit amount, opening hours/slots/capacity, cancellation policy, admin roles/auth, contact publication approval, numeral style, final photography, production stack approval, `origin` approval.
OWNER INPUT NEEDED: Visual sign-off and the remaining policy/content items above.
EXACT NEXT ACTION: Verify local demo booking modes and manual inbox status in a browser; then collect remaining policy inputs and decide the production stack.
DO NOT REPEAT: Confirmed brand direction, approved "Gold Hour", languages/Arabic default, EGP, single branch, menu + reservation scope, flat admin-set deposit, independent evidence toggles, receiving number, manual confirmation, date + time, no separate guest phone, admin-editable form, transfer before confirmation, menu source, stock-photo prototype decision, completed tooling/reference research, token baseline, and the built/QA'd local prototype.
```


## Latest UI checkpoint ? booking bar (2026-12-12)

- Homepage date/time overlap fixed: form tracks are bounded, date input uses stable LTR numeric rendering, and the submit action gets a full row. Tablet and phone layouts progressively reduce to two and one columns.
- Headless Chrome visual captures confirm separation at 1400px and 700px widths. Phone CSS is in place; visual capture at 390px needs confirmation in the actual page/browser viewport.
- Exact next action: owner review at the local preview, especially the reservation strip on a phone-sized viewport.


## Vercel investigation / deployment authorization (2026-12-12)

- Owner requested deployment under Vercel account `Bavleyhesham8` after sharing a 404 screenshot for `4you-cafe-restaurant-three.vercel.app`. Deployment is now owner-authorized, subject to inspecting the destination/build settings first.
- Workspace has a static site in `prototype/`, no local Vercel project link/CLI/config. Recorded source URL is `4you-cafe-restaurant.vercel.app`, different from screenshot.
- Vercel connection is not active yet; owner needs to authorize the surfaced Vercel connection request. No remote deployment was changed.
- Exact next action: after connection, inspect the Vercel project's deployment status, domain assignment, and root/output directory; publish the prototype to the requested account only after confirming destination.


## Client preview scope confirmed (2026-12-12)

- Owner clarified the requested Vercel deployment is a preview for a client, not production booking operations. Deployment is authorized after verifying the target project/settings.
- Still blocked on Vercel account connection: connector is not linked and local `npx vercel whoami` failed while installing dependencies. No deployment has been created or changed.
- Exact next action: authorize Vercel connection as `Bavleyhesham8`, inspect the existing project and build/root settings, then deploy and verify the preview URL.


## Vercel access follow-up (2026-12-12)

- Vercel app now reports installed with one `Primary` connection. This workspace has no exposed Vercel project/deployment actions, so I cannot inspect the account's live settings directly.
- Vercel CLI fallback failed with `ENOSPC` during package download; no CLI setup or deployment occurred.
- Likely configuration to verify: this repository's site entry is `prototype/index.html`; if the Vercel project root is the repository root, its Root Directory should be `prototype`. This is a hypothesis until checked against the project's Build and Deployment settings/logs.
- Exact next action: review screenshots of Build and Deployment settings and latest Build Logs, or free disk space so the Vercel CLI can be installed and authenticated.


## Vercel 404 configuration recommendation (2026-12-12)

- Exact Root Directory: `prototype` (the static site's `index.html`, pages, and assets are there).
- Static-site settings to verify: Framework Preset `Other`; Build Command override enabled and empty; Output Directory `.` because there is no `public/` folder inside `prototype/`. Vercel applies Root Directory changes on the next deployment.
- Direct dashboard actions remain unavailable in this coding session. Retrying Vercel CLI failed with `ENOSPC`; C: and D: have effectively no free space. No settings or deployment changed.
- Next: owner saves those project settings and redeploys, then shares Build Logs if the URL still fails.


## Vercel preview styling follow-up (2026-12-12)

- The screenshot's unstyled appearance is explained by an app.css token import outside the Vercel `prototype` root. Updated the stylesheet to load a bundled token copy, bundled the menu JSON required by existing fetches, and fixed the admin logo to use a local asset.
- Copies match the source token/menu files by SHA-256; local HTTP checks for CSS, tokens, menu JSON, and logo returned 200. The required project Root Directory remains `prototype`, Framework `Other`, blank build command, Output Directory `.`.
- Changes are local only; no remote Vercel redeploy yet. Vercel API actions are unavailable in this session and CLI install is blocked by no free disk space.
- Exact next action: push the self-contained preview fix to the GitHub repo connected to Vercel, then verify the redeployment and client URL.


## Client preview deployed (2026-12-12)

- Commit `fbb2a62` was pushed to `4you/main` (`Bavleyhesham8/4you-cafe-restaurant`).
- Vercel preview `https://4you-cafe-restaurant-three.vercel.app/` returns HTTP 200. CSS, local token CSS, menu JSON, and reservation page routes each return HTTP 200.
- Direct browser visual capture was not performed after deployment because the local machine has no available disk space. Owner should hard-refresh the preview and review it; report any remaining styling issue.
- The deployment is for client review only. Prototype booking/admin data remains browser-only and is not suitable for real customer operations.


## Migration audit, map, and motion (2026-12-13)

- Phase 1 of `MIGRATION.md` is complete in `AUDIT.md`: inventory, 12 defects, framework rationale (Next.js App Router + TypeScript + Tailwind + Motion + GSAP core), phased plan, parity checklist, visual direction, and approval gate. No `redesign` branch, dependency, or migration code exists.
- The local prototype now has the owner's Google Maps location above the footer on all three public pages, a transform-only hero entrance, keyboard-focus reveal protection, a signature-card pointer spotlight, desktop photo parallax, and a verified cross-document route transition.
- Fixed a pre-existing `position: static` deposit-card bug that covered the reservation form at ≤900px, and a WCAG 2.5.3 label-in-name failure on the language switch.
- Verified: `node --check` on both scripts, `git diff --check`, zero horizontal overflow at 1440/390/320, no console errors, and Lighthouse 100 accessibility / 100 best practices / 100 SEO on home, menu, and reserve.
- Assets and internal page links use `?v=20261213k`. The open-nav “Book a table” CTA was fixed from ~1.6:1 to 10.49:1 contrast. All changes are uncommitted and **not deployed**; the Vercel preview still reflects `fbb2a62`, so it must not be used to review the map, motion, or reservation-form fixes. Local preview requires HTTP: `python -m http.server 4173` from the repo root.
- Local caching caveat: `python -m http.server` sends no `Cache-Control`, so Chrome can reuse stale HTML/assets after edits. Hard-reload (Ctrl+F5) or add a query string. This does not affect Vercel.
- Exact next action: owner reviews the local prototype, then approves or rejects the Phase 2 stack/parity/visual direction in `AUDIT.md`.

## Current handoff — Neon/Vercel production preparation

```text
CURRENT PHASE: Neon/Vercel production preparation; local CMS and reservation APIs implemented
LAST COMPLETED CHECKPOINT: Neon integration typecheck, 9 tests, production build, and production dependency audit pass
CURRENT BRANCH / COMMIT: redesign tracks origin/redesign; initial project payload commit is 4d1c329
WORKING TREE: All project changes are pushed to origin; verify `git status` before starting the next task
ACTIVE REFERENCE / FEATURE: Neon Postgres/Object Storage setup and Vercel deployment; booking intake is disabled by default
FILES TO READ NEXT: AGENTS.md, OWNER_DECISIONS.md, docs/admin/NEON_SETUP.md, neon/migrations/20261213000100_owner_cms.sql
BLOCKERS: No owner-created Neon/Vercel projects, credentials, SQL migration execution, live storage validation, or deployment; business booking and privacy rules remain unresolved
OWNER INPUT NEEDED: Review whether the owner-supplied contact/payment numbers in project notes need replacing after the brief public interval; create the cloud resources and private env values; verify menu data; confirm deposit, time/capacity, cancellation, notification, and retention rules
EXACT NEXT ACTION: Review the visibility note in research/GITHUB_SETUP.md, then follow docs/admin/NEON_SETUP.md through Neon project linking, bucket provisioning, schema application, and synthetic local verification; do not deploy or enable real bookings until owner-approved settings are ready
DO NOT REPEAT: Rebuild the CMS/API, invent prices/descriptions/policies, create cloud resources, share credentials in chat, or process real booking/evidence data
```
