# 4YOU — Current Project State

> Update this file at the beginning/end of each work session and after every major phase change. See `10_CONTEXT_CONTINUITY_AND_HANDOFF.md`.

**Last updated:** 2026-12-11  
**Project phase:** Discovery / tooling ready / owner input pending  
**Production implementation:** Not approved; do not start  
**Repository:** Private `https://github.com/Bavleyhesham8/4you-cafe-restaurant` — initial commit `80bc88a` verified on `main`

## Current status

- [x] Brand logo and old website screenshot received and included as reference assets.
- [x] Business name, one-branch status, bilingual Arabic/English direction, and premium/modern/creative visual direction recorded.
- [x] Public scope recorded: digital menu + table reservation request + admin dashboard.
- [x] Deposit rule recorded: fixed amount per reservation, configurable by management.
- [x] Payer phone and transfer screenshot are independent admin toggles; enabled fields are required for new requests.
- [x] InstaPay and Vodafone Cash receiving number supplied: `01039052308` (must still be verified for recipient/account ownership and use by both channels).
- [x] Booking requires guest name, party size, and guest-selected arrival time.
- [x] Manager manually verifies deposit and confirms the booking; form submission alone is not confirmation.
- [x] Private GitHub repository created and verified; brief and assets pushed.
- [x] UI Clone Skills installed and verified in WSL2 Ubuntu; three skills exposed to OpenCode.
- [x] Browser, screenshot, recording, image-analysis, and comparison tooling verified.
- [ ] Replace the legacy broken `origin` remote with the verified repository (owner approval required).
- [ ] Collect owner-provided inspiration URLs and analyze them.
- [ ] Resolve remaining booking/menu/business questions.
- [ ] Present original visual directions and receive approval.

## Confirmed owner information

- Business: 4YOU Cafe & Restaurant.
- Address supplied: `4st Shebin, Salah El Din Square, Heliopolis`.
- Brand direction: premium/luxury, modern, creative.
- Languages: Arabic and English with a switch.
- Branch count: one for now.
- Guest experience: browse menu and request a table reservation.
- Reservation fields confirmed: guest name, party size, arrival time.
- Deposit: one flat amount per reservation, set by admin.
- Deposit evidence: independent admin toggles for payer phone and transfer screenshot.
- Deposit channels supplied: InstaPay and Vodafone Cash.
- Deposit receiving number supplied: `01039052308`.
- Reservation confirmation: manual admin verification.

## Environment and tooling

- Host: OpenCode on Windows 11 Pro; toolkit runs in WSL2 Ubuntu 24.04.1 LTS.
- Verified: `uv 0.13.14`, Node `v26.15.0`, npm `11.21.3`, Python `3.12.3`, FFmpeg `N-129876`, ImageMagick `7.1.2-31`, `dssim 3.4.0`, `agent-browser 0.45.0`, Chrome for Testing `159.0.8154.59`.
- Details, commands, limitations, and owner actions: `research/TOOL_READINESS.md`.
- Repository setup and verification: `research/GITHUB_SETUP.md`.

## Open owner questions (do not ask confirmed questions again)

- Does guest choose a date as well as arrival time?
- Is there a separate guest contact number, in addition to optional payer phone?
- Does the guest transfer before or after submitting the request?
- Currency for deposit/menu prices.
- Booking capacity/time-slot rules, opening hours, duration, lead time, cancellation/refund policy.
- Confirm business contact digit string `0120445558401002041538` and the public/business number split.
- Menu source, categories, item names, descriptions, prices, images, variants, add-ons, sold-out rules.
- Default language and any other content priorities.
- Admin roles/staff count, notification needs, exact editable settings.
- Approval to replace `origin`; confirmation of GitHub owner account `Bavleyhesham8`.

## Current next actions

1. Ask only the highest-impact still-open owner questions (reservation date, separate guest phone, transfer timing).
2. Request the owner's first inspiration URLs; record each in `research/REFERENCE_URLS.md` before analysis.
3. Obtain approval to point `origin` at the verified private repository (or confirm another destination).
4. Analyze references with `ui-reverse-engineering`, then synthesize original 4YOU directions.
5. Do not start production implementation until the owner approves the design direction and experience plan.

## Handoff snapshot

```text
CURRENT PHASE: Discovery / tooling ready / owner input pending
LAST COMPLETED CHECKPOINT: Toolkit verified in WSL2; private repository created, initial commit pushed and verified; readiness/reference/design-system documents added.
CURRENT BRANCH / COMMIT: main @ 80bc88af07f46ae0caa3e96a4000d4471e122a11
WORKING TREE: Clean after the setup commit; follow-up documentation updates may be pending at next session start — check `git status`.
ACTIVE REFERENCE / FEATURE: No external inspiration URL supplied yet; local brand assets are in assets/.
FILES TO READ NEXT: AGENTS.md, PROJECT_STATE.md, OWNER_DECISIONS.md, research/TOOL_READINESS.md, research/GITHUB_SETUP.md, 08_UI_UX_INSPIRATION_WORKFLOW.md, 09_DESIGN_SYSTEM_PRINCIPLES.md.
BLOCKERS: Owner approval to replace broken `origin`; confirmation of GitHub account; inspiration URLs; open booking/menu questions.
OWNER INPUT NEEDED: Booking date requirement, separate guest contact number, transfer timing; then reference URLs and menu source.
EXACT NEXT ACTION: Ask the three booking questions and request the first inspiration URLs.
DO NOT REPEAT: Confirmed brand direction, languages, single branch, menu + reservation scope, flat admin-set deposit, independent evidence toggles, receiving number, manual booking confirmation, private repository request, and completed tooling setup.
```
