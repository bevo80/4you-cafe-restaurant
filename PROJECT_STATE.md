# 4YOU — Current Project State

> Update this file at the beginning/end of each work session and after every major phase change. See `10_CONTEXT_CONTINUITY_AND_HANDOFF.md`.

**Last updated:** 2026-12-12  
**Project phase:** “Gold Hour” local prototype built / visual QA complete / owner review and remaining policy inputs pending  
**Production implementation:** Not started. Local prototype allowed; deployment, domain, and paid services are not approved.  
**Repository:** Private `https://github.com/Bavleyhesham8/4you-cafe-restaurant` — verified on `main` (run `git log -1` for latest). Pushes use remote `4you`; the legacy `origin` is broken.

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
- [ ] Owner visual sign-off on the prototype.
- [ ] Deposit amount, opening hours/time slots, cancellation policy, admin roles/auth, contact-number publication approval, numeral style, and final photography still required.
- [ ] Production stack decision and implementation.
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
- The reservation flow is a client-side simulation only: no network submission, storage, notifications, or real guest data.

## Reference research

- Intake: `research/REFERENCE_URLS.md`.
- Synthesis and approved direction: `research/REFERENCE_SYNTHESIS.md`.
- Individual reports: `research/references/REF-01` through `REF-07`.
- ThemeForest preview URLs were blocked by a Cloudflare verification page; public vendor demos were used instead. No bypass was attempted.
- Reference evidence lives under `tmp/ref/` and is not committed. Reports contain the observed conclusions and local paths.

## Open owner questions (do not ask confirmed questions again)

- Deposit amount per reservation (currency is confirmed as EGP).
- Opening hours, weekly closure, bookable time slots/capacity, booking duration, lead time, cancellation/refund policy.
- Numeral style for prices (Western Arabic digits proposed) and Arabic typography details.
- Number of admins, role differences, authentication expectations, and which settings each role may edit.
- Notifications to manager and guest (WhatsApp, SMS, email, or on-screen only).
- Confirm the business contact digit string `0120445558401002041538`, its split, and whether the numbers plus receiving number `01039052308` may be published.
- Final photography source and rights; replacement of prototype stock images.
- Exact address spelling, map pin, social links, domain, and launch budget.
- Approval to replace the broken `origin` remote.
- Production stack and architecture approval.

## Current next actions

1. Owner reviews the local prototype visually and signs off or requests changes.
2. Collect the remaining business inputs: deposit amount, hours/slots/capacity, cancellation policy, admin roles/auth, contact publication, numeral style, final photography.
3. Agree the production stack and admin scope, then plan the backend, validation, storage, and notification work.
4. Obtain approval to point `origin` at the verified private repository.
5. Keep decisions and evidence in the repository, not chat.

## Handoff snapshot

```text
CURRENT PHASE: "Gold Hour" local prototype built / visual QA complete / owner review pending
LAST COMPLETED CHECKPOINT: Home, menu, and reservation prototype built and QA'd at 1440/390/320 in Arabic and English; docs updated with EGP, Arabic default, menu source, and stock-photo decisions.
CURRENT BRANCH / COMMIT: main @ latest commit (run `git log -1`)
WORKING TREE: Check `git status`; the prototype commit should be the latest change.
ACTIVE FEATURE: Local visual prototype. No production app code exists yet.
FILES TO READ NEXT: AGENTS.md, PROJECT_STATE.md, OWNER_DECISIONS.md, prototype/README.md, prototype/CREDITS.md, research/REFERENCE_SYNTHESIS.md, docs/design-system/tokens/README.md.
BLOCKERS: Deposit amount, opening hours/slots/capacity, cancellation policy, admin roles/auth, contact publication approval, numeral style, final photography, production stack approval, `origin` approval.
OWNER INPUT NEEDED: Visual sign-off and the remaining policy/content items above.
EXACT NEXT ACTION: Present the local prototype for owner review, then record any visual changes and collect the remaining inputs before production planning.
DO NOT REPEAT: Confirmed brand direction, approved "Gold Hour", languages/Arabic default, EGP, single branch, menu + reservation scope, flat admin-set deposit, independent evidence toggles, receiving number, manual confirmation, date + time, no separate guest phone, admin-editable form, transfer before confirmation, menu source, stock-photo prototype decision, completed tooling/reference research, token baseline, and the built/QA'd local prototype.
```
