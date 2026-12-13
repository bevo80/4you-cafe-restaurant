# 4YOU — GitHub Repository Setup

## Current destination (2026-12-13)

**Repository:** `https://github.com/bevo80/4you-cafe-restaurant`
**Visibility:** PRIVATE (verified)
**Default branch:** `main` (verified)
**Initial project payload commit:** `4d1c32905a915e52530954ae529d39c9c06099e7`
**Pushed branches:** `main`, `redesign` (both pointed to the initial payload commit when verified)
**Authenticated GitHub CLI account:** `bevo80`

The owner requested this account. The private repository was created after confirming that no repository with this name existed. The local `origin` now points here. The previous `4you` remote to `Bavleyhesham8/4you-cafe-restaurant` remains intact; no force push or history rewrite was used.

**Visibility incident:** Immediately after the first push, `gh repo view` reported `PUBLIC` despite `gh repo create --private`. The repository was changed to `PRIVATE` immediately and re-verified. The exact public interval is unknown. The pushed project notes include owner-supplied business contact/payment numbers; no credentials or populated environment files were staged. The owner should review whether those numbers need replacing. Changing visibility cannot guarantee that no public copy was accessed or cached.

Verification:

```text
$ gh repo view bevo80/4you-cafe-restaurant --json nameWithOwner,visibility,url,defaultBranchRef
{"defaultBranchRef":{"name":"main"},"nameWithOwner":"bevo80/4you-cafe-restaurant",
 "url":"https://github.com/bevo80/4you-cafe-restaurant","visibility":"PRIVATE"}

$ git ls-remote --heads origin
4d1c32905a915e52530954ae529d39c9c06099e7  refs/heads/main
4d1c32905a915e52530954ae529d39c9c06099e7  refs/heads/redesign
```

GitHub CLI authentication is connected to `bevo80`; the VS Code Accounts menu is separate and was not changed.

## Previous repository (2026-12-11)

**Setup date:** 2026-12-11
**Repository:** `https://github.com/Bavleyhesham8/4you-cafe-restaurant`
**Visibility:** PRIVATE (verified)
**Default branch:** `main` (verified)
**Initial commit:** `80bc88af07f46ae0caa3e96a4000d4471e122a11`
**Commit message:** `chore: establish project brief, research workspace, and tooling readiness`

## Account

| Item | Value |
|---|---|
| Authenticated GitHub CLI account | `Bavleyhesham8` |
| CLI version | 2.102.0 |
| Scopes | `repo`, `workflow`, `gist`, `read:org` |

The repository was created under `Bavleyhesham8`, the account authenticated in GitHub CLI on
this machine. **Owner must confirm this is the intended owner account.** The existing remote
still references `bevo80`; see blockers below.

## Remotes

| Remote | URL | Status |
|---|---|---|
| `origin` | `https://github.com/bevo80/4you_cafe.git` | **Legacy / broken.** Untouched; requires owner approval before change. |
| `4you` | `https://github.com/Bavleyhesham8/4you-cafe-restaurant.git` | Active; `main` tracks `4you/main`. |

`origin` was deliberately **not** replaced or removed because `07_GITHUB_REPOSITORY.md` and the
owner's instructions prohibit changing an existing remote without approval. The working push
path is the separate `4you` remote.

## Verification evidence

```text
$ gh repo view Bavleyhesham8/4you-cafe-restaurant --json name,url,visibility,isPrivate,defaultBranchRef
{"defaultBranchRef":{"name":"main"},"isPrivate":true,"name":"4you-cafe-restaurant",
 "url":"https://github.com/Bavleyhesham8/4you-cafe-restaurant","visibility":"PRIVATE"}

$ git ls-remote 4you refs/heads/main
80bc88af07f46ae0caa3e96a4000d4471e122a11  refs/heads/main

$ gh api repos/Bavleyhesham8/4you-cafe-restaurant/commits/main --jq ".sha"
80bc88af07f46ae0caa3e96a4000d4471e122a11
```

Local commit and remote `main` match exactly.

## What was committed

- Project brief Markdown (`01`–`10`, `AGENTS.md`, `CLAUDE.md`, `README.md`, prompts, logs,
  owner decisions).
- `assets/4you-logo-original.png` and `assets/old-website-homepage-reference.webp` (supplied
  brand/reference assets).
- `.gitignore` covering dependencies, builds, environment files, browser captures, local
  databases, and private business data.
- `research/TOOL_READINESS.md`, `research/REFERENCE_URLS.md`.
- `docs/design-system/` workspace with tokens, components, motion, and accessibility folders.

No `.env` files, secrets, credentials, customer records, reservation exports, or deposit
screenshots were committed. Legacy tracked lowercase `readme` was removed in favor of
`README.md` during the initial commit, resolving the Windows case-insensitivity conflict.

## Blockers / owner decisions needed

1. **Replace `origin`?** Approve changing `origin` to
   `https://github.com/Bavleyhesham8/4you-cafe-restaurant.git` (recommended, matches
   `07_GITHUB_REPOSITORY.md`), or confirm the intended destination is `bevo80/4you_cafe`.
2. **Account confirmation:** confirm `Bavleyhesham8` is the correct GitHub owner.

## Rules for future work

- Never force-push or rewrite shared history without explicit owner approval.
- Never commit secrets, `.env` values, guest data, reservation exports, or deposit evidence.
- Use feature branches for substantial work; keep `main` deployable.
- Do not connect Vercel or deploy until the owner approves design and production phases.
