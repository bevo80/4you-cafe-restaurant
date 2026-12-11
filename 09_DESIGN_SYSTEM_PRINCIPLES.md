# 09 — 4YOU Design System Principles

## Purpose

Create a coherent, maintainable design system for 4YOU Cafe & Restaurant. The website should feel premium, modern, creative, and distinctive while remaining fast, readable, accessible, and easy to update.

These principles govern the public website and the admin dashboard. The admin interface may be calmer and more utilitarian than the guest-facing brand, but both must share the same underlying tokens and component logic.

## 1. Brand principles

- **Brand anchor:** use the owner-supplied 4YOU logo as the authoritative identity asset. Preserve its proportions and do not redraw, stretch, recolor, or crop it without approval.
- **Creative use of “4”:** explore the numeral as a graphic motif, navigation cue, frame, section marker, or composition device. It must never reduce legibility or be confused with menu prices/content.
- **Premium, not ornamental overload:** use contrast, composition, typography, materials, and whitespace to create luxury. Gold flourishes, glows, bevels, and decorative motifs should be used sparingly.
- **Modern, not generic:** avoid default template-like hero layouts, generic gradient blobs, excessive glassmorphism, and stock “luxury restaurant” clichés.
- **Content first:** guests arrive to browse food/drinks and possibly reserve a table. The menu and booking actions must be easy to discover.

## 2. Design tokens are the source of truth

Before polishing individual pages, define and document semantic tokens for:

- Color roles: background, surface, elevated surface, primary text, secondary text, subtle text, border, accent, accent contrast, success, warning, danger, focus, disabled.
- Typography: display, heading, body, label, number/price, Arabic and Latin font stacks, weights, line heights, letter spacing, and responsive sizes.
- Spacing: a consistent base scale; avoid unrelated one-off spacing values.
- Layout: content max-widths, page gutters, grid columns, section spacing, and mobile safe areas.
- Shape: radius scale, border widths, dividers, and shadow/elevation levels.
- Motion: duration scale, easing curves, stagger rules, and reduced-motion behavior.
- Breakpoints: a small documented set based on content needs, not device-brand names.
- Layering: documented z-index levels for navigation, overlays, dialogs, and sticky elements.

