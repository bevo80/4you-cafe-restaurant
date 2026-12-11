# 10 — Context Continuity, Persistent Notes & Handoff Protocol

## Objective

The project must be resumable at any time, by a new chat, a new agent session, or a different developer, without depending on conversational memory. **The repository is the durable source of project context.**

Do not keep important research, decisions, assumptions, blockers, or next steps only in chat messages or private scratchpads.

## Mandatory files in the repository

Keep these files current from the first session:

| File | Purpose | Update rule |
|---|---|---|
| `AGENTS.md` | Always-on instructions for coding agents | Change only when workflow rules change |
| `CLAUDE.md` | Claude Code entrypoint that imports `AGENTS.md` | Keep aligned with `AGENTS.md` |
| `PROJECT_STATE.md` | One-page snapshot of current phase and next actions | Update at the beginning and end of every work session, and after major phase changes |
| `OWNER_DECISIONS.md` | Business decisions and unresolved questions | Update immediately after an explicit owner answer |
| `DECISION_LOG.md` | Technical/design decisions with context and consequences | Add an entry whenever a non-trivial project decision is made |
| `WORK_LOG.md` | Chronological record of work, files, commands, evidence, and blockers | Append after every meaningful work block |
| `research/REFERENCE_URLS.md` | Owner-provided reference URLs and status | Update when a URL is added, changed, or completed |
| `research/REFERENCE_SYNTHESIS.md` | Cross-reference findings and original 4YOU directions | Update after each research batch |
| `docs/design-system/` | Approved tokens, components, patterns, and changes | Update as the design system is proposed/approved/implemented |

If the repository does not yet exist, create these files as soon as the private repo is initialized. Until then, maintain them in the project workspace and commit them as the first documentation baseline.

## Session-start protocol — mandatory every time

At the start of every new session or after a context reset:

1. Read `AGENTS.md` and `PROJECT_STATE.md` first.
2. Read `OWNER_DECISIONS.md` and the latest entries in `WORK_LOG.md` and `DECISION_LOG.md`.
3. Read only the relevant detailed brief/research/implementation docs for the current task.
4. Inspect `git status`, current branch, latest commit, and uncommitted changes before editing.
5. Verify whether the last recorded state agrees with the actual repository and tools. If not, update the state with the observed truth; never assume logs are always current.
6. Resume from the last completed, evidence-backed checkpoint. Do not restart completed research or overwrite usable artifacts.
7. Tell the owner briefly what has already been completed and what the next concrete action is when a progress report is appropriate.

Never ask the owner to repeat information already recorded as Confirmed in `OWNER_DECISIONS.md`.

## During-work recording protocol

After every meaningful work block (for example: tool installation, analysis of a URL, design synthesis, schema change, implementation milestone, test run, bug fix, or deployment change), append to `WORK_LOG.md`:

- Date/time and session identifier if available.
- Phase and objective.
- Actions performed.
- Commands/tools/skill names and versions where known.
- Evidence created and exact paths.
- Files changed.
- What succeeded, what failed, and exact error summaries.
- Decisions made and whether they are confirmed/proposed/open.
- Risks, assumptions, and unresolved questions.
- Exact next action.

Do not log every trivial shell command. Record meaningful work in enough detail that another agent can reproduce or continue it.

## Research recording requirements

For every owner-provided reference URL:

- Add it to `research/REFERENCE_URLS.md` before browsing.
- Save a complete report and evidence links under `research/references/REF-XX/`.
- Record observed facts separately from estimates and inferences.
- Store screenshots, videos, transition specs, DOM/structure notes, responsive measurements, assets manifests, and interaction tables where available.
- Record failed or inaccessible inspections and why they failed.
- Add transferable patterns and anti-patterns to the synthesis file.
- Update `PROJECT_STATE.md` and `WORK_LOG.md` after the reference is complete.

For every research conclusion that influences the product, link the evidence path and explain its impact. Do not write vague notes such as “the animation is smooth”; record trigger, duration/easing if measured, movement, viewport, and evidence path.

## Decision recording rules

- Owner business decisions belong in `OWNER_DECISIONS.md`.
- Engineering and design choices belong in `DECISION_LOG.md` with context, options considered, choice, rationale, consequences, status, and date.
- Do not silently convert guesses into confirmed choices.
- When a decision is superseded, mark it superseded and link the newer decision; do not erase history.
- Distinguish `Confirmed`, `Proposed`, `Open`, and `Superseded`.

## End-of-session checkpoint

Before finishing any work session:

1. Update `PROJECT_STATE.md` with current phase, completed items, blockers, current branch/commit, and exact next steps.
2. Append a `WORK_LOG.md` entry.
3. Update decision/research files affected by this session.
4. Run relevant tests or document why they were not run.
5. Review `git diff` and `git status`.
6. Commit a coherent documentation/research/code checkpoint when safe and allowed. Never commit secrets, credentials, private guest information, or raw payment evidence.
7. Do not claim that a file is saved, committed, pushed, or backed up unless Git proves it.

## Handoff format

When pausing or handing the project to another agent, the final section of `PROJECT_STATE.md` must contain:

```text
CURRENT PHASE:
LAST COMPLETED CHECKPOINT:
CURRENT BRANCH / COMMIT:
WORKING TREE:
ACTIVE REFERENCE / FEATURE:
FILES TO READ NEXT:
BLOCKERS:
OWNER INPUT NEEDED:
EXACT NEXT ACTION:
DO NOT REPEAT:
```

The next agent must be able to continue using the repository alone. If any critical context still exists only in chat, move it into the correct project file before pausing.

## Accuracy and privacy

- Do not store `.env` values, API keys, tokens, passwords, private URLs, payment credentials, or customer personal data in Markdown logs.
- Log names/paths/statuses, not secret values.
- Do not store real booking screenshots or payment evidence in Git.
- Keep research artifacts scrubbed of cookies, session tokens, and personal data.
- State uncertainty plainly and preserve exact error messages where safe.
