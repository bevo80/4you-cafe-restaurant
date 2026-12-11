# 4YOU — Tool Readiness Report

**Verified:** 2026-12-11
**Verified by:** OpenCode agent session
**Status:** Toolkit READY for reference capture and analysis (with the limitations below)

## 1. Host environment

| Item | Verified value |
|---|---|
| Active agent host | **OpenCode** (not Codex or Claude Code) |
| OS | Windows 11 Pro, build 10.0.26300 |
| Windows shell | PowerShell 5.1.26100.9818 |
| Repository path | `D:\4you_cafe` (Windows filesystem, visible to WSL as `/mnt/d/4you_cafe`) |
| WSL | WSL2, default distribution `Ubuntu` |
| Linux distribution | Ubuntu 24.04.1 LTS |
| Linux user / home | `bevo` / `/home/bevo` |
| Linux agent CLI | None installed (`codex`, `claude`, `opencode` not present inside WSL) |
| Windows Git | 2.53.0.windows.1 |
| Windows GitHub CLI | 2.102.0 (2026-09-30), authenticated as `Bavleyhesham8` |
| Windows Node | v24.14.0 (not used for the toolkit) |

The toolkit runs inside WSL2 Ubuntu. OpenCode runs on Windows and reaches those tools through
documented wrapper commands (section 5). This is a supported working arrangement for this
project, but it differs from the upstream assumption that the host agent itself runs inside the
same Linux environment.

## 2. Dependencies inside WSL2 Ubuntu

| Tool | Verified version | Location | Notes |
|---|---|---|---|
| `uv` | 0.13.14 | `~/.local/bin/uv` | Installed user-space |
| Python | 3.12.3 | system `python3` | Used by the toolkit via `uv` |
| Node.js | v26.15.0 | `~/.local/bin/node` | Wrapper adds private `libatomic` path |
| npm | 11.21.3 | `~/.local/bin/npm` | Wrapper adds private `libatomic` path |
| FFmpeg | N-129876-gaf226e2171-20261211 | `~/.local/bin/ffmpeg` | Has `libvpx` (WebM) and `libx264` (MP4) encoders |
| ImageMagick | 7.1.2-31 Q16-HDRI | `~/.local/opt/imagemagick` → `~/.local/bin/magick` | Installed from conda-forge; no sudo needed |
| `dssim` | 3.4.0 | `~/.local/bin/dssim` | `dssim --version` is unsupported; use `dssim --help` |
| `agent-browser` | 0.45.0 | `~/.local/bin/agent-browser` | Wrapper adds private Chrome library path |
| Chrome for Testing | 159.0.8154.59 | `~/.agent-browser/browsers/chrome-159.0.8154.59/chrome-linux64/chrome` | Headless only in this WSL setup |
| Git | 2.43.0 | system | Cloned toolkit checkout |

### Browser smoke test

- `agent-browser doctor` result: **10 pass, 0 warn, 0 fail** (headless launch + `about:blank` in 2.99 s).
- Opened `https://example.com`, captured a screenshot, and closed the session successfully.
- Test screenshot: `/tmp/4you-readiness.png` (60 KB) inside WSL — local test evidence only, not committed.

## 3. UI Clone Skills installation

| Item | Verified value |
|---|---|
| Upstream project | `https://github.com/voidmatcha/ui-clone-skills` |
| Local checkout | `/home/bevo/dev/ui-clone-skills` (WSL ext4) |
| Commit | `c6dacc7a14ca1bc655dbda99c25cbfd5f0baf3e6` (2026-09-26) |
| Python environment | `uv sync` completed in the checkout |
| Package imports | `ui_clone`, `Pillow`, `scikit-image` import successfully |
| Pipeline driver | `uv run python -m ui_clone.pipeline` responds with its usage/help |

Skills used:

- `ui-reverse-engineering` — entry point for reference decode/recreate workflow.
- `ui-capture` — baseline capture evidence (screenshots, scroll, hover, motion).
- `visual-debug` — only for comparing an actual implementation against reference evidence.

### How the skills are exposed to OpenCode

Upstream `install.sh` registers plugins for Claude Code and Codex only. The active host is
OpenCode, so the installer was **not** used as the registration path. Instead, the three skill
directories were copied to OpenCode's global compatibility path:

```text
C:\Users\OPT\.agents\skills\
  ui-reverse-engineering\
  ui-capture\
  visual-debug\
  4YOU_TOOLING_NOTE.md
```

OpenCode discovery evidence: all three skills are listed as available skills in the running
session, with the expected descriptions. The skill files themselves exist at the path above.

**Important limitation:** the upstream enforcement hooks, dependency bootstrap, and pipeline
gates are **not active** in OpenCode. The agent must follow the documented pipeline and gates
manually and record evidence in each `research/references/REF-XX/` folder. Do not claim hook
enforcement that is not present.

