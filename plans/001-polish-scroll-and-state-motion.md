# 001 — Polish scroll and state motion

- **Status**: TODO
- **Commit**: 6fbedc6
- **Severity**: MEDIUM
- **Category**: Purpose, easing, interruptibility, performance, accessibility, cohesion
- **Estimated scope**: 4 source files plus targeted tests

## Problem

The live project has a strong Gold Hour visual direction, but several motion surfaces can be more deliberate and more mobile-safe:

1. `src/components/SiteHeader.tsx:16-31` already computes a scroll-progress CSS variable and header shadow state. The progress bar is currently a straightforward width update, while the header shadow state is driven through React state on every rAF update. The implementation should preserve native responsiveness and avoid unnecessary React churn.
2. `src/components/MenuClient.tsx:68-82` uses a passive scroll listener to update `activeCategory` for every intersected section. Category selection should remain interruptible and the active rail item should stay visible as the spy updates.
3. `src/components/ReserveClient.tsx:98-113` scrolls directly to the result panel after submission and immediately replaces the form. The state change is not spatially connected enough to feel deliberate.
4. `src/components/HomeClient.tsx:41-105`, `src/components/MenuClient.tsx:109-154`, and `src/components/ReserveClient.tsx:57-82` scrub long-form scroll-linked rotation. Repeated plate rotation is decorative, but it must remain restrained, desktop-safe, and reduced-motion safe.
5. `src/app/globals.css:148-178` already gives buttons and controls press/focus treatments. Hover and press feedback should remain touch-safe and consistent; no touch-only hover should move cards or create fake sticky states.

## Target

- Reuse the existing `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` convention. UI movement stays under 300 ms.
- Header scroll progress remains transform/width-independent: update the existing CSS custom property through the existing rAF pattern. Use `header.classList.toggle("is-scrolled", window.scrollY > 12)` instead of React state updates on scroll.
- Menu scroll state remains passive and rAF-throttled. Keep the existing scroll spy and category layout spring. Add no keyframe or fixed-duration animation to scroll spy updates.
- Reservation submission uses a 180 ms exit opacity/position transition for the form or side summary, then a 260 ms result entry. Use opacity and transform only.
- Scroll-linked GSAP remains gated by `prefers-reduced-motion: reduce`, desktop-only for any parallax, and bounded/low-amplitude. Keep plate scrubbed at `scrub: 0.6`; do not add blur, layout animation, or rAF work outside existing GSAP contexts.
- Buttons and cards keep press feedback as `scale(0.98)` or card translate 1 px only on fine-pointer hover. Remove sticky hover effects on touch.

## Repo conventions to follow

- Motion conventions live in `src/app/globals.css` and `src/styles/tokens.css`.
- Existing strong easing: `cubic-bezier(0.23, 1, 0.32, 1)`.
- Existing button press: `src/app/globals.css:148-178`, using `scale(0.98)` and 160 ms.
- Existing `MotionConfig reducedMotion="user"`: `src/app/layout.tsx`.
- Existing cross-page transition: `src/app/template.tsx`, 220 ms with opacity and transform.
- Existing fine-pointer gating: `@media (hover: hover) and (pointer: fine)` in `src/app/globals.css`.
- Existing no-layout-measurement scroll behavior: passive scroll listeners plus rAF in `SiteHeader`.

## Steps

1. Update `src/components/SiteHeader.tsx`.
   - Remove `scrolled` React state and `setScrolled`.
   - In the rAF scroll callback, call `headerRef.current?.classList.toggle("is-scrolled", window.scrollY > 12)`.
   - Keep the existing `--scroll-progress` update and scroll/resize listeners passive.
   - Keep `headerRef` attached to the same `<header>`.

2. Update `src/components/MenuClient.tsx`.
   - Keep the existing passive scroll listener but add a local rAF throttle and a cleanup that cancels it.
   - Avoid `setActiveCategory` when the detected slug is unchanged.
   - After setting a detected category, if the viewport rail is horizontally scrollable, call `scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" })` on the pressed/active button only when the category rail actually needs it.
   - Reuse the existing active-category `layoutId="active-category-pill"` spring (`duration: 0.35`, `bounce: 0.15`) rather than replacing it.
   - Honor reduced motion in all `scrollIntoView` calls: `behavior: "auto"` when `prefers-reduced-motion: reduce`; otherwise `"smooth"`.

3. Update `src/components/ReserveClient.tsx`.
   - Add a concise submitting state to the submit flow if not already present. It must prevent duplicate submissions and expose `aria-busy` on the form.
   - Do not fake network delay. Keep the existing file read/storage behavior as the actual asynchronous work.
   - On successful `saveAndShowResult`, animate only the form/result state:
     - preserve the existing result entry: 350 ms, ease `0.23, 1, 0.32, 1`, opacity plus 12 px translate.
     - add a 180 ms exit to the form before it is removed if the storage save is synchronous. Keep the result state deterministic and avoid a race if submission is cancelled.
   - Keep focus moving to `resultPanelRef`, use `preventScroll: true`, then scroll once with reduced-motion-aware behavior.
   - On `handleNewRequest`, keep the existing reduced-motion-aware focus/scroll behavior.

4. Refine `src/components/HomeClient.tsx`, `src/components/MenuClient.tsx`, and `src/components/ReserveClient.tsx`.
   - Keep GSAP only for scroll-linked transformations and only on fine devices.
   - Preserve the existing reduced-motion early return.
   - Do not change plate angles or scrub beyond the existing values.
   - Do not add entrance stagger to the page on high-frequency menu scrolling.

5. Verify `src/app/globals.css`.
   - Keep `.btn-4you` active at `scale(0.98)`.
   - Keep `.signature-card:hover` translate limited to `-3px` and only in fine-pointer media.
   - Keep reduced-motion overrides from replacing motion entirely; keep opacity/focus feedback while dropping movement.
   - Do not add `transition: all`, layout-property transitions, or new keyframes.

## Boundaries

- No backend, copy, pricing, menu, reservation policy, or content changes.
- No new dependencies or paid services.
- No route or component restructuring outside motion/state polish.
- Do not touch `PROJECT_STATE.md`, `WORK_LOG.md`, or `OWNER_DECISIONS.md`.
- No commits unless the user explicitly requests them.
- If actual code differs from this plan, stop and report the drift instead of improvising.

## Verification

- **Mechanical**: `npm run typecheck`, `npm test`, and `npm run build` must pass.
- **Desktop**:
  - Home, Menu, and Reserve load at 1440 px without horizontal overflow.
  - Header progress reaches 100% at page end and clears at page start.
  - Menu rail follows scroll spy and the active pill remains visible.
  - Plate motion is smooth and capped; no layout shift or console GSAP errors.
- **Mobile**:
  - 390 px and 320 px viewports have no horizontal document overflow.
  - Header/nav remains usable with language and menu controls.
  - Menu category rail can scroll independently.
  - Tap/press feedback never creates sticky hover transforms.
- **Reduced motion**:
  - Set `prefers-reduced-motion: reduce`.
  - Confirm plate/parallax and category/submit position movement are disabled or reduced.
  - Confirm opacity, focus, busy, and success/error feedback remain visible.
- **Feel check**:
  - Slow-scroll the menu and confirm category updates feel connected rather than jumpy.
  - Submit a valid reservation and confirm the form/result transition is brief and clear.
  - Scrub the home plate slowly and confirm it contributes to the page rather than competing with content.
- **Done when**: all six pages/routes remain stable, no regressions in test/build/typecheck, and the selected five improvements are visually verified on desktop and mobile.
