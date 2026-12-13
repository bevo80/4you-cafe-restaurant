# 4YOU — Owner Decisions

> This is the working source of truth. Only explicitly confirmed owner answers belong in the Confirmed section.

**Last updated:** 2026-12-13

## Confirmed decisions

| Date | Topic | Decision | Status | Notes / impact |
|---|---|---|---|---|
| 2026-12-11 | Business name | 4YOU Cafe & Restaurant | Confirmed | Display styling may be designed around the supplied wordmark |
| 2026-12-11 | Branch count | One branch for now | Confirmed | Keep schema extensible without building multi-branch controls in v1 |
| 2026-12-11 | Languages | Arabic and English with a language switch | Confirmed | All menu content needs translations; Arabic default confirmed 2026-12-12 |
| 2026-12-11 | Visual identity | Premium / Luxury + modern + creative | Confirmed | Use supplied gold-on-black logo as an identity source, not a rigid full-site palette |
| 2026-12-11 | Public customer features | Browse the menu and request a table reservation | Confirmed | No online food ordering/checkout specified |
| 2026-12-11 | Reservation required data | Guest name, party size, reservation date, and guest-selected arrival time | Confirmed | Owner confirmed both date and time on 2026-12-11 |
| 2026-12-11 | Guest contact phone | No separate guest contact phone field | Confirmed | Payer phone remains an admin-toggle field; do not add a separate guest phone field by default |
| 2026-12-11 | Reservation form configuration | Admin can edit the reservation form fields | Confirmed | Exact editable fields and requirement rules still need definition |
| 2026-12-11 | Deposit transfer timing | Guest transfers before confirmation | Confirmed | Booking remains pending until manual verification; exact before/after-submission presentation is a proposed implementation detail |
| 2026-12-11 | Deposit configuration | Flat fixed amount per reservation, set by management | Confirmed | Editable in admin; currency confirmed as EGP on 2026-12-12; amount still unknown |
| 2026-12-11 | Deposit evidence controls | Admin can independently turn payer-phone collection and transfer-screenshot upload on/off | Confirmed | When enabled, each corresponding field appears and is required for new requests; either, both, or neither may be enabled |
| 2026-12-11 | Transfer methods | InstaPay and Vodafone Cash | Confirmed as supplied | No automated payment integration assumed; admin may manage accepted methods |
| 2026-12-11 | Deposit receiving number | 01039052308 | Confirmed as supplied | Confirm recipient account ownership/name and whether both methods use same number |
| 2026-12-11 | Deposit verification | Manager manually checks deposit and confirms booking in admin | Confirmed | Booking stays pending until manager confirmation |
| 2026-12-11 | GitHub repository | Create a private repository named `4you-cafe-restaurant` using the GitHub account connected to the owner's VS Code | Confirmed | Inspect account/remotes first; no public repo, secrets, `.env`, or guest data in Git |
| 2026-12-13 | GitHub account for current repository | `bevo80` | Confirmed | Owner instructed use of this account; `bevo80/4you-cafe-restaurant` is now private. Its initial visibility check showed public despite the private-create flag; it was changed to private promptly. See `research/GITHUB_SETUP.md`. The existing `Bavleyhesham8/4you-cafe-restaurant` repository was left unchanged. |
| 2026-12-11 | Admin scope | Admin manages site/menu content, prices, reservations, and confirmation workflow | Confirmed in principle | Exact staff roles and editable settings still open |
| 2026-12-11 | Address | 4st Shebin, Salah El Din Square, Heliopolis | Supplied | Verify exact spelling and public map location before launch |
| 2026-12-11 | Business contact digits | 0120445558401002041538 | Supplied, not verified | Likely two numbers; do not publish until split confirmed |
| 2026-12-11 | Design direction | “Gold Hour” — warm ivory canvas, espresso text, burnished gold, editorial serif + modern bilingual sans, arch and four-point-star motifs | Confirmed | Selected from the three proposed directions. Token baseline derived in `docs/design-system/tokens/`; no production UI yet. |
| 2026-12-12 | Menu content source | Use the current public site `https://4you-cafe-restaurant.vercel.app/` as the source of current categories, items, and prices | Confirmed | 20 active categories and 183 items captured on 2026-12-11; the source has no item descriptions, so none were invented; re-verify every item and price before launch |
| 2026-12-12 | Currency | Egyptian pound (EGP) for menu prices and the reservation deposit | Confirmed | Display `EGP`; no conversion or rounding assumptions |
| 2026-12-12 | Default language | Arabic; English available through the language switch | Confirmed | Arabic RTL is the default document state; the switch persists the guest choice |
| 2026-12-12 | Prototype photography | Licensed stock photography for the local prototype | Confirmed | Unsplash placeholders with recorded provenance; licensing must be manually re-verified and images replaced with owned/final photography before launch |
| 2026-12-13 | Live map | Embed the supplied Google Maps location above the footer on every public page | Confirmed as supplied | Pin shows “4You Café & Restaurant”; short link `https://maps.app.goo.gl/ijFMa8hNWvkvBodW9`; iframe is lazy-loaded with a translated title |
| 2026-12-13 | Motion direction | Scroll-triggered sections, interaction feedback, and creative transitions, using the installed frontend skills | Confirmed | CSS/native only; hero copy never waits on a reveal; parallax is desktop-only; reduced motion honored; no paid tools |
| 2026-12-13 | Migration process | Read and apply `MIGRATION.md` before further UI work; audit first, implement after approval | Confirmed by owner instruction | `AUDIT.md` delivered; Phase 2 implementation is approved to start |
| 2026-12-13 | Migration Phase 2 | Owner approved starting Phase 2 | Confirmed | Next.js stack, parity checklist, and visual direction accepted; scaffolding may begin after the current contrast fix is visually confirmed |
| 2026-12-13 | Cost constraint | Free tools and services only | Confirmed | No paid plans, Motion+ components, or GSAP Club plugins |
| 2026-12-13 | Admin editability | Admin can change menu images, prices, and the deposit amount | Reconfirmed | The local demo covers these; the later secure-admin decision supersedes the earlier backend-approval limitation |
| 2026-12-13 | Secure admin backend | Use Supabase Auth, PostgreSQL, row-level security, and Storage for the owner CMS | Superseded 2026-12-13 | The owner later selected Neon for the production backend; no Supabase cloud project was created |
| 2026-12-13 | Hosting target | Owner plans to deploy the Next.js site on Vercel | Confirmed intent | Not deployed yet; provider selection is superseded by the Neon decision below |
| 2026-12-13 | Production backend provider | Use Neon for the production database/auth/storage migration and accept the Free-tier availability and recovery limitations | Confirmed | Supersedes the Supabase backend selection. No Neon project, credentials, migration, real guest-data processing, or deployment has been created |

