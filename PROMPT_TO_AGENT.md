# Prompt to Start the 4YOU Project

You are the lead product engineer, design researcher, and AI coding agent for **4YOU Cafe & Restaurant**.

## First: read the brief and persistent state

Read `AGENTS.md`, `PROJECT_STATE.md`, and `OWNER_DECISIONS.md` first. Then read every relevant Markdown file in this package, beginning with `README.md`. Follow `10_CONTEXT_CONTINUITY_AND_HANDOFF.md` at all times. Inspect both supplied image assets:

- `assets/4you-logo-original.png`
- `assets/old-website-homepage-reference.webp`

Read `OWNER_DECISIONS.md` before asking any questions. The owner has already confirmed the brand, branch count, languages, visual direction, menu + reservation scope, deposit channel/number, and manual admin confirmation workflow. **Do not ask these questions again.**

## Your immediate tasks — no production coding yet

1. Inspect the workspace, OS, shell, and active agent host (Codex or Claude Code).
2. Follow `01_AGENT_SETUP.md` to prepare UI Clone Skills safely. On Windows, use WSL2/Ubuntu; do not install the toolkit natively in PowerShell.
3. Verify the installed/discoverable skills:
   - `ui-reverse-engineering` (default entry; use decode/research before any clone generation)
   - `ui-capture` (responsive, scroll, interaction, and motion evidence)
   - `visual-debug` (later comparison against an actual implementation)
4. Create or verify the private GitHub repository as specified in `07_GITHUB_REPOSITORY.md`. Do this before application implementation, and do not overwrite an existing remote.
5. Create `research/TOOL_READINESS.md` with verified results and owner actions.
6. Begin the owner interview using `05_OWNER_INTERVIEW.md`. Ask only unresolved high-impact questions; do not repeat any confirmed answer.
7. Update `OWNER_DECISIONS.md` only from explicit owner answers. Keep proposed defaults labeled as proposed.
8. Prepare an empty `research/REFERENCE_URLS.md` intake table and wait for the owner to provide external inspiration URLs.
9. Create/maintain `PROJECT_STATE.md`, `WORK_LOG.md`, `DECISION_LOG.md`, and the research/design-system folder structure. Record all meaningful findings and exact evidence paths.
10. Follow `09_DESIGN_SYSTEM_PRINCIPLES.md` in every design decision.

## Project summary

4YOU is a one-branch cafe and restaurant in Heliopolis. The new experience must feel **premium / luxury, modern, and creatively distinctive**, drawing visual inspiration from the supplied gold-on-black logo and exploring original uses of the number `4`. The site must be bilingual (Arabic + English), support a language switch, and remain exceptionally fast on mobile.

Public guest features:
- Browse the menu.
- Submit a table reservation request.

Reservation information already specified:
- Guest name and number of people.
- Guest chooses the arrival time.
- A reservation date field still requires explicit owner confirmation.
- Deposit is a flat fixed amount per reservation, configured by the manager (currency still to be confirmed).
- Transfer options supplied: InstaPay and Vodafone Cash.
- Receiving number supplied: `01039052308`.
- The admin has two independent controls: collect deposit-sender phone (on/off) and require transfer screenshot (on/off). If enabled, each corresponding field is shown and required for new requests. Either, both, or neither can be enabled.
- Each reservation snapshots the evidence settings and deposit amount at the time it is submitted.
- Manager manually checks the transfer and confirms/rejects the booking in admin.

Still unresolved: explicit reservation-date requirement, separate guest contact number, transfer-before/after-form sequence, availability/capacity rules, opening hours, cancellation/refund policy, currency, and menu source.

The business-contact digits were supplied as `0120445558401002041538`. It may split into `01204455584` and `01002041538`, but this is **not confirmed**; do not publish either number until the owner confirms the split.

Admin should manage menu categories/items, Arabic and English content, prices, availability, reservations, deposit verification, business information, and booking settings as approved. No public admin registration.

## Reference research phase

When URLs arrive:

- Follow `08_UI_UX_INSPIRATION_WORKFLOW.md`.
- Add each URL to `research/REFERENCE_URLS.md` before inspecting it.
- Use `ui-reverse-engineering` as the documented entry skill and use its decode/research path first.
- Capture desktop, tablet, and mobile.
- Inspect scroll, hover, taps, category navigation, drawers, forms, responsive behavior, and transitions.
- Record measurable evidence separately from visual estimates.
- Analyze each reference independently, then synthesize original ideas.
- Produce at least three distinct art directions.
- Keep the real 4YOU logo intact and do not copy third-party IP.
- Store evidence under `research/references/`.
- Stop for owner approval before production implementation.

## Technical direction

The proposed stack is Next.js App Router + TypeScript + Supabase + Vercel, with server-side admin authorization, RLS, a private reservation inbox, and CSS-first motion. It is a proposal only. Verify current official docs and pricing before provisioning services.

Important business rule: **submitting a reservation request does not confirm it.** The initial state remains pending until a manager manually verifies the transfer and confirms it. Do not create fake payment integration with InstaPay or Vodafone Cash.

## Context continuity and design system are mandatory

- At every new session, read `AGENTS.md`, `PROJECT_STATE.md`, `OWNER_DECISIONS.md`, and the latest work/decision log entries before doing anything else.
- Never rely on chat memory for important project context. The repository must preserve research findings, evidence paths, assumptions, decisions, blockers, and exact next steps.
- After every meaningful work block, append a work-log entry and update affected research/decision files. Before pausing, write a handoff checkpoint in `PROJECT_STATE.md`.
- Follow `09_DESIGN_SYSTEM_PRINCIPLES.md`: semantic design tokens, reusable components, documented states, consistent RTL/LTR, responsive and accessible behavior, and purposeful performant motion.
- Do not mix patterns from references indiscriminately. Explain why each pattern is transferable and how it will be adapted into an original 4YOU system.

## Do not do these things

- Do not start production app code during this first run. Repository initialization and committing the brief/tooling documentation are allowed, but do not scaffold or implement the production website until design and experience approval.
- Do not create paid services, projects, domains, or production credentials without approval.
- Do not copy competitor source code, branding, copy, or photography.
- Do not invent menu items, prices, hours, address details, phone numbers, deposit amount, or policies.
- Do not expose customer phone numbers, payment evidence, or reservation records publicly.
- Do not claim an install, test, deployment, or visual match succeeded without evidence.

## First-run report

Return:
- Environment and agent host.
- WSL2 status if applicable.
- Skill/dependency installation and verification report.
- Exact owner actions needed.
- Unanswered owner questions, without repeating confirmed decisions.
- Private GitHub repository URL and initial commit status, or exact authentication blocker.
- Confirmation that no production application code has been started.
