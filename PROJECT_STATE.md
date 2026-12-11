# 4YOU — Current Project State

> Update this file at the beginning/end of each work session and after every major phase change. See `10_CONTEXT_CONTINUITY_AND_HANDOFF.md`.

**Last updated:** 2026-12-11  
**Project phase:** “Gold Hour” direction approved / token baseline ready / local prototype awaiting content inputs  
**Production implementation:** Not started. Local prototype allowed; deployment, domain, and paid services are not approved.  
**Repository:** Private `https://github.com/Bavleyhesham8/4you-cafe-restaurant` — verified on `main` (run `git log -1` for latest)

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
- [ ] Owner visual sign-off on the token baseline inside the prototype.
- [ ] Replace the legacy broken `origin` remote with the verified repository (owner approval required).
- [ ] Collect menu data, currency, default language, opening hours, availability rules, and photography source.
- [ ] Build the local prototype once the minimum content inputs exist.

## Confirmed owner information

- Business: 4YOU Cafe & Restaurant.
- Address supplied: `4st Shebin, Salah El Din Square, Heliopolis`.
- Brand direction: premium/luxury, modern, creative.
- Approved design direction: “Gold Hour” (warm ivory canvas, espresso text, burnished gold, editorial serif + modern bilingual sans).
- Languages: Arabic and English with a switch.
- Branch count: one for now.
- Guest experience: browse menu and request a table reservation.
- Reservation fields confirmed: guest name, party size, date, arrival time.
- Guest contact phone: no separate field by default.
- Reservation form: admin can edit the fields.
- Deposit: one flat amount per reservation, set by admin.
- Deposit evidence: independent admin toggles for payer phone and transfer screenshot.
- Deposit channels supplied: InstaPay and Vodafone Cash.
- Deposit receiving number supplied: `01039052308`.
- Deposit timing: guest transfers before confirmation.
- Reservation confirmation: manual admin verification.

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
- Not yet verified: font licenses/subsets, Arabic rendering, numeral style, focus rings on photography.

## Reference research

- Intake: `research/REFERENCE_URLS.md`.
- Synthesis and approved direction: `research/REFERENCE_SYNTHESIS.md`.
- Individual reports: `research/references/REF-01` through `REF-07`.
- ThemeForest preview URLs were blocked by a Cloudflare verification page; public vendor demos were used instead. No bypass was attempted.
- Evidence lives under `tmp/ref/` and is not committed. Reports contain the observed conclusions and local paths.

## Open owner questions (do not ask confirmed questions again)

- Confirm the default language (proposed Arabic) and numeral style for prices.
- Confirm currency for deposit and menu prices.
- Which reservation form fields must be admin-editable, and which are always required?
- Booking capacity/time-slot rules, opening hours, duration, lead time, cancellation/refund policy.
- Confirm business contact digit string `0120445558401002041538` and the public/business number split.
- Menu source, categories, item names, descriptions, prices, images, variants, add-ons, sold-out rules.
- Photography source: owner photos, licensed stock, or a planned shoot.
- Number of admins and role differences.
- Notifications to manager and guest (WhatsApp, SMS, email, or on-screen only).
- Exact address spelling, map pin, social links, domain, and launch budget.
- Approval to replace `origin`; confirmation of GitHub owner account `Bavleyhesham8`.

## Current next actions

1. Collect the minimum prototype inputs: menu source/export, currency, default language, opening hours and time slots, photography rights.
2. Build the local prototype (no deployment) and review the token baseline visually with the owner.
3. Record any token or type adjustments from that review, then freeze the token set.
4. Obtain approval to point `origin` at the verified private repository.
5. Keep decisions and evidence in the repository, not chat.

## Handoff snapshot

```text
CURRENT PHASE: "Gold Hour" approved / token baseline ready / local prototype awaiting content inputs
LAST COMPLETED CHECKPOINT: Owner approved "Gold Hour"; semantic tokens and measured contrast documented in docs/design-system/tokens/.
CURRENT BRANCH / COMMIT: main @ latest commit (run `git log -1`)
WORKING TREE: Check `git status`; the token/approval commit should be the latest change.
ACTIVE FEATURE: Token baseline and prototype preparation. No app code exists yet.
FILES TO READ NEXT: AGENTS.md, PROJECT_STATE.md, OWNER_DECISIONS.md, research/REFERENCE_SYNTHESIS.md, docs/design-system/tokens/README.md, 09_DESIGN_SYSTEM_PRINCIPLES.md.
BLOCKERS: Menu/currency/default-language/hours/photography inputs; approval to replace broken `origin`.
OWNER INPUT NEEDED: Default language, currency, menu source, opening hours and time slots, photography rights.
EXACT NEXT ACTION: Request the minimum prototype inputs, then build the local prototype and review the tokens visually.
DO NOT REPEAT: Confirmed brand direction, approved "Gold Hour", languages, single branch, menu + reservation scope, flat admin-set deposit, independent evidence toggles, receiving number, manual confirmation, date + time, no separate guest phone, admin-editable form, transfer before confirmation, completed tooling/reference research, and the token baseline.
```
