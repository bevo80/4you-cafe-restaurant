# Frontend AI Toolkit — Existing Project Setup & Enhancement Runbook

> **Purpose:** Give an AI coding agent a complete, safe, repeatable plan to inspect an existing application, install compatible frontend design skills and MCP integrations, establish a consistent design system, and use the toolkit to improve the current UI without damaging existing functionality.
>
> **Important:** This is an execution brief, not permission to replace the application architecture or redesign everything blindly. Inspect first, preserve the current project, and make improvements incrementally.

---

## 0. Execution contract — read before doing anything

You are working inside an **existing project**. Your job is to enhance it, not scaffold a new application.

Follow these rules throughout the task:

1. **Inspect before installing.** Identify the actual framework, language, package manager, CSS system, component library, current AI coding agent, MCP support, and existing design conventions.
2. **Do not assume the stack.** Do not assume Next.js, React, Tailwind, shadcn/ui, Cursor, Claude Code, or any other particular technology. Detect what is present.
3. **Prefer project-local setup.** Install skills and project configuration in this repository whenever supported. Do not install tools globally unless the official installer requires it or the user explicitly asks for global availability.
4. **Preserve existing files.** Never overwrite `AGENTS.md`, `CLAUDE.md`, `.cursor/rules`, `components.json`, `package.json`, `tsconfig.json`, lockfiles, CSS entry points, or MCP configuration without inspecting and safely merging the existing content.
5. **Do not use destructive commands.** Never run `git reset --hard`, `git clean -fd`, broad deletion commands, or mass file replacement. Do not discard pre-existing user changes.
6. **Do not upgrade the whole stack.** Do not upgrade framework, React, Tailwind, TypeScript, bundler, database, or unrelated dependencies merely to make an optional UI library installable.
7. **Use the project's existing package manager.** Detect npm, pnpm, yarn, or bun from lockfiles and package metadata. Do not introduce a second package manager or a second lockfile.
8. **Avoid duplicate systems.** If the project already has a component library, animation library, design-token system, or equivalent agent skills, evaluate and reuse it before adding another.
9. **No unnecessary paid services.** Use free capabilities by default. Do not subscribe, purchase, enable paid plans, create API keys, or consume paid credits. If authentication is required, leave a clear user action and continue with other tasks.
10. **Protect credentials.** Never write API keys, access tokens, passwords, cookies, or private credentials into tracked files, source code, screenshots, logs, or this guide. Use the agent's secure sign-in flow or an ignored environment file when the official documentation requires one.
11. **Do not claim verification without evidence.** Run the available checks and report exactly what passed, failed, or could not be run.
12. **Do not stop for routine choices.** Choose safe defaults based on the detected project. Ask the user only when a required credential, irreversible action, paid feature, or genuinely ambiguous product decision blocks progress.
13. **Keep the app functional.** Preserve routes, API contracts, authentication, authorization, forms, validation, business logic, database access, server actions, and current user journeys. Visual changes must not silently change behavior.
14. **No commit unless explicitly requested.** Leave the changes reviewable in the working tree.

### Required final result

At the end, provide:

- Detected stack and coding agent.
- Skills installed and their project paths.
- MCP servers configured and how the agent connects to them.
- Runtime dependencies actually added (and why).
- Design-system and project-context files created or updated.
- UI improvements made, with paths/screens affected.
- Commands run and test/build/lint results.
- Any authentication or manual steps still required.
- Any tools intentionally skipped because they were incompatible or unnecessary.

---

## 1. Toolkit architecture — understand the different tool types

Do not treat all integrations as the same thing.

| Tool type | What it provides | Examples in this setup |
|---|---|---|
| **Agent skill** | Reusable instructions and workflows that teach the coding agent how to perform a task | UI UX Pro Max, Impeccable, Emil Kowalski skills, 21st.dev skill |
| **MCP server** | A tool connection that lets the agent query external documentation, component registries, or other capabilities | Motion MCP, shadcn MCP, 21st.dev MCP where supported |
| **Component registry / CLI** | Searchable source code that can be added to the actual application | shadcn registries, 21st.dev CLI, Aceternity registry |
| **Runtime library** | A dependency that executes in the user's website or app | Motion, GSAP, Rive web runtime, Spline embed/runtime |
| **Agent plugin / marketplace integration** | A host-specific package that may bundle skills, MCP configuration, or commands | Claude Code plugins or editor-specific extensions |

A skill does **not** automatically install an animation runtime. An MCP server does **not** automatically add a dependency to the website. A component copied into the project is still application code and must be reviewed, styled, tested, and maintained like any other code.

---

## 2. Recommended toolkit and installation priority

Install the core tools below where compatible. Keep optional tools optional.

### Core — install if supported by the current coding agent

| Priority | Tool | Role | Installation policy |
|---|---|---|---|
| P0 | **UI UX Pro Max** | Design intelligence, design-system guidance, colors, typography, layout and UX patterns | Install project-locally using the detected agent or universal skills target |
| P0 | **Impeccable** | UI critique, design audits, polish, layout, typography, color and animation review | Install project-locally using its official installer |
| P0 | **Emil Kowalski Skills** | Animation judgment, choreography, review, improvement and motion restraint | Install the official skill pack; use relevant skills rather than invoking all of them for every task |
| P1 | **21st.dev CLI + agent skill** | Search, explore, generate and install React/shadcn components | Install the skill and CLI; user authentication may be needed for account features |
| P1 | **shadcn MCP** | Search and install components through the shadcn registry | Configure only if the project is compatible with shadcn registries and the current agent supports MCP |
| P1 | **Motion AI Kit** | Motion documentation skill and Motion MCP for current examples/docs | Install project-locally; install the Motion runtime only if the project needs it |

