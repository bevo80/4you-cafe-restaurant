# 01 — Agent Setup: UI Reverse-Engineering Toolkit

## Objective

Prepare the coding-agent environment to inspect websites and capture their rendered structure, responsive behavior, assets, and interactions. The first toolkit to evaluate is:

- **UI Clone Skills:** https://github.com/voidmatcha/ui-clone-skills
- Main skill: `ui-reverse-engineering`
- Supporting skills: `ui-capture`, `visual-debug`

The project's stated workflow is capture → decode → recreate → verify. Use its current README and skill instructions as the source of truth. Capabilities and CLI options may change; never invent command flags.

## Platform requirement

The current project documentation describes macOS 14+ and Ubuntu 22.04+ (native or WSL2) as supported/tested environments and does not support native Windows.

If the owner is on Windows:

1. Check whether WSL2 and Ubuntu are already installed.
2. If missing, explain the requirement and ask the owner to install WSL2; do not restart the machine automatically.
3. Official guide: https://learn.microsoft.com/windows/wsl/install
4. Run the toolkit inside Ubuntu/WSL2, not PowerShell or native Windows Python.
5. Prefer the repository under the WSL Linux filesystem, e.g. `~/projects/4you`, unless the owner's editor workflow requires another location.
6. Verify the selected agent CLI is callable from inside the same WSL environment. A Windows-installed CLI may not be available inside Ubuntu.

Typical owner-run PowerShell command, only if WSL is absent:

```powershell
wsl --install
```

Do not ask the owner to share their Linux password.

## Read-only environment inspection

Run checks before installation:

```bash
uname -a
cat /etc/os-release 2>/dev/null || true
node --version 2>/dev/null || true
npm --version 2>/dev/null || true
python3 --version 2>/dev/null || true
uv --version 2>/dev/null || true
git --version 2>/dev/null || true
ffmpeg -version 2>/dev/null | head -n 1 || true
magick -version 2>/dev/null | head -n 1 || convert -version 2>/dev/null | head -n 1 || true
dssim --version 2>/dev/null || true
agent-browser --version 2>/dev/null || true
command -v codex || true
command -v claude || true
```

The current upstream installation guide lists these runtime dependencies; verify exact requirements in the live guide before installing:

- `uv` and Python 3.11+
- `agent-browser`
- FFmpeg
- ImageMagick
- `dssim`
- Git (for checkout-based installation)
- Node/npm and/or Cargo only where required by the current installer/dependency path

Do not assume a Node minimum version that is not stated by the current upstream documentation.

Do not install a compatible dependency twice.

## Safe installation sequence

Do not pipe a remote script directly into a shell.

```bash
mkdir -p ~/dev
cd ~/dev
git clone https://github.com/voidmatcha/ui-clone-skills.git
cd ui-clone-skills

# Inspect the installer before running it.
sed -n '1,280p' install.sh
```

The current upstream guide supports a downloaded installer or a checkout-based install. Prefer the checkout-based path so the script can be inspected first. The documented installer registers whichever supported host CLI is present; flags can target one host:

```bash
# Codex only
./install.sh --codex-only

# Claude Code only
./install.sh --claude-only
```

Run only the path for the active host unless the owner explicitly uses both. The upstream install guide also documents a one-line installer; do not use it blindly. Inspect the installer and its effects first. Do not add automatic yes/skip flags for privileged installation. Let the owner review system package changes and `sudo` prompts. If installation fails, capture the exact error and diagnose it instead of repeatedly reinstalling.

After installation, follow the current repository instructions for hook activation and session restart. The installer's behavior may change; the live README wins over this document.

## Verify actual availability

1. Confirm the selected agent runs inside the same WSL environment.
2. Confirm the skill files exist at the installer's reported locations.
3. Start a fresh agent session if required.
4. Ask the agent to identify `ui-reverse-engineering`, `ui-capture`, and `visual-debug`.
5. Run a documented diagnostics/status command if one exists.
6. Do not mark setup complete merely because the installer returned exit code 0.

## Additional tools — add only when useful

- **Playwright:** end-to-end tests and mobile emulation for the actual 4You implementation.
- **Lighthouse:** performance checks on production-like builds.
- **axe-core / @axe-core/playwright:** accessibility checks.
- **Firecrawl:** optional fallback only if the reference set requires broad crawling or interactions that the UI Clone Skills/browser workflow cannot capture.

Keep reverse-engineering and QA tools out of the production browser bundle.

## Safe and ethical inspection

- Do not bypass login, paywall, CAPTCHA, anti-bot restrictions, or access controls.
- Do not submit forms that create real bookings, payments, accounts, or purchases on reference websites.
- Do not retrieve private visitor data.
- Do not copy third-party logos, original photography, illustrations, text, or source code into 4You without permission/licensing.
- Treat downloaded scripts and browser artifacts as untrusted.
- Record unavailable evidence as unknown; never guess motion parameters.

## Expected report

Create `research/TOOL_READINESS.md` with:

- OS, shell, agent host, and WSL2 status.
- Detected dependency versions.
- What was already installed.
- What was installed and the commands used.
- Skill and hook verification evidence.
- Remaining owner actions.
- Limitations and warnings.

## Current official installation references

- Upstream install guide: https://github.com/voidmatcha/ui-clone-skills/blob/main/README_detail/install.md
- Upstream main README: https://github.com/voidmatcha/ui-clone-skills#readme
- The upstream guide documents a no-hooks `npx skills add` path. Avoid it when the project requires enforcement hooks/gates; installing only the SKILL.md files does not enable the hooks, dependency bootstrap, or pipeline gate enforcement.