## 4. Install commands used (reproducible summary)

All commands were run as the `bevo` WSL user, without `sudo`, except the system packages that
were already present.

```bash
# uv, ffmpeg, dssim, agent-browser (user-space)
# (installed via official user-space installers; binary locations listed above)
npm install -g agent-browser
agent-browser install

# Chrome for Testing, resumable download + extraction because the helper timed out
# https://storage.googleapis.com/chrome-for-testing-public/159.0.8154.59/linux64/chrome-linux64.zip

# Missing Chrome shared libraries extracted from Ubuntu .deb packages into:
#   ~/.local/opt/chrome-libs
# Packages: libnspr4, libnss3, libasound2t64

# ImageMagick from conda-forge
~/miniconda3/bin/conda create -y -p ~/.local/opt/imagemagick -c conda-forge imagemagick

# Toolkit
git clone https://github.com/voidmatcha/ui-clone-skills.git ~/dev/ui-clone-skills
cd ~/dev/ui-clone-skills && git checkout c6dacc7a14ca1bc655dbda99c25cbfd5f0baf3e6
uv sync
```

Environment workarounds:

- Node needed `libatomic.so.1`; the Ubuntu `libatomic1` package was extracted to
  `~/.local/opt/lib/atomic` and `node`/`npm`/`npx` wrappers set `LD_LIBRARY_PATH`.
- Chrome needed `libnspr4`, `libnss3`, and `libasound2`; those were extracted to
  `~/.local/opt/chrome-libs`.
- `~/.local/bin` is not always on the PATH in non-login WSL shells. Scripts should set it
  explicitly or use `bash -lc`.

## 5. Windows wrapper commands

These make the WSL tools callable from Windows OpenCode without retyping `wsl` arguments:

| Windows command | File | Behavior |
|---|---|---|
| `agent-browser` | `C:\Users\OPT\.local\bin\agent-browser.cmd` | Runs the WSL `agent-browser` 0.45.0 |
| `ui-clone-pipeline` | `C:\Users\OPT\.local\bin\ui-clone-pipeline.cmd` | Runs the pipeline from the WSL checkout with `D:\4you_cafe` as working directory |

Direct equivalents:

```powershell
wsl -d Ubuntu -- /home/bevo/.local/bin/agent-browser <args>
wsl -d Ubuntu -- /usr/bin/env -C /mnt/d/4you_cafe /home/bevo/.local/bin/ui-clone-pipeline <args>
```

ImageMagick and `dssim` are intentionally **not** exposed as Windows commands; run them inside
WSL scripts so library paths and file paths stay consistent.

## 6. Remaining owner actions

1. **GitHub remote approval (required before using `origin`):** the existing remote
   `origin` still points to `https://github.com/bevo80/4you_cafe.git`, which does not resolve
   under the authenticated account. The new private repository was created and pushed through
   a separate remote named `4you`. Approve replacing `origin` with the new repository URL, or
   confirm that `bevo80/4you_cafe` should be restored instead.
2. **GitHub account confirmation:** the repository was created under the authenticated account
   `Bavleyhesham8`. Confirm this is the intended owner account.
3. **Inspiration URLs:** supply the websites/screens the owner wants analyzed.
4. **Booking questions:** answer the highest-impact open items in `OWNER_DECISIONS.md`.
5. **Optional system packages:** if the owner prefers system-wide Chrome libraries and
   ImageMagick, run `sudo apt install -y imagemagick ffmpeg` in WSL. Not required now; the
   user-space setup works.

## 7. Limitations and warnings

- No upstream plugin hooks, automatic dependency bootstrap, or gate enforcement in OpenCode;
  the pipeline is followed manually.
- Headless Chrome only. There is no interactive Linux desktop in this environment; visual
  verification is through screenshots and recordings.
- The project lives on the Windows drive (`/mnt/d`), which is slower than WSL ext4. Reference
  capture output should stay small and temporary.
- Browser captures are excluded from Git by `.gitignore`; only Markdown reports and extracted
  JSON evidence are committed.
- The WSL toolchain is user-space and pinned by version. Re-running installers may update
  versions; record any change in this file.
- Do not analyze third-party sites behind authentication, paywalls, or bot protection, and do
  not submit real bookings or payments on reference sites.

## 8. Readiness verdict

| Area | Verdict |
|---|---|
| Reference capture (`agent-browser` + Chrome) | Ready, headless |
| Recording/motion capture (FFmpeg) | Ready |
| Image analysis / comparison (`magick`, `dssim`) | Ready |
| Reverse-engineering pipeline | Ready (manual gates) |
| Skill discovery in OpenCode | Ready (three skills listed) |
| GitHub private repository | Created; remote naming awaits owner approval |

**No production application code has been started.**