### Optional — install only when the project needs the capability

| Tool | Use it when | Do not use it when |
|---|---|---|
| **Aceternity UI registry** | The project is a compatible React 19 + Tailwind CSS v4 app and a specific animated/visual component adds value | The project is non-React, not on a compatible Tailwind version, or the component would make a business UI unnecessarily flashy |
| **GSAP + official GSAP skills** | A page needs complex timelines, pinned/scroll-driven storytelling, SVG morphing, or coordinated sequences | Simple hover, button, dialog, disclosure, or normal dashboard transitions are enough |
| **Rive** | You need interactive vector illustrations, mascots, state-machine animations, or sophisticated animated icons | Ordinary component transitions are sufficient |
| **Spline** | You need an interactive 3D scene or 3D product presentation | The UI is a conventional dashboard or 3D would slow down the experience |
| **Figma MCP** | The user supplies an actual Figma file/design and requests design-to-code work | No Figma source is involved |
| **Taste Skill** | The current scope is a public marketing website or landing page | The current scope is primarily an internal dashboard or dense business application |

### Primary animation-engine decision

- For a React application, **Motion** is the default choice for normal interface motion when no suitable animation system already exists.
- For non-React applications, first inspect the project's native animation approach. Motion's JavaScript APIs may still be relevant, but do not force React-specific APIs into another framework.
- Add **GSAP** only for animation requirements that justify its timeline/scroll capabilities.
- Do not install multiple animation engines just because they are available.
- Do not replace an existing animation library without a clear technical reason and a migration plan.

---

## 3. Phase A — project and environment discovery

Complete this phase before making changes.

### 3.1 Inspect repository state

Run appropriate equivalents for the current operating system:

```bash
pwd
git status --short
git branch --show-current
git rev-parse --show-toplevel
```

Then inspect the repository root and relevant folders. Do not print `.env` contents or other secrets.

Record:

