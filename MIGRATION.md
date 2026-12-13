# Migration & Redesign Brief

You are a senior frontend engineer and creative designer. Migrate this existing project to a modern stack and redesign its UI.

## Golden rule
**No functional change.** Every feature, route, form, validation, API call, auth flow and data shape must behave exactly as it does now. Do not change the backend, database or API contracts. If you find a bug, report it; do not fix it silently.

## Target stack
- React + TypeScript (`strict: true`)
- Pick the framework after reading the code, and explain why:
  - **Next.js**: needs SSR/SEO, or already has server logic in JS/TS
  - **Vite + React**: client-only app (dashboard, app behind login)
  - **Astro + React islands**: mostly static content
- Tailwind CSS
- Motion for UI transitions
- GSAP + ScrollTrigger for scroll storytelling

If the current backend is not JS/TS, keep it and replace the frontend only.

## Phase 1: Audit (no code changes)
1. Create `AUDIT.md` listing every page, route, component, feature, API call, state, env variable and third-party integration.
2. Turn it into a parity checklist.
3. Propose the plan and visual direction, then **stop and wait for my approval**.

## Phase 2: Migrate
- Work on a new branch `redesign`. Keep the old version runnable.
- Move logic first, typed, with the same behavior. Add tests for critical flows.
- Keep the same URLs, storage keys and sessions.
- Migrate page by page. The build must pass after each page.

## Phase 3: Redesign
- All UI elements are new: buttons, inputs, cards, nav, modals, loaders, empty and error states.
- Define design tokens first (colors, type, spacing, radius, motion).
- Creative scrolling: hero animation, scroll reveals, one or two pinned sections, light parallax, page transitions.
- Avoid generic template looks.
- Keep the current languages and text direction (including RTL).

## Mobile performance (mandatory)
- Design mobile-first, starting at 360px.
- Animate only `transform` and `opacity`.
- Lazy load GSAP, heavy sections and below-the-fold images; use AVIF/WebP.
- No heavy 3D or video backgrounds on mobile.
- Reduce or disable pinning and parallax on small screens.
- Respect `prefers-reduced-motion`. Never hijack native scrolling.
- Targets: Lighthouse mobile performance 90+, LCP < 2.5s, CLS < 0.1, INP < 200ms.

## Done when
- Every item in the parity checklist is verified.
- TypeScript, lint and build pass with no errors.
- Performance targets are measured and reported, before and after.