Store the approved token source in code (for example CSS custom properties or the framework's theme configuration) and document it in `docs/design-system/`. Do not scatter hard-coded hex codes, arbitrary spacing, or untracked animation durations throughout components.

Every token must have a semantic name. Prefer `--color-surface` over `--gold-2` for a component's background. Brand-palette primitives can exist underneath semantic tokens.

Do not invent final brand colors or font choices solely from a compressed screenshot. Sample the original logo and analyze references, then propose tokens for owner approval.

## 3. Typography and bilingual quality

- Arabic and English are both first-class.
- Use explicit `dir="rtl"` for Arabic content and `dir="ltr"` for English content at the appropriate layout boundary.
- Avoid manually reversing punctuation, icons, or layout with hacks. Use logical CSS properties (`margin-inline`, `padding-inline`, `inset-inline`, `text-align: start`, etc.).
- Choose Arabic and Latin fonts that work together in x-height, weight, mood, and readability. Verify license and loading method before use.
- Use a clear hierarchy: display headline, page title, section heading, item name, description, price, label, helper/error text.
- Prices, phone numbers, dates, and Latin brand text should use deliberate bidi handling so they do not reorder awkwardly inside Arabic sentences.
- Do not use display fonts for long menu descriptions or form fields.

## 4. Layout, hierarchy, and consistency

- Each screen should have one primary purpose and one visually dominant next action.
- Use spacing and grouping to show relationships; do not rely on borders around every element.
- Align components to a consistent grid and shared page gutters.
- Reuse the same component patterns for repeated items, categories, buttons, inputs, alerts, and dialogs.
- Prefer composition and hierarchy over decorative clutter.
- Keep the guest menu's category navigation and prices easy to scan with one hand on a phone.
- Use consistent conventions for navigation, back behavior, language switching, loading, empty states, and errors.
- Avoid unnecessary modal dialogs; do not trap guests in a sequence just to browse a menu.

## 5. Components and states

Every reusable interactive component must define and test its states where relevant:

- Default/rest.
- Hover (pointer devices only).
- Focus-visible (keyboard).
- Pressed/active.
- Selected/current.
- Disabled.
- Loading/pending.
- Success.
- Error/invalid.
- Empty/no-results.

Use semantic HTML before custom ARIA. Buttons perform actions; links navigate. Inputs have persistent labels and understandable validation. Focus must remain visible. Do not encode state using color alone.

Create and document components for at least: buttons, language switch, navigation, menu category selector, menu item card, price display, availability badge, form field, date/time controls when approved, deposit instruction panel, file upload, reservation status, confirmation dialog, toast/alert, and admin data table/list.

## 6. Motion and transitions

- Motion must explain hierarchy, state change, continuity, or brand personality.
- Prefer transform and opacity. Avoid repeated layout-triggering animation on width, height, top, or left unless essential.
- Keep the first useful menu content immediately visible. No long intro, blocking preloader, or mandatory animation.
- Give every motion pattern a documented trigger, duration, easing, distance, and reduced-motion alternative.
- Keep decorative ambient motion subtle and non-essential.
- Do not animate every card independently on every scroll; avoid excessive stagger and parallax.
- Respect `prefers-reduced-motion`; replace non-essential movement with immediate state changes or brief fades.
- Avoid introducing a large animation dependency unless a measured requirement justifies it.
- Verify motion on a real mid-range mobile profile, not only a powerful desktop.

## 7. Responsive and mobile-first principles

- Start design validation at 360 px wide.
- Keep key menu content, categories, prices, and booking CTA usable without horizontal scrolling.
- Use comfortable touch targets; aim for at least 44 × 44 CSS px where practical.
- Keep fixed/sticky controls from covering content or form fields.
- Avoid hover-only functionality.
- Use appropriately sized, modern image formats and responsive image delivery.
- Reserve image dimensions/aspect ratios to avoid layout shift.
- Use progressive enhancement: the menu remains navigable if decorative motion or optional media fails.

## 8. Accessibility and usability

Target WCAG 2.2 AA as the project baseline unless an explicit exception is documented. Reference: https://www.w3.org/TR/WCAG22/

- Verify text and UI contrast.
- Provide keyboard navigation and visible focus.
- Use correct heading order and landmarks.
- Give meaningful images appropriate alt text; decorative images should be ignored by assistive technology.
- Associate labels, hints, and errors with form fields.
- Announce meaningful asynchronous status changes accessibly.
- Make booking status and payment/deposit requirements understandable in plain language.
- Do not rely on animation, color, or icon-only meaning.
- Test both Arabic RTL and English LTR using keyboard and screen-reader-friendly semantics.

## 9. Performance as a design constraint

- The menu is the main payload: prioritize text and essential menu images.
- Avoid auto-playing background video by default, especially on mobile or data saver.
- Lazy-load below-the-fold images; do not lazy-load the primary hero image if it is the LCP element.
- Use responsive image sizes, compression, and explicit dimensions.
- Load only the font weights and subsets actually needed; use sensible fallback fonts.
- Avoid large client-side bundles and unnecessary client components.
- Keep interactions functional without hydrating the entire page unnecessarily.
- Measure on production-like builds with Lighthouse/Web Vitals rather than assuming the page is fast.

## 10. Admin design principles

- Optimize for accurate operations and speed, not visual spectacle.
- Show reservation status, party size, time/date, deposit amount, evidence status, and next action clearly.
- Destructive actions require confirmation and should be reversible where possible.
- Use clear filters, search, pagination, empty/loading/error states, and auditability for critical actions.
- Never expose sensitive reservation/deposit evidence to public routes or unauthorized staff.
- Use the same language/RTL foundations and core design tokens as the guest site.

## 11. Governance and change control

- Tokens and shared components are the source of truth; avoid one-off overrides.
- Any change to an approved token or component API must be recorded in `docs/design-system/CHANGELOG.md` or an Architecture/Design Decision Record.
- New patterns should be added to the design system before being repeated across multiple screens.
- Before adding a dependency, explain the problem it solves, bundle/performance cost, and simpler alternatives.
- Before design approval, mark values as proposed. Only owner-approved tokens/directions become confirmed.
- Keep screenshots of key components/states in `docs/design-system/` or link to the captured evidence. Do not commit unnecessarily large or private raw captures.

## 12. Design quality gate

A design is not ready because it looks impressive in one screenshot. It must pass:

- Coherent tokens and repeatable components.
- Clear hierarchy and content usability.
- Arabic RTL and English LTR review.
- Desktop, tablet, and mobile behavior.
- Keyboard/focus and reduced-motion review.
- Fast first menu visibility and no blocking motion.
- Consistent component states.
- Owner approval of the proposed visual direction.