- Repository root.
- Whether Git is initialized.
- Existing uncommitted changes.
- Main application entry points.
- Main routes/pages/screens.
- Existing `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `README.md`, `.github/copilot-instructions.md`, `.cursor/rules`, `.claude/`, `.agents/`, or equivalent instructions.
- Existing MCP configuration locations.
- Existing screenshots, visual tests, browser automation or Storybook setup.

If the working tree already has user changes, preserve them. Do not assume those changes belong to this task.

### 3.2 Detect stack and package manager

Inspect, when present:

- `package.json` and the lockfile.
- `vite.config.*`, `next.config.*`, `astro.config.*`, `nuxt.config.*`, `svelte.config.*`, `angular.json`, or equivalent.
- `tsconfig.json` / `jsconfig.json`.
- Tailwind configuration and CSS entry points.
- `components.json` (shadcn configuration).
- Existing component folders and utility functions.
- Current icon package and typography/font loading.
- Current animation dependencies.

Detect and record:

- Framework and version.
- Rendering model (SPA, SSR, SSG, server components, etc.).
- Language (TypeScript/JavaScript or other).
- Package manager and version.
- CSS solution and version (Tailwind v3/v4, CSS Modules, Sass, vanilla CSS, styled-components, etc.).
- Component system (shadcn/ui, Radix, MUI, Chakra, Mantine, Ant Design, custom, etc.).
- Icon library.
- Existing animation library.
- Test, lint, typecheck and build commands.

Do not run a package manager command that creates a new lockfile for another package manager.

### 3.3 Detect the current AI coding agent

Identify the active host from the environment and existing configuration. Possible hosts include:

- Claude Code
- Cursor
- OpenAI Codex
- Windsurf
- GitHub Copilot
- Gemini CLI
- Antigravity
- OpenCode
- Cline / Roo Code / Kilo Code
- Another agent or custom harness

Do not infer the host solely from the editor name. Detect the actual agent that reads skills and MCP settings.

If the current agent is not explicitly supported by an installer:

1. Prefer the standard project-local Agent Skills location: `.agents/skills/`.
2. Use the tool's documented custom-folder option where provided.
3. For MCP, use only the current host's documented MCP configuration format.
4. If the host cannot load skills or MCP, install no fake integration. Create a clear compatibility note and place the reusable instructions in the project's main agent instruction file.

**Do not install the toolkit globally just to work around an unknown agent.**

### 3.4 Establish a baseline

Before UI work, run the existing project checks where possible:

- Existing lint command.
- Existing typecheck command.
- Existing tests.
- Existing production build.

If the project cannot run, record the exact error and distinguish pre-existing failures from new failures. Do not make unrelated backend or infrastructure changes to get a clean baseline.

If browser preview is available, capture baseline screenshots of:

- The main/most-used screen.
- One secondary screen with meaningful components.
- A narrow mobile viewport.

Do not expose private user data in screenshots. Use seeded/demo data or redact sensitive values.

---

## 4. Phase B — install project-local agent skills

### Important skill-installation rules

- Run installers from the repository root unless their documentation says otherwise.
- Choose **project/workspace installation**, not global installation.
- Use the current official package/repository names below.
- Avoid `--force` unless an existing file has been backed up and a deliberate replacement is required.
- If a skill is already present, inspect its version and contents before reinstalling.
- If an installer asks which agent to target, select the actual detected agent.
- If the agent is unsupported, choose the universal/custom project path only when the host can read that format.
- Reload/restart the coding agent after installation if the installer requires it.

### 4.1 UI UX Pro Max

**Purpose:** Provide design intelligence for layout, style, color, typography, component choices, UX and design-system creation.

Official repository:

- https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

Official project-root installation method (preferred; avoids a global CLI installation):

```bash
npx ui-ux-pro-max-cli init --ai <detected-agent>
```

For an agent not explicitly listed by the installer but compatible with the standard Agent Skills format:

```bash
npx ui-ux-pro-max-cli init --ai universal
```

The npm package name is `ui-ux-pro-max-cli`; it installs the `uipro` command when installed globally. Do **not** use the old `uipro-cli` package. Use the project's local/workspace target when prompted. If the current package version's `npx` invocation differs, follow the current official README rather than guessing.

Prerequisite: the current UI UX Pro Max README specifies Python 3.x for its search script. Check first:

```bash
python --version
```

or:

```bash
python3 --version
```

Do not install Python automatically if it is absent. Report that prerequisite to the user and continue with the other tools.

After installation:

1. Verify the installed skill file exists in the expected agent skills folder.
2. Verify the agent can discover/read it.
3. Use it to inspect the existing UI and propose a design direction based on the actual product and current brand.
4. Generate or update a master design system and page-level overrides (see Phase F).

Useful official reference:

- https://github.com/nextlevelbuilder/ui-ux-pro-max-skill#readme

### 4.2 Impeccable

**Purpose:** A design-quality workflow for creating, critiquing, auditing, refining, polishing and documenting interfaces.

Official documentation:

- https://impeccable.style/tutorials/getting-started/
- https://impeccable.style/commands/

From the project root:

```bash
npx impeccable install
```

Follow the installer prompts:

- Choose the actual coding agent.
- Choose project/workspace installation.
- Do not replace other existing skill folders.
- Do not enable automatic hooks unless the agent's hook behavior and trust model are understood.

After installation, reload the coding agent if required and run its project initialization command:

```text
/impeccable init
```

For Codex, the documented invocation style may be:

```text
$impeccable init
```

Use the syntax documented by the actual host; do not assume every agent uses slash commands.

Then use the appropriate commands during the work:

| Command | When to use |
|---|---|
| `/impeccable init` | Establish project design context |
| `/impeccable critique` | Critique a page or component |
| `/impeccable audit` | Evaluate the current UI |
| `/impeccable polish` | Final visual polish |
| `/impeccable layout` | Improve composition and spacing |
| `/impeccable typeset` | Improve typography |
| `/impeccable colorize` | Improve color usage |
| `/impeccable animate` | Improve motion design |
| `/impeccable adapt` | Improve responsive adaptation |
| `/impeccable harden` | Improve edge cases and robustness |
| `/impeccable optimize` | Improve performance |
| `/impeccable document` | Document the design system/context |

Run only the commands relevant to the current scope. Do not mechanically run every command on every page.

### 4.3 Emil Kowalski's design and animation skills

**Purpose:** Improve the agent's judgment around whether an animation is needed, how it should enter/exit, timing, easing, choreography, and motion reviews.

Official repository:

- https://github.com/emilkowalski/skills

Install from the project root:

```bash
npx skills@latest add emilkowalski/skills
```

Choose the current coding agent and a project-local installation target in the installer's prompts. If the agent is not detected, use the standard `.agents/skills/` destination only if the host supports it.

Prioritize these skills when available:

- `animate` — design and implement a specific animation.
- `choreograph` — coordinate several elements in one sequence.
- `review-animations` — critique implemented motion.
- `improve-animations` — audit existing project motion.
- `find-animation-opportunities` — find components that genuinely benefit from motion.
- `remove-animations` — remove unnecessary or distracting motion.
- `animation-performance` — review animation performance, if included in the current repository version.
- `gestures` — implement purposeful drag/gesture interactions, if included.

Use the actual skill names present in the installed release; the repository may evolve. Do not invent a skill file if the current pack does not contain it.

The skills are design/implementation guidance. They do not require you to add a new runtime library for every animation.

### 4.4 21st.dev agent skill and CLI

**Purpose:** Search component examples, explore alternatives, generate/iterate on UI, add components, and optionally publish project components/themes.

Official references:

- https://docs.21st.dev/mcp
- https://github.com/21st-dev/skill

Install the skill:

```bash
npx skills add 21st-dev/skill
```

Use the project-local option and select the current coding agent.

Install the CLI using the official documented method:

```bash
npm install -g @21st-dev/cli
```

Then authenticate only when needed:

```bash
21st login
```

The login flow opens a browser and saves an authentication token locally. Do not copy the token into the repository. If user interaction is required, leave the browser authentication step for the user and continue with non-authenticated tasks.

Useful CLI operations documented by 21st.dev include:

```bash
21st search "pricing table"
21st add <component-owner/component-name>
```

Use the current installed CLI's `--help` output for exact subcommands and options before running unfamiliar commands. The official docs also show `npx @21st-dev/cli install-skill` as an installation route; use it only if the installed CLI version's help/documentation confirms it is the preferred route for the active host.

Use the 21st MCP connection only if:

- The coding agent supports MCP.
- The current official 21st.dev MCP documentation provides a configuration compatible with the detected host.
- The project or user wants that hosted connection.

Do not invent an MCP URL or configuration. If direct MCP configuration is not supported, the 21st CLI + agent skill is a valid workflow and should be used instead.

### 4.5 Motion AI Kit — skill + documentation MCP

**Purpose:** Give the agent current Motion documentation and examples, plus the Motion skill and its documentation MCP integration.

Official references:

- https://motion.dev/docs/ai-kit
- https://motion.dev/docs/ai-kit-install

Run from the project root:

```bash
npx motion-ai
```

In the installer:

- Choose project-level installation.
- Select the detected agent, or its supported custom-folder option.
- Install the free Motion skill and documentation MCP.
- Do not enable Motion+ or any paid feature.

The installer may require manual MCP activation in the agent's MCP settings. Verify the host-specific configuration after installation. Do not copy an MCP configuration from Cursor into another agent unless that agent uses the same documented format.

The installer is for the agent's skills/tools; it is separate from adding the runtime package to the website.

### 4.6 Optional official GSAP skills

Install only if the current application has or is expected to need advanced timeline/scroll animations.

Official repository:

- https://github.com/greensock/gsap-skills

Install the skills:

```bash
npx skills add https://github.com/greensock/gsap-skills
```

Choose a project-local destination and the actual agent. This skill pack teaches GSAP usage; it does not necessarily add the runtime package to the app.

Only add the runtime when a concrete feature requires it:

```bash
npm install gsap
```

Use the detected package manager instead of npm when appropriate.

### 4.7 Optional Taste Skill

Use only for a public-facing marketing website or landing page where visual direction and storytelling are part of the goal.

Official repository:

- https://github.com/Leonxlnx/taste-skill

If applicable:

```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill design-taste-frontend
```

Inspect the repository's current installation instructions before running the command. Do not install it for an internal admin dashboard merely because it is available.

---

## 5. Phase C — configure MCP and component registries safely

### 5.1 MCP discovery and configuration

First inspect the current agent's official MCP documentation and the repository's current MCP configuration. Common config locations vary by host and version; do not assume one path or JSON schema.

For each MCP server:

1. Identify the official server name and configuration source.
2. Verify whether the integration is local/stdio or hosted/remote.
3. Use the official installer/configuration for the detected host where possible.
4. If configuration must be edited manually, back up the existing config and merge only the new server entry.
5. Preserve all existing servers and environment variables.
6. Never insert secrets directly into tracked configuration.
7. Restart/reload the agent if needed.
8. Ask the agent to list or call the server's tools to verify that it is actually connected.

**Do not create duplicate entries.** If the MCP server is already configured and healthy, keep it.

### 5.2 shadcn MCP

Official documentation:

- https://ui.shadcn.com/docs/mcp

Only use this integration if the application is compatible with the shadcn component registry ecosystem (typically a React application with suitable styling/build configuration) and there is a real use case for searching/installing components.

Before initializing anything, inspect `components.json`.

- If `components.json` already exists, preserve it and inspect aliases, style, base color, CSS variables and registry entries.
- If the project already uses shadcn, reuse the existing configuration.
- If the project does not use shadcn, do not initialize it just to make the MCP available. First determine whether introducing shadcn is architecturally sensible and whether the user wants that component-system change.
- If there is no `components.json` and adopting shadcn is appropriate, use the official initialization guide and review every file it adds.

The official CLI provides an MCP initialization command. Check the current help output before selecting a client identifier:

```bash
npx shadcn@latest mcp init --help
```

Then use the exact supported client name shown by the installed CLI, for example (only if listed):

```bash
npx shadcn@latest mcp init --client <supported-client>
```

Do not assume that every agent is supported by every version of the CLI. If no native client option exists, configure using the official shadcn MCP documentation for the host or skip this server.

### 5.3 Aceternity UI registry — optional

Official installation guide:

- https://ui.aceternity.com/installation

Use only if all relevant compatibility requirements are met. The current installation guide specifies React 19 and Tailwind CSS v4 for its components, with TypeScript recommended. Check the current official guide again before installing because component requirements can change.

If compatible and the project already has `components.json`, merge this registry into the existing `registries` object without deleting other entries:

```json
{
  "registries": {
    "@aceternity": "https://ui.aceternity.com/registry/{name}.json"
  }
}
```

The snippet above is an example of the registry entry, **not** permission to replace the entire existing `components.json` file. Preserve every existing property and registry.

If the project has a supported shadcn MCP connection, use it to search the Aceternity registry. Otherwise, use the official shadcn CLI after confirming the current instructions:

```bash
npx shadcn@latest search @aceternity -q "card"
```

Install a selected component only after reviewing the source and dependencies:

```bash
npx shadcn@latest add @aceternity/<component-name>
```

Do not install an entire template or replace a page just to obtain one effect. Prefer individual components that fit the established design system.

**Paid content:** Do not use Aceternity Pro blocks or assets unless the user already has an applicable license and explicitly authorizes their use. Free components only by default.

### 5.4 Figma MCP — only when a Figma design is supplied

If the user has provided a Figma design URL/file or explicitly requests Figma-to-code work:

- Read the current official Figma MCP documentation.
- Configure the official Figma MCP for the active agent.
- Use the user's authorized Figma access.
- Do not ask the agent to guess or recreate hidden design data.
- Do not copy proprietary assets outside the user's authorized workspace.

If no Figma source is involved, skip this integration.

---

## 6. Phase D — add runtime dependencies only after evaluating the existing app

### 6.1 Motion runtime

Use Motion when the project needs React/JavaScript UI animation and does not already have an equivalent, well-integrated library.

For React applications, the package is:

```bash
npm install motion
```

Use the actual package manager. The React entry point is commonly:

```tsx
import { motion } from "motion/react";
```

Example interaction:

```tsx
import { motion } from "motion/react";

