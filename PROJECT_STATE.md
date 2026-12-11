# 4YOU — Current Project State

> Update this file at the beginning/end of each work session and after every major phase change. See `10_CONTEXT_CONTINUITY_AND_HANDOFF.md`.

**Last updated:** 2026-12-11  
**Project phase:** Discovery / tooling setup / owner interview / reference collection  
**Production implementation:** Not approved; do not start  
**Repository:** Intended private GitHub repository `4you-cafe-restaurant`; creation/push must be verified by the coding agent

## Current status

- [x] Brand logo and old website screenshot received and included as reference assets.
- [x] Business name, one-branch status, bilingual Arabic/English direction, and premium/modern/creative visual direction recorded.
- [x] Public scope recorded: digital menu + table reservation request + admin dashboard.
- [x] Deposit rule recorded: fixed amount per reservation, configurable by management.
- [x] Payer phone and transfer screenshot are independent admin toggles; enabled fields are required for new requests.
- [x] InstaPay and Vodafone Cash receiving number supplied: `01039052308` (must still be verified for recipient/account ownership and use by both channels).
- [x] Booking requires guest name, party size, and guest-selected arrival time.
- [x] Manager manually verifies deposit and confirms the booking; form submission alone is not confirmation.
- [x] Private GitHub repository requested; see `07_GITHUB_REPOSITORY.md`.
- [x] UI Clone Skills workflow, design-system principles, and context-continuity requirements added to this brief.
- [ ] Verify toolkit install and skills inside the actual coding environment.
- [ ] Verify/create the private GitHub repository and record its URL/commit.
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

## Open owner questions (do not ask confirmed questions again)

- Does guest choose a date as well as arrival time?
- Is there a separate guest contact number, in addition to optional payer phone?
- Does the guest transfer before or after submitting the request?
- Currency for deposit/menu prices.
- Booking capacity/time-slot rules, opening hours, duration, lead time, cancellation/refund policy.
- Confirm business contact digit string `0120445558401002041538` and public-number split.
- Menu source, categories, item names, descriptions, prices, images, variants, add-ons, sold-out rules.
- Default language and any other content priorities.
- Admin roles/staff count, notification needs, exact editable settings.

## Current next actions

1. Open the project workspace and follow `AGENTS.md`.
2. Verify host/OS; if Windows, use Ubuntu on WSL2 for UI Clone Skills (native Windows is unsupported).
3. Install and verify `ui-clone-skills` using its current official installation guide; do not use a docs-only skills copy if hooks/gates are needed.
4. Verify/create the private GitHub repository without overwriting any existing remote.
5. Ask only the highest-impact still-open owner questions from `05_OWNER_INTERVIEW.md`.
6. Wait for inspiration URLs; add each URL to `research/REFERENCE_URLS.md` before analysis.

## Handoff snapshot

```text
CURRENT PHASE: Discovery / tooling setup / reference collection
LAST COMPLETED CHECKPOINT: Updated brief now includes the UI Clone Skills workflow, design-system principles, and persistent context/handoff protocol.
CURRENT BRANCH / COMMIT: Not yet verified by coding agent
WORKING TREE: Not yet verified by coding agent
ACTIVE REFERENCE / FEATURE: No external inspiration URL supplied yet; local brand assets are available in assets/
FILES TO READ NEXT: README.md, OWNER_DECISIONS.md, 01_AGENT_SETUP.md, 08_UI_UX_INSPIRATION_WORKFLOW.md, 09_DESIGN_SYSTEM_PRINCIPLES.md, 10_CONTEXT_CONTINUITY_AND_HANDOFF.md, 07_GITHUB_REPOSITORY.md
BLOCKERS: Actual coding environment, agent host, skill setup, and GitHub repo status are not yet verified.
OWNER INPUT NEEDED: Booking date requirement and other open questions listed above; external inspiration URLs.
EXACT NEXT ACTION: Verify environment/tool installation and GitHub status, then request the first inspiration URLs.
DO NOT REPEAT: Owner's confirmed brand direction, languages, single branch, menu + reservation scope, flat admin-set deposit, independent evidence toggles, receiving number, manual booking confirmation, and request for private GitHub repo.
```
