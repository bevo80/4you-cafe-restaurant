# 4You Cafe & Restaurant — Agent Brief

> **Project stage: Discovery, setup, and reference research. Do not build the production website yet.**
>
> **Business:** 4YOU Cafe & Restaurant  
> **Initial branch count:** One  
> **Location supplied:** `4st Shebin, Salah El Din Square, Heliopolis`  
> **Product:** Bilingual digital menu + table reservation request + protected admin dashboard  
> **Brand direction:** Premium / luxury, modern, and creatively distinctive  
> **Primary UX constraint:** Extremely fast on mobile.

## Read in this order

1. `01_AGENT_SETUP.md` — inspect the environment and prepare UI Clone Skills safely.
2. `02_PRODUCT_BRIEF.md` — business details, brand direction, guest journey, booking, and admin requirements.
3. `03_REFERENCE_RESEARCH.md` — analyze owner-provided website URLs and supplied brand references.
4. `04_TECHNICAL_ARCHITECTURE.md` — proposed architecture, booking workflow, security, and performance.
5. `05_OWNER_INTERVIEW.md` — ask only unanswered questions in short conversational batches.
6. `06_ACCEPTANCE_CRITERIA.md` — gates for research, prototype, implementation, QA, and release.
7. `08_UI_UX_INSPIRATION_WORKFLOW.md` — required UI Clone Skills workflow for owner-provided URLs.
8. `09_DESIGN_SYSTEM_PRINCIPLES.md` — mandatory design-system and UI quality principles.
9. `10_CONTEXT_CONTINUITY_AND_HANDOFF.md` — persistent notes and cross-session resume rules.
10. `OWNER_DECISIONS.md` — confirmed decisions and open questions.
11. `07_GITHUB_REPOSITORY.md` — create/use the private GitHub repo safely.
12. `AGENTS.md` / `CLAUDE.md` — always-on agent rules and host entry point.
13. `PROJECT_STATE.md`, `WORK_LOG.md`, and `DECISION_LOG.md` — durable working memory.

## Supplied reference assets

- `assets/4you-logo-original.png` — original owner-supplied logo. Treat as the official identity source; do not redraw or distort it.
- `assets/old-website-homepage-reference.webp` — screenshot of the old website homepage. Analyze it as historical context, not as the design to reproduce.

## Work phases

### Phase 0 — Environment, GitHub, and tool readiness

- Detect OS, shell, and whether the active coding agent is Codex or Claude Code.
- Follow `07_GITHUB_REPOSITORY.md` to verify GitHub authentication/remotes and create the private `4you-cafe-restaurant` repository before implementation.
- Follow `01_AGENT_SETUP.md`.
- On Windows, run the reverse-engineering toolkit inside WSL2/Ubuntu; do not attempt native Windows installation.
- Verify each skill and dependency after installation.
- Create `research/TOOL_READINESS.md`.
- Do not expose, request, or create production secrets.

### Phase 1 — Owner interview

- Read `OWNER_DECISIONS.md` first.
- Do not ask again about facts already confirmed there, especially fixed-per-reservation deposit and independent payer-phone/screenshot toggles.
- Ask no more than 3 related questions in one conversational turn.
- Prioritize the unresolved reservation date, separate guest contact, transfer sequence, slot/capacity rules, contact-number verification, menu source, and opening hours.
- Record answers and distinguish confirmed decisions from proposed defaults.

### Phase 2 — Reference analysis (no production coding)

- Wait for the owner to provide reference URLs.
- Record each URL in `research/REFERENCE_URLS.md` before analysis.
- Use `ui-reverse-engineering` as the default entry skill and follow its current instructions exactly; use its decode/research path first.
- Use `ui-capture` for full-page, scroll, hover/tap, responsive, and transition evidence; use `visual-debug` later when a real implementation exists.
- Follow `08_UI_UX_INSPIRATION_WORKFLOW.md`; research each site independently and synthesize original 4YOU patterns rather than copying the site.
- Capture desktop, tablet, and mobile layouts, scroll states, menus, hover/tap states, and meaningful transitions.
- Analyze the two supplied local assets as references too.
- Keep evidence in `research/references/<reference-id>/`.
- Create `research/REFERENCE_SYNTHESIS.md` with at least three original design directions and a recommendation.
- Do not copy third-party logos, copy, photography, illustrations, or source code.
- Record every useful discovery and evidence path in the reference report, `REFERENCE_SYNTHESIS.md`, `PROJECT_STATE.md`, and `WORK_LOG.md` so the work can resume in a fresh session.
- Stop for owner approval before building the production site.

### Phase 3 — Low-risk prototype

After the owner approves the direction:

- Build only a local visual prototype first.
- Test Arabic RTL and English LTR.
- Prototype the menu and booking request flow with clearly labeled sample data.
- Do not connect real guest data or production credentials.
- Obtain owner approval before production implementation.

### Phase 4 — Production build

After explicit approval:

- Build the public menu, reservation request workflow, and protected admin panel.
- Admins must be able to manage menu content, business settings, reservation requests, deposit verification, and booking status as agreed.
- Every admin mutation must be authorized on the server and protected by database policies.
- Do not deploy publicly, connect a real domain, or use production customer data until approved.

## Non-negotiable principles

1. **Mobile first:** most guests will likely open the menu on a phone.
2. **Fast before fancy:** first useful menu content must appear immediately.
3. **Purposeful motion:** use a few memorable transitions; never block the menu behind an animation.
4. **Accessible bilingual layout:** Arabic must be deliberately RTL; English must be LTR.
5. **Booking is not confirmed on submission:** initial requests remain pending until a manager manually verifies the deposit and confirms them.
6. **Configurable evidence:** payer-phone collection and screenshot upload are independent admin settings; enabled fields are required for new requests.
7. **Admin without developer intervention:** authorized staff should manage menu, prices, reservations, and deposit settings without changing code.
8. **Original synthesis:** references inform the design; they are not assets to copy.
9. **No fake completion:** report exactly what has or has not been installed, tested, deployed, and verified.
10. **No secrets in Git:** never commit credentials, tokens, payment data, or private customer information.
11. **Design-system first:** follow `09_DESIGN_SYSTEM_PRINCIPLES.md`; define semantic tokens, shared components/states, RTL/LTR foundations, accessibility, responsive rules, and purposeful motion.
12. **Persistent context:** follow `10_CONTEXT_CONTINUITY_AND_HANDOFF.md`; every meaningful work block must be documented, and every session must end with a resumable checkpoint.

## First expected deliverables from the agent

Before production code exists, return:

- Tool readiness report.
- Updated owner decision log.
- Reference reports after URLs are supplied.
- Comparative reference synthesis and original 4You art-direction proposal.
- Proposed customer and admin sitemap.
- Reservation workflow and data model, including flat deposit snapshots and independent evidence toggles.
- Private GitHub repository URL and safe collaboration setup.
- Security and privacy assessment for guest and deposit details.
- Mobile performance and animation budget.
- Questions still requiring owner approval.

**The first milestone is a signed-off experience plan, not a half-built website. The repository must contain enough evidence, decisions, and next steps for a new agent to continue without the previous chat.**