export function ExampleCard() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
    >
      Card content
    </motion.article>
  );
}
```

This example is illustrative only. Adapt it to the project's conventions, component APIs, design tokens and accessibility requirements. Do not add a generic animated card just to test Motion.

For non-React projects, consult the current Motion JavaScript documentation and use its vanilla API only if it fits the framework. Do not import `motion/react` into a non-React application.

### 6.2 GSAP runtime

Add GSAP only for a real need such as:

- Multi-step timeline choreography.
- Pinned scroll sections or scroll storytelling.
- Advanced SVG morphing or path animation.
- A sequence that would be awkward or brittle in the current animation system.

If required:

```bash
npm install gsap
```

For React, follow the current official GSAP React integration and cleanup guidance. Ensure timelines and ScrollTriggers are cleaned up when components unmount or routes change.

### 6.3 Avoid redundant runtime dependencies

Before adding a package, answer:

- Does the project already have an animation library that can do this?
- Can CSS transitions/keyframes handle the interaction more simply?
- Does the proposed package work with the installed framework and rendering model?
- What is the bundle/performance cost?
- Is the dependency maintained and documented?
- Does it create SSR/hydration or client-only issues?

Do not install both Motion and GSAP by default. Do not add Rive or Spline runtime packages unless an actual asset/scene is going to use them.

---

## 7. Phase E — integrate the toolkit into the project's instructions

Create or safely update the main agent instruction file that the detected host actually reads. Prefer the existing file if one is already present. Do not create multiple competing instruction files unless the host needs more than one.

Common examples include `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/`, or `.github/copilot-instructions.md`; the real path must be verified for the detected agent.

Add a concise section called **Frontend Design & Motion Workflow** with the following operational policy:

### Frontend Design & Motion Workflow

When implementing or improving any frontend page/component:

1. Inspect the existing code, product requirements, current design tokens, reusable components and responsive behavior before changing anything.
2. Use UI UX Pro Max to guide the visual direction and design-system decisions when the task involves a meaningful UI design change.
3. Use Impeccable to initialize/understand project design context, critique existing UI and audit/polish meaningful changes.
4. Search 21st.dev and the existing component registry for appropriate components before writing complex UI from scratch. Compare options and use the smallest suitable implementation.
5. Reuse the project's current component primitives, styling conventions, icon package and tokens. Do not introduce a second design system.
6. Use Emil Kowalski's animation skills when considering, implementing, choreographing or reviewing animations.
7. Use Motion for ordinary React UI motion when installed and appropriate. Use GSAP only for advanced timeline/scroll requirements. Prefer CSS for simple state transitions.
8. Use Aceternity components only when framework/version compatible and when their visual effect suits the product. Do not use flashy effects in data-dense or high-trust workflows without a reason.
9. Verify the actual rendered page in a browser at desktop and mobile sizes whenever browser tooling is available.
10. Check accessibility, keyboard interaction, contrast, focus states, reduced motion, loading/empty/error states and content overflow.
11. Run the relevant lint, typecheck, tests and build after implementation.
12. Update the design and progress documentation when a durable project decision changes.

### Non-negotiable UI rules

- A coherent, repeatable design system is more important than novelty on every page.
- Reuse existing tokens and shared components instead of introducing one-off visual values.
- Do not use arbitrary gradients, shadows, rounded cards, glass effects, animated blobs or decorative icons everywhere.
- Use motion to communicate state, hierarchy, causality or feedback — not merely to make the interface move.
- Keep animations short and purposeful for normal interactions; longer sequences need a clear storytelling reason.
- Avoid animating large layout properties continuously. Prefer transform and opacity where suitable.
- Respect `prefers-reduced-motion` and any existing app-level motion settings.
- Every interaction must still work without hover and without animation.
- Keep semantic HTML, accessible labels, keyboard navigation, visible focus and correct heading hierarchy.
- Do not sacrifice readability, performance, responsiveness or usability for visual effects.
- Preserve brand identity and product-specific tone. Do not blindly copy reference websites.

---

## 8. Phase F — establish a persistent project design system

Create or update the following documentation under an appropriate project documentation folder. Prefer a clean location such as `docs/frontend/` unless the project already has a documentation convention.

Recommended structure:

```text
docs/
└── frontend/
    ├── DESIGN_SYSTEM.md
    ├── DESIGN_REFERENCES.md
    ├── COMPONENT_INVENTORY.md
    ├── MOTION_GUIDELINES.md
    ├── DESIGN_DECISIONS.md
    ├── FRONTEND_TOOLKIT_SETUP.md
    └── PROGRESS.md