## Open questions

- [ ] Confirm whether the business-contact digit string splits into `01204455584` and `01002041538`.
- [ ] Confirm which number is the main public number.
- [x] Guest chooses both reservation date and arrival time (confirmed 2026-12-11).
- [x] No separate guest contact phone field (confirmed 2026-12-11); payer phone remains optional per admin toggle.
- [x] Reservation form fields are editable by the admin (confirmed 2026-12-11); exact editable field list still open.
- [x] Deposit amount basis: flat fixed amount per reservation, editable by management. Currency confirmed as EGP (2026-12-12); the amount itself is still unknown.
- [x] Payer phone and transfer screenshot: independent admin toggles; each enabled field is required for new reservations.
- [x] Guest transfers before confirmation (confirmed 2026-12-11); manual verification still required.
- [ ] Should guests see available time slots / table capacity?
- [ ] Opening hours, weekly closure, booking duration, lead time, cancellation/refund rules.
- [x] Menu source: current site `https://4you-cafe-restaurant.vercel.app/` (confirmed 2026-12-12); item names and prices captured, descriptions absent, all still need owner re-verification.
- [x] Default language: Arabic (confirmed 2026-12-12).
- [x] Prototype photography: licensed stock (confirmed 2026-12-12); final owned/licensed photography still open.
- [ ] Numeral style for prices (Western Arabic digits proposed) and Arabic typography details.
- [x] One owner account with full CMS access confirmed; additional staff/roles remain open.
- [x] Neon selected for the Vercel production target; free-tier risk acceptance recorded.
- [ ] Notifications to manager and guest (WhatsApp, SMS, email, or on-screen only).
- [ ] Confirm the exact address spelling; the map pin and short link are now supplied. Social links, domain, and launch budget remain open.

## Proposed defaults awaiting approval

- Numeral style: Western Arabic digits (proposed; not confirmed).
- Customer booking submission creates `pending_verification`; it never confirms a reservation automatically.
- The manager manually verifies transfers outside the website.
- The guest fills date, time, party size, and name, then sees transfer instructions; when evidence collection is enabled, the required proof is attached before final submission. The request then waits for manual verification.
- Admin-editable reservation form configuration will at minimum control whether payer phone and transfer screenshot are shown/required; the full editable field list is pending definition.
- Deposit amount and the enabled evidence-field settings are snapshotted when a request is submitted so later admin changes do not alter existing bookings.
- GitHub repository `4you-cafe-restaurant` is private by default and created in the account already connected to VS Code; do not force-push or commit secrets/customer data.
- Use a protected `/admin` area on the same domain for version one.
- Use a private admin-only reservation inbox; no public reservation listing or tracking by sequential ID.
- Archive ordinary menu items rather than permanently deleting them.
- Use CSS-first transitions and keep the first menu content visible immediately.
- Proposed technical implementation: Next.js server-side APIs + Neon Postgres + Neon Object Storage + Vercel, with a server-only scrypt-hashed owner credential and signed session for the confirmed single-owner scope. This auth approach is an engineering choice, not a separate owner selection; cloud setup and deployment still require owner action.
