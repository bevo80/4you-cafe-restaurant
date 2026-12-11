# 07 — GitHub Repository Setup (VS Code-connected account)

## Goal

Create or safely connect the project's GitHub repository **before application implementation**, so the owner and coding agent can collaborate through the GitHub account already connected in VS Code.

- Repository name: `4you-cafe-restaurant`
- Visibility: **Private** by default.
- Primary branch: `main`.
- Remote name: `origin`.
- Do not make the repository public unless the owner explicitly approves.

## 1. Inspect before changing anything

From the intended project workspace, inspect:

```bash
pwd
git status --short --branch 2>/dev/null || true
git remote -v 2>/dev/null || true
git branch --show-current 2>/dev/null || true
gh --version 2>/dev/null || true
gh auth status 2>&1 || true
```

Also identify the active VS Code workspace and confirm which GitHub account is connected in VS Code. The `gh` CLI identity and VS Code identity should match. Do not print tokens or credential files. Use `gh api user --jq .login` to identify the authenticated account, then check whether `<account>/4you-cafe-restaurant` already exists before trying to create it. If it exists, verify visibility and ask whether to reuse it; never attempt to overwrite it.

### Existing repository safeguards

- If the current folder already has an `origin`, inspect its URL and repository identity before doing anything.
- If it already points to the intended `4you-cafe-restaurant` repository, reuse it; do not create a duplicate.
- If it points to another repository, stop and ask the owner before changing/removing the remote.
- Do not overwrite existing project files or rewrite Git history.
- Do not use `git push --force` or `--force-with-lease`.

## 2. Authenticate safely

Preferred path: use GitHub CLI if already installed and authenticated.

```bash
gh auth status
```

If `gh` is not installed or is not authenticated, stop and guide the owner to connect GitHub through VS Code's Accounts menu or run:

```bash
gh auth login
```

The owner completes authentication in the browser/device flow. Never ask the owner to paste a password, personal access token, recovery code, or SSH private key into chat or a project file. Do not scrape VS Code credential storage.

## 3. Prepare the project folder

Use the current VS Code workspace only if it is clearly the intended 4YOU project directory. Otherwise create/open a dedicated folder named `4you-cafe-restaurant` under the owner's normal projects directory.

Place the provided agent brief inside the repository, preferably under `docs/project-brief/`, including the Markdown files and the two supplied reference assets. Do not include downloaded browser captures, private customer data, or payment screenshots in the Git repository.

Before the first commit:

- Add/verify `.gitignore` for Node.js, Next.js, local environment files, build outputs, test artifacts, local databases, browser captures, logs, and private uploads.
- Include `.env.example` only if it contains placeholder names and no real values.
- Run `git status --short` and inspect every staged file.
- Do not commit `.env`, `.env.local`, `.env.*` containing values, API keys, Supabase service-role keys, GitHub tokens, database dumps, guest phone numbers, reservation exports, or deposit screenshots.
- Business contact/payment receiving numbers should be configured through protected admin/business settings, not placed into code or public source-controlled configuration.

A minimal safe ignore list should include at least:

```gitignore
node_modules/
.next/
out/
dist/
build/
coverage/
.env
.env.*
!.env.example
*.log
.DS_Store
.vscode/
playwright-report/
test-results/
artifacts/
browser-captures/
research/captures/
*.sqlite
*.sqlite3
*.db
supabase/.temp/
```

Extend it for the project's actual upload/local-data paths. Do not ignore source code or approved public brand assets.

## 4. Create the private repository

Only after confirming the active account and clean staging list, use GitHub CLI:

```bash
gh repo create 4you-cafe-restaurant --private --source=. --remote=origin --push
```

If the folder is not yet a Git repository, initialize it deliberately with `git init`, set the initial branch to `main` (`git branch -M main` only for this new local repository), review staged files, and create an initial commit before creating/pushing the private repository. Do not blindly execute commands if the folder already contains Git history.

If the GitHub organization/account requires a different owner namespace, confirm the intended owner with the user before creating it.

## 5. Verify the result

Run and record:

```bash
git status --short --branch
git remote -v
gh repo view --json name,url,visibility,defaultBranchRef
```

Confirm all of the following:

- Repository is named `4you-cafe-restaurant`.
- Visibility is `PRIVATE`.
- `origin` points to the intended repository.
- `main` exists remotely and the latest intended commit is pushed.
- No secrets, environment files, guest records, payment screenshots, or local database contents were committed.

Create `research/GITHUB_SETUP.md` with the repository URL, verified account name, visibility, branch, remote, initial commit hash, setup date, and any blockers. Do not include credentials.

## 6. Collaboration rules

- Use feature branches for substantial changes after implementation begins; keep `main` deployable.
- Use descriptive commits and push regularly.
- Never force-push or rewrite shared history without explicit owner approval.
- Never commit `.env` files, secrets, real guest records, reservation exports, or deposit proof images.
- Do not connect Vercel or deploy the public site until the owner approves the design and production phase.
- If repository creation fails because authentication is missing, stop and report the exact owner action; do not claim success.