```

If UI UX Pro Max or Impeccable creates equivalent files in its own documented location, reuse those files rather than duplicating them. The structure above is a target, not a requirement to create duplicate documentation.

### 8.1 Master design system

`DESIGN_SYSTEM.md` (or the tool-generated master file) should record:

- Product name and purpose.
- Target users and key workflows.
- Brand personality and desired level of visual expressiveness.
- Current theme(s): light, dark, system, or product-specific.
- Color tokens with semantic roles (background, foreground, surface, border, primary, secondary, accent, success, warning, destructive, muted, focus).
- Typography family, scale, weights, line heights and text hierarchy.
- Spacing scale.
- Layout widths, grid behavior and breakpoints.
- Border radii, borders, shadows and elevation rules.
- Icon library and icon sizing rules.
- Component conventions and variants.
- Responsive behavior.
- Accessibility constraints.
- Motion principles and reduced-motion behavior.
- RTL/LTR behavior if relevant.
- Framework and implementation constraints.

Use the existing product identity as the starting point. Do not invent a new brand without a clear product reason.

### 8.2 Design tokens

Where the project already has CSS variables, Tailwind tokens, theme objects or a design-token package, extend that system instead of creating parallel tokens.

If the project has no token system, introduce a small, semantic token layer compatible with its current styling architecture. Avoid unnecessary color literals in components.

Do not change all colors globally without mapping the current brand and checking contrast.

### 8.3 Page-specific overrides

For screens with genuinely different needs, document page-specific rules separately while preserving the master design system. Examples:

- Marketing page: more expressive layout and larger visual moments.
- Dashboard: dense information hierarchy, restrained motion, predictable controls.
- Form workflow: clear progress, validation and focus management.
- Authentication: simple, focused and accessible.

A page override must not become a separate, conflicting design system.

### 8.4 Component inventory

Record:

- Existing shared components.
- Existing page-local components worth promoting.
- Existing third-party primitives.
- Which new components came from a registry.
- Their variants, dependencies and ownership.
- Components intentionally not reused and why.

Avoid duplicating a component that already exists under another name.

### 8.5 Motion guidelines

Record:

- Approved animation engine(s).
- Default transition/easing conventions.
- Allowed interaction patterns.
- Page transition policy.
- Loading/skeleton policy.
- Scroll animation policy.
- Reduced-motion fallback.
- Cleanup rules for subscriptions, timelines and event listeners.
- Performance constraints.

---

## 9. Phase G — analyze the existing UI before redesigning

Do not begin with a wholesale redesign.

### 9.1 Build a current-state map

Identify the main screens/routes and group them by user journey:

- Primary entry point.
- Core task workflow.
- Secondary workflow.
- Settings/profile/admin screens.
- Error, empty, loading and success states.

For each screen, note:

- User goal.
- Current components.
- Existing visual issues.
- Functional/accessibility issues.
- Responsive issues.
- Reuse opportunities.
- Risk of changing it.

### 9.2 Choose the first enhancement target

Select one high-value, representative screen based on user impact and reuse potential. Prefer a screen that demonstrates the application's shared header/navigation, typography, buttons, forms/cards/tables and responsive behavior.

Do not update all routes in one unreviewed batch.

### 9.3 Use reference websites responsibly

If the user provides URLs or references:

1. Inspect the actual pages and relevant responsive states using available browser tools.
2. Identify layout, hierarchy, typography, spacing, navigation, cards, interaction patterns and motion behavior.
3. Record what is useful in `DESIGN_REFERENCES.md`.
4. Separate inspiration from the current project's identity and requirements.
5. Do not copy another site's brand, proprietary images, private source code or entire page verbatim.
6. Translate useful patterns into the current design system and reusable components.

If browser access is not available, state which references could not be inspected and do not pretend to have inspected them.

### 9.4 Create an enhancement plan before large changes

Write a short prioritized plan:

- P0: correctness/accessibility/usability defects.
- P1: shared design-system and high-impact visual improvements.
- P2: component-level refinement and purposeful motion.
- P3: optional decoration or advanced effects.

Prefer changes that improve multiple screens through shared components and tokens.

---

## 10. Phase H — component discovery and implementation workflow

For each new or replacement component:

1. Search the current project for an existing equivalent.
2. Inspect the project's current component library and primitives.
3. Search 21st.dev and compatible registries for suitable alternatives.
4. Compare at least two reasonable options when the component is visually important or structurally complex.
5. Evaluate:
   - Framework and version compatibility.
   - Styling system compatibility.
   - Accessibility and keyboard behavior.
   - Responsiveness.
   - Dependencies and bundle size.
   - Maintenance and source readability.
   - License and whether it is free or paid.
   - Ability to match current design tokens.
6. Prefer the smallest, clearest implementation that meets the requirement.
7. Install only the selected component, not an entire template if one section is enough.
8. Refactor imported code to match local naming, file structure, tokens, lint and TypeScript rules.
9. Remove demo content, unused dependencies, unused imports and hard-coded placeholders.
10. Test real interactions and edge states.

Never assume that a component from a registry is production-ready for this exact application. Treat it as third-party source that requires review.

---

## 11. Phase I — animation design and implementation workflow

Use this sequence for each animation request or opportunity.

### 11.1 Decide whether to animate

Ask internally:

- Does motion help users understand a state change, relationship, hierarchy or result?
- Does it confirm an action or provide useful feedback?
- Does it make spatial continuity clearer?
- Is the component interactive enough to justify motion?
- Would static UI be clearer and faster?

If the animation adds no meaningful value, do not add it.

### 11.2 Define the motion before coding

Specify:

- Trigger (mount, hover, focus, click, state change, route change, scroll, drag).
- Purpose.
- Element(s) that move.
- Start and end state.
- Duration and easing.
- Whether elements run sequentially or in parallel.
- Interruption/reversal behavior.
- Exit behavior.
- Reduced-motion fallback.

Use Emil's `animate` skill for an individual motion design, `choreograph` for a multi-element sequence, and `review-animations`/`improve-animations` for review.

### 11.3 Choose implementation technology

- Simple hover/focus/pressed styles: CSS.
- Small enter/exit or layout transitions in React: Motion when available and appropriate.
- Complex timeline or scroll sequence: GSAP when justified.
- Interactive vector illustration: Rive.
- Interactive 3D scene: Spline.

Do not use GSAP to animate every button. Do not use Motion to build a complex scroll story that is simpler and more maintainable as a GSAP timeline.

### 11.4 Animation acceptance rules

- Must not block interaction while running.
- Must not hide essential content for an unnecessarily long time.
- Must not cause layout jumps or page overflow.
- Must not cause horizontal scrolling at mobile sizes.
- Must respect reduced motion.
- Must work with keyboard interaction.
- Must clean up event listeners/timelines on unmount or route changes.
- Must not create a high CPU/GPU load or continuous unnecessary animation.
- Must be checked in the browser, not only inferred from source code.

---

## 12. Phase J — improve the current project incrementally

Perform work in small, reviewable batches.

### Batch 1 — shared foundation

- Update or create the master design system.
- Align the global typography and semantic colors with existing branding.
- Identify shared layout/container/navigation primitives.
- Correct global spacing and responsive constraints only where justified.
- Do not change unrelated application logic.

### Batch 2 — first representative screen

- Apply the design system to the selected screen.
- Improve hierarchy, layout, spacing and typography.
- Improve interaction and focus states.
- Reuse or add only components that are actually needed.
- Add motion only when it serves an interaction or transition.

### Batch 3 — shared components

- Improve the shared components exposed by the first screen.
- Ensure all usages remain compatible.
- Update their documented variants and component inventory.
- Check dependent screens for regression.

### Batch 4 — remaining important screens

- Apply the same system to the next highest-priority screens.
- Respect page-specific information density and workflows.
- Avoid forcing marketing-site patterns into operational/admin screens.

### Batch 5 — final quality pass

Use relevant Impeccable commands such as:

```text
/impeccable critique
/impeccable audit
/impeccable polish
```

Use the actual host command syntax. Also run the relevant Emil animation review skills if motion changed.

Do not accept automated tool output without checking it against the application's actual requirements.

---

## 13. Phase K — responsive, accessibility and performance verification

### 13.1 Responsive checks

At minimum, inspect:

- Small mobile: approximately 360–390 CSS px wide.
- Larger mobile: approximately 430 CSS px wide.
- Tablet: approximately 768 CSS px wide.
- Desktop: approximately 1280–1440 CSS px wide.

Check:

- No horizontal overflow.
- Navigation and menus remain usable.
- Text does not clip or become too small.
- Cards/grids adapt appropriately.
- Tables have a deliberate narrow-screen strategy.
- Dialogs/popovers fit the viewport.
- Touch targets are usable.
- Sticky/fixed elements do not cover content.

Use actual browser automation or preview tools if present. Do not add a new browser automation framework automatically if the project already has one.

### 13.2 Accessibility checks

Verify:

- Semantic landmarks and heading hierarchy.
- Labels and accessible names for controls.
- Keyboard navigation and visible focus.
- Dialog focus management and Escape behavior.
- Color contrast.
- Status/error messages exposed appropriately.
- Forms have clear validation and error placement.
- Icon-only buttons have accessible labels.
- Motion respects reduced-motion preferences.
- No essential action is hover-only.

### 13.3 Performance checks

Review:

- Added bundle weight and duplicate libraries.
- Large images and unnecessary assets.
- Expensive blur/filter effects.
- Long-running animations.
- Layout shifts.
- Excessive event listeners/observers.
- SSR/hydration and client-only boundaries.
- Console errors and network errors.

Prefer transform/opacity for frequent animations when appropriate. Do not animate layout-heavy properties continuously.

---

## 14. Phase L — testing and regression checks

After each meaningful batch, run the relevant checks using the package manager and scripts discovered in Phase A.

Examples only — use actual project scripts:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

For pnpm/yarn/bun, use their equivalent commands. Do not assume every script exists.

Also verify:

- Main routes load.
- Authentication and permissions still behave as before.
- Forms submit and validate.
- Menus, dropdowns, dialogs and tabs work.
- Data tables, filters and pagination work.
- Mobile navigation works.
- No new browser console errors.
- No hydration warnings.
- No broken imports/assets.
- No regression in critical user journeys.

If an existing test fails before changes, report the baseline failure separately. Fix new regressions caused by this task.

---

## 15. Phase M — documentation, persistence and future sessions

Create/update a durable project status document, preferably:

`docs/frontend/PROGRESS.md`

It must contain:

```md
# Frontend Toolkit Progress

