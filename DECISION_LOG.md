# 4YOU — Technical & Design Decision Log

Record non-trivial engineering and design decisions here. Business decisions explicitly made by the owner remain in `OWNER_DECISIONS.md`.

| ID | Date | Decision | Status | Rationale / consequences |
|---|---|---|---|---|
| D-001 | 2026-12-11 | Use `ui-clone-skills` with `ui-reverse-engineering` as the entry skill, plus `ui-capture` and `visual-debug` | Proposed / tooling target | Provides evidence-backed reference analysis, transition capture, and later comparison. Actual installation must be verified in the coding environment. |
| D-002 | 2026-12-11 | Analyze provided URLs for inspiration and synthesize an original 4YOU design; do not reproduce third-party identity or assets | Confirmed project rule | Protects originality and avoids unauthorized reuse. |
| D-003 | 2026-12-11 | Treat project Markdown state/log files as the durable context source across agent sessions | Confirmed project rule | Allows a new session or new agent to resume from checked-in evidence instead of chat memory. |
| D-004 | 2026-12-11 | Require semantic design tokens, documented components/states, RTL/LTR foundations, accessibility, responsive rules, and purposeful motion | Confirmed project rule | Prevents inconsistent one-off UI and supports long-term maintainability. |
| D-005 | 2026-12-11 | No production implementation until owner approves reference synthesis and the proposed experience direction | Confirmed project gate | Keeps early work focused on research and design approval. |
| D-006 | 2026-12-11 | Expose the three upstream skills through OpenCode's global `~/.agents/skills` path instead of the Claude/Codex plugin installer | Confirmed technical | OpenCode is the active host; upstream hooks/gates are not active, so the pipeline is followed manually. Evidence in `research/TOOL_READINESS.md`. |
| D-007 | 2026-12-11 | Ignore browser-capture evidence folders in Git; commit only Markdown reports and extracted JSON | Confirmed technical | Follows `07_GITHUB_REPOSITORY.md` (no downloaded captures in Git) while keeping evidence paths traceable. |
| D-008 | 2026-12-11 | Push the initial commit through a second remote `4you` and leave the broken `origin` untouched | Confirmed technical | Remote changes require owner approval. The working repository is verified; replacing `origin` remains an owner decision. |
| D-009 | 2026-12-11 | Analyze seven references (four owner-supplied, three agent-selected) and synthesize an original 4YOU direction rather than cloning any reference | Confirmed research rule | Satisfies the owner request and the inspiration-not-copy rule. Reports live in `research/references/REF-01`–`REF-07`. |
| D-010 | 2026-12-11 | Propose “Gold Hour” as the recommended direction, with “Midnight Gold” and “Cairo Modern” as alternates | Approved by owner 2026-12-11 | Warm ivory + espresso + burnished gold, serif/sans bilingual pairing, arch and four-point-star motifs. The owner selected “Gold Hour”. |
| D-011 | 2026-12-11 | Encode the approved direction as semantic CSS tokens with measured contrast pairs | Confirmed technical | `docs/design-system/tokens/tokens.css` plus a README contrast table. Small gold text uses `--color-accent-text`; controls use `--color-border-strong`. Font files and numeral style remain unverified. |

Add a new row for every material decision. Do not rewrite history; supersede old decisions with a new ID.
