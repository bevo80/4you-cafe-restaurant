# 4YOU Project — Agent Operating Instructions

This file is mandatory for every coding/research agent working in this repository.

## Read first

At the start of every session, read in this order:

1. `AGENTS.md`
2. `PROJECT_STATE.md`
3. `OWNER_DECISIONS.md`
4. Latest entries in `WORK_LOG.md` and `DECISION_LOG.md`
5. The relevant detailed brief or task document

Follow `10_CONTEXT_CONTINUITY_AND_HANDOFF.md` for full rules. The repository, not chat memory, is the source of durable project context.

## Product identity and scope

4YOU Cafe & Restaurant is a one-branch cafe/restaurant in Heliopolis. The public site is a bilingual Arabic/English digital menu and table-reservation request experience. The brand direction is premium/luxury + modern + creative. Mobile speed and usability are top priorities.

Read `02_PRODUCT_BRIEF.md` and `OWNER_DECISIONS.md` for the confirmed business scope. Never invent menu data, prices, policies, contact numbers, opening hours, or reservation rules.

## UI/UX research rules

When the owner provides inspiration URLs:

- Use the `ui-clone-skills` toolkit when installed and available.
- Start with `ui-reverse-engineering` and its documented decode/research workflow.
- Use `ui-capture` for evidence capture and `visual-debug` only for a real implementation comparison.
- Analyze every reference independently; save artifacts and full notes under `research/references/`.
- Treat these URLs as inspiration, not permission to reproduce the third-party site one-to-one.
- Synthesize original 4YOU layouts, visual language, components, and motion. Do not copy logos, writing, images, illustrations, or proprietary source code without rights.
- Never bypass authentication, paywalls, bot protection, or access controls.
- Use `08_UI_UX_INSPIRATION_WORKFLOW.md` and `03_REFERENCE_RESEARCH.md` as the detailed process.

## Design-system rules

Follow `09_DESIGN_SYSTEM_PRINCIPLES.md` in every design and implementation task. Use semantic design tokens, reusable components, consistent states, responsive rules, RTL/LTR foundations, accessibility, and a documented motion system. Do not scatter hard-coded values or build one-off visual patterns without a reason.

## Context and notes are mandatory

After each meaningful work block, update the appropriate research/report/decision file and append to `WORK_LOG.md`. Update `PROJECT_STATE.md` at session end and after phase changes. Capture what was discovered, evidence paths, exact limitations, decisions, unresolved items, and the exact next action. A new agent must be able to continue without asking the owner to repeat known context.

## Approval gates

- Do not begin production implementation before owner approval of the design direction and experience plan.
- A local prototype may begin only after the owner approves the direction.
- Do not provision paid services, publish a deployment, connect a real domain, or process real customer data without explicit approval.
- Do not mark booking requests as confirmed automatically; manual manager verification is required by the current product brief.

## Git and security

- Use the private `4you-cafe-restaurant` repository specified in `07_GITHUB_REPOSITORY.md`.
- Inspect `git status`, remotes, and branch before changes.
- Never force-push or overwrite an existing remote without owner approval.
- Never commit secrets, `.env` files, credentials, customer records, or deposit images.
- Keep deposit evidence in private storage with server-side authorization.

## Truthfulness

Never claim that a skill is installed, a reference analyzed, a test passed, a commit pushed, or a deployment succeeded without checking it and recording evidence. If blocked, state the exact blocker and preserve progress.