## Current project context
- Framework/version:
- Package manager:
- Styling system:
- Component system:
- Active coding agent:
- Main routes/screens:

## Installed agent skills
- Name:
- Version/source:
- Project path:
- Purpose:
- Verification:

## MCP integrations
- Server:
- Host/config location:
- Authentication needed:
- Connection verified:

## Runtime dependencies
- Package:
- Version:
- Reason:
- Where used:

## Design system
- Master design file:
- Token file:
- Component inventory:
- Motion guidelines:

## Completed improvements
- Date:
- Screen/component:
- Changes:
- Tests:

## Known issues / pending tasks
- Item:
- Priority:
- Blocker:

## Next recommended task
- ...
```

Before ending each future frontend session:

1. Update `PROGRESS.md` with durable decisions and exact file paths.
2. Update design documents if tokens, typography, components or motion rules changed.
3. Record unresolved issues and the next logical task.
4. Do not dump the entire conversation into project files. Save only actionable project context.
5. Do not claim work was completed if it was only planned.

---

## 16. Authentication, privacy and licensing rules

- **21st.dev:** Browser login may be required. Let the user complete any interactive authentication. Do not store the token in the repository.
- **Motion:** The basic Motion AI Kit and documentation MCP are free according to the official installation guide. Motion+ features are paid; do not enable or use them without explicit authorization.
- **Aceternity:** Use free registry components only unless the user already has a license and explicitly approves paid content.
- **GSAP:** Verify current official license and package information before adding it. Do not make assumptions from an old blog post.
- **Figma:** Only access files and workspaces authorized by the user.
- **Rive/Spline:** Do not create accounts, purchase plans or generate paid assets without permission.
- Do not send private production data to external component generators or hosted tools. Use generic prompts and synthetic examples when possible.
- Review licenses and attributions for any third-party source code or assets imported into the project.

---

## 17. Troubleshooting

### Skill does not appear in the agent

1. Check the exact skill folder and `SKILL.md` file.
2. Confirm the folder is in a location the active agent actually scans.
3. Read the agent's current skill-discovery documentation.
4. Restart/reload the coding agent.
5. Check whether the agent requires an explicit skill invocation or only auto-discovers it.
6. Do not install the same skill into several directories without understanding the host's discovery rules; duplicate skills can appear.

### MCP server is installed but not available

1. Inspect the current agent's MCP settings.
2. Confirm the server entry was added to the correct host configuration.
3. Check the host's trust/approval prompts.
4. Verify whether the server is hosted or local/stdio.
5. Restart the agent if required.
6. Ask the agent to list available MCP tools.
7. Check logs without exposing credentials.
8. Do not copy a configuration from a different agent or an old tutorial.

### shadcn/Aceternity component installation fails

- Verify the project is a compatible React application.
- Verify the Tailwind version required by the exact component.
- Verify `components.json` aliases and CSS path.
- Check peer dependencies before installing.
- Do not upgrade React/Tailwind solely to install one component.
- If incompatible, use the project's existing component system or implement a compatible native component.

### Motion import or SSR errors

- Check the installed Motion version and official docs.
- In React/Next.js, ensure interactive animation code is in the correct client boundary.
- Avoid adding client components higher in the tree than necessary.
- Avoid `motion/react` imports in non-React frameworks.
- Check hydration and reduced-motion behavior.

### Agent installer does not recognize the host

- Do not lie to the installer by selecting another agent's configuration.
- Use a supported custom folder or universal Agent Skills format if the host supports it.
- Configure MCP only using that host's documented schema.
- Otherwise record the limitation and make the agent read the workflow from the main project instruction file.

### Package manager or environment mismatch

- Follow the existing lockfile and package manager.
- Do not create a second lockfile.
- Do not run global install commands with elevated administrator privileges unless the user explicitly approves and it is genuinely necessary.
- If a required CLI is unavailable, use an officially documented local/npx route or report the blocker.

---

## 18. Final execution checklist

### Discovery and safety

- [ ] Repository root and Git status inspected.
- [ ] Existing user changes preserved.
- [ ] Framework, versions and package manager identified.
- [ ] Actual coding agent identified.
- [ ] Existing design/component/animation systems inspected.
- [ ] Baseline lint/typecheck/test/build recorded where available.

### Skills

- [ ] UI UX Pro Max installed or documented as unsupported.
- [ ] Impeccable installed and initialized or documented as unsupported.
- [ ] Emil Kowalski skills installed or documented as unsupported.
- [ ] 21st.dev skill installed or documented as unsupported.
- [ ] Motion AI Kit installed or documented as unsupported.
- [ ] Optional GSAP/Taste skills installed only if justified.

### MCP and registries

- [ ] Existing MCP configuration backed up before editing.
- [ ] shadcn MCP configured only if compatible and useful.
- [ ] Motion MCP connection verified where supported.
- [ ] 21st MCP configured only from official host-compatible instructions, or CLI workflow used instead.
- [ ] Aceternity registry added only if compatible and useful.
- [ ] No duplicate or destructive configuration changes.

### Runtime and application

- [ ] Existing runtime dependencies reused where possible.
- [ ] Motion/GSAP/Rive/Spline runtime added only for real feature requirements.
- [ ] Master design system and motion guidelines documented.
- [ ] First high-value screen enhanced incrementally.
- [ ] Component additions reviewed and adapted.
- [ ] Responsive and accessibility checks performed.
- [ ] Animation behavior and reduced-motion behavior verified.
- [ ] Regression tests and build rerun.

### Handoff

- [ ] `PROGRESS.md` updated.
- [ ] Main agent instructions updated without overwriting existing guidance.
- [ ] Exact installation and verification results reported.
- [ ] Remaining manual authentication steps listed.
- [ ] No unrequested commit created.

---

## 19. Official references

Use official documentation as the source of truth. Re-check these pages at execution time because commands, supported agents and requirements can change.

### Design skills

- UI UX Pro Max repository: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- Impeccable getting started: https://impeccable.style/tutorials/getting-started/
- Impeccable commands: https://impeccable.style/commands/
- Emil Kowalski skills: https://github.com/emilkowalski/skills
- Emil skills catalog: https://aiforui.dev/skills
- Taste Skill (optional): https://github.com/Leonxlnx/taste-skill

### Components and MCP

- 21st.dev agent docs: https://docs.21st.dev/mcp
- 21st.dev skills: https://github.com/21st-dev/skill
- shadcn MCP: https://ui.shadcn.com/docs/mcp
- shadcn registries: https://ui.shadcn.com/docs/registry
- Aceternity installation: https://ui.aceternity.com/installation

### Animation

- Motion AI Kit: https://motion.dev/docs/ai-kit
- Motion AI Kit installation: https://motion.dev/docs/ai-kit-install
- Motion React docs: https://motion.dev/docs/react
- GSAP official skills: https://github.com/greensock/gsap-skills
- GSAP docs: https://gsap.com/docs/v3/
- Rive developer docs: https://rive.app/docs
- Spline developer docs: https://docs.spline.design/

---

# Agent — start executing now

Use this document as the task specification. Start with **Phase A: project and environment discovery**. Do not jump straight to installation or redesign.

After discovery, execute the compatible core setup, verify every skill/MCP integration, document the design system, and enhance the current application incrementally following the phases above.

If a capability is incompatible with the current stack or agent, skip it safely, explain why in `docs/frontend/PROGRESS.md`, and continue with the compatible alternatives. The final result must be a working, better-designed existing application—not merely a list of installed packages.
