# 08 — UI/UX Inspiration & Reverse-Engineering Workflow

## Mission

Use owner-provided live website URLs as **research references** for the 4YOU experience. The goal is to understand and learn from their user experience, information architecture, visual hierarchy, responsive behavior, interactions, and motion — then synthesize an original 4YOU direction.

The installed toolkit is `ui-clone-skills`:

- Main entry skill: `ui-reverse-engineering`
- Capture skill: `ui-capture`
- Visual comparison skill: `visual-debug`
- Upstream project: https://github.com/voidmatcha/ui-clone-skills

**Important distinction:** the toolkit name contains “clone”, but the 4YOU project is using it primarily for reverse-engineering and inspiration. Do not make a one-to-one copy of a reference brand or website. Do not copy third-party logos, proprietary copy, photography, illustrations, or source code into 4YOU unless the owner has documented permission or a valid license.

## Required skill routing

1. Start with `ui-reverse-engineering` for every new URL or when resuming an existing reference analysis. Read the installed `SKILL.md` and the current task-specific documentation before running it.
2. Use its **decode / analysis** path first when the task is to understand a reference. Do not ask it to generate a direct clone for production by default.
3. Use `ui-capture` when fresh screenshots, full-page/scroll recordings, hover/tap states, or transition evidence are needed.
4. Use `visual-debug` only when there is an actual 4YOU prototype/implementation and matching reference captures to compare.
5. Use the toolkit's documented resume/status mechanism when continuing a previous run. Reuse valid evidence rather than recapturing everything without reason.
6. If a required skill is unavailable, do not pretend it ran. Record the blocker and use a clearly labeled manual fallback such as Playwright screenshots and DOM inspection.

The skill's public documentation describes capture, extraction/decode, recreation, and verification, and records assets such as DOM/section maps, computed styles, responsive evidence, bundles, and transition specifications. Exact commands and gate requirements must be read from the installed version; do not invent flags or rely on remembered CLI syntax.

## Owner URL intake

Every URL supplied by the owner must be recorded in `research/REFERENCE_URLS.md` before analysis.

For each reference, ask what the owner likes only when that is not already obvious from the message. Otherwise inspect broadly and identify useful patterns. Classify the URL under one or more categories:

- Brand / art direction.
- Restaurant or cafe menu.
- Editorial typography and layout.
- Navigation and information architecture.
- Motion / transitions / scroll behavior.
- Mobile experience.
- Reservation / booking UX.
- Admin / dashboard UX.

Assign an ID (`REF-01`, `REF-02`, …) and create `research/references/REF-XX/`.

## Minimum inspection matrix per reference

Capture what is actually accessible and relevant. Recommended baseline viewports:

| Device | Viewport |
|---|---:|
| Desktop | 1440 × 900 |
| Tablet | 768 × 1024 |
| Mobile | 390 × 844 |
| Small mobile | 360 × 800 |

Inspect:

- Initial viewport, full-page/section order, mid-page, and footer.
- Navigation at rest and expanded; menus, drawers, tabs, filters, accordions, modals, and sticky headers.
- Hover and keyboard-focus states on desktop; tap and focus states on mobile.
- Scroll-triggered reveals, parallax, sticky sections, section transitions, image/video behavior, and page transitions where observable.
- Menu categories, item cards, details, price hierarchy, availability states, and any menu-specific interaction.
- Forms and validation states without submitting any real transaction, booking, or payment.
- Responsive reflow, touch-target size, text wrapping, and Arabic/RTL behavior if present.
- Accessibility and reduced-motion behavior when it can be inspected.

Do not attempt to bypass authentication, CAPTCHA, paywalls, bot protection, or other access controls. Do not submit real forms or create real transactions on third-party sites.

## Evidence folder structure

Use this structure for every reference (adapt only when the skill has a required artifact layout):

```text
research/
  REFERENCE_URLS.md
  REFERENCE_SYNTHESIS.md
  references/
    REF-01/
      REFERENCE_REPORT.md
      evidence/
        desktop/
        tablet/
        mobile/
        interactions/
        motion/
      extracted/
        design-tokens-observed.json
        transition-spec.json
        assets-manifest.md
        structure-notes.md
      limitations.md
```

Do not duplicate large videos or raw bundles unnecessarily. Keep the source artifact path and a brief description in the report. If the toolkit has a prescribed output directory or filenames, preserve those and link to them from `REFERENCE_REPORT.md`.

## Required per-reference report

Each `REFERENCE_REPORT.md` must include:

1. **Metadata:** reference ID, URL, date/time, skill version/commit if discoverable, capture status, viewports, and access limitations.
2. **What it does well:** specific UX/UI strengths supported by evidence.
3. **Information architecture:** page/section outline, navigation model, CTA order, key journeys.
4. **Visual language:** measured/observed colors, typefaces, weights, hierarchy, spacing, grid, borders, radii, shadows, surfaces, image treatment, and icon style. Mark estimates as estimates.
5. **Responsive behavior:** observed changes between viewports, not just screenshots.
6. **Interactions:** state/trigger/response table for menus, buttons, filters, tabs, forms, and other controls.
7. **Motion:** trigger, from/to states, duration, delay, easing/spring, distance/scale/opacity, scroll coupling, and evidence path. Mark unmeasurable fields as unknown instead of guessing.
8. **Performance clues:** heavy video, oversized images, external scripts, layout shifts, blocking splash screens, or other observed costs.
9. **Accessibility observations:** contrast, focus, keyboard use, reduced motion, semantics, and touch-target issues where observable.
10. **Transferable patterns:** abstract design/UX patterns worth learning from.
11. **Do not transfer:** confusing, inaccessible, too heavy, brand-specific, or legally unsuitable elements.
12. **Confidence:** high / medium / low with reason.
13. **Open questions:** what could not be observed or verified.

Separate facts from interpretation. Use labels such as `Observed`, `Measured`, `Estimated`, `Inferred`, and `Unknown`.

## Cross-reference synthesis

After analyzing all supplied URLs, update `research/REFERENCE_SYNTHESIS.md` with:

- A comparison matrix: which reference informs which part of the experience.
- Shared patterns versus distinctive patterns.
- UX strengths and weaknesses from each source.
- Three or more **original** 4YOU creative directions, each with a rationale and risks.
- A recommended direction and an alternative.
- How the official 4YOU logo and the number `4` can become a distinctive visual motif without harming clarity or readability.
- A proposed page map and guest journeys.
- A proposed motion language and performance budget.
- A list of ideas that need owner approval.

Never mash every reference together. Select patterns by purpose and explain why each belongs in the final direction.

## 4YOU-specific application

Prioritize:

- A memorable, premium, contemporary experience that feels related to the gold-on-black 4YOU identity without turning every surface into black-and-gold decoration.
- Creative typography and visual composition, but readable menu names/prices and immediate access to menu categories.
- A mobile-first menu that remains useful under slow mobile networks.
- Reservation as a clear secondary journey; never let a dramatic hero animation hide the menu or booking action.
- Arabic RTL and English LTR as first-class layouts, not translated text pasted into the same geometry.
- Low-cost motion: CSS transforms/opacity where possible, limited animation count, no heavy video/canvas/WebGL by default.

## Approval gate

Do not start the production website from reference analysis alone. First show the owner:

- Reference reports and evidence summaries.
- At least three original design directions.
- A recommendation, with trade-offs.
- Proposed information architecture and page map.
- Proposed design tokens and motion principles.
- A low-risk clickable/local visual prototype plan.

Wait for explicit owner approval before production implementation.
