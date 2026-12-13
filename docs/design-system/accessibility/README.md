# Accessibility — Proposed Workspace

Accessibility is a release requirement for both the public experience and the admin dashboard.

## Baseline requirements

- WCAG 2.2 AA contrast for text and essential UI; verify actual token pairs.
- Full keyboard operation with visible `:focus-visible` states.
- Semantic headings, landmarks, labels, and form error associations.
- Touch targets sized for one-handed mobile use.
- Arabic RTL and English LTR both tested; no manual layout mirroring hacks.
- Prices, phone numbers, dates, and Latin brand text handled correctly in bidi context.
- Reduced-motion support and no motion-only meaning.
- Images have appropriate alternative text; decorative assets are marked decorative.
- Forms announce validation errors and never rely on color alone.

Document audits, tools, and evidence paths here after implementation begins.

## Audit — 2026-12-13 (local prototype)

Automated result: Lighthouse accessibility **100** on `index.html`, `menu.html`, and
`reserve.html`, with zero flagged failures. Best practices and SEO also scored 100 on all three.
The audit ran against the local HTTP server at 127.0.0.1:4173 after the fixes below.

Fixed during this pass:

- **Above-the-fold reveal.** `.hero-copy` and `.hero-media` were `.reveal` elements, so the hero
  sat at `opacity: 0` until an IntersectionObserver fired. The hero entrance is now transform-only
  and always painted; only content below the fold uses `.reveal`.
- **Focus on hidden panels.** A `focusin` handler and `html.js .reveal:focus-within` reveal the
  ancestor panel before focus becomes visible, so keyboard users cannot tab into transparent
  controls.
- **Label in name (WCAG 2.5.3).** The language toggle's visible text (`EN` / `عربي`) was not part of
  its accessible name. The name now includes it: `EN — التبديل إلى الإنجليزية` and
  `عربي — Switch to Arabic`.
- **Drawer CTA contrast.** The gold “Book a table” link inside the open mobile nav inherited the
  drawer's light link colour, producing about 1.6:1 on the gold fill. A scoped
  `.site-nav a.nav-cta` rule restores dark-on-gold at 10.49:1 in both the normal and focus states.
- **Sticky-header overlap.** `#reserve-form` and `.result-panel` have
  `scroll-margin-block-start: calc(var(--header-h) + var(--space-4))`, so focus scrolling does not
  hide the result under the header.
- **Map semantics.** The Google Maps iframe has a translated `title`, is lazy-loaded, and its
  aspect-ratio box reserves space (327px square at 390, 4/5 at ≤360) to avoid layout shift.

Manual or unverified:

- `prefers-reduced-motion` behavior was checked in CSS (global 0.01ms animation/transition limit,
  reveal forced visible, parallax/spotlight removed) but not runtime-emulated; the browser tooling
  exposes no media-feature emulation. Verify once with the OS setting on.
- Full keyboard tab order and screen-reader announcements were spot-checked (focus reveal,
  language switch, result focus) but not tested with NVDA/VoiceOver.
- Contrast is covered by Lighthouse's automated checks; manual review of the dark deposit card and
  gold-on-dark text is still advisable.
- The map requires third-party network access; the surrounding address and link remain usable if
  the iframe is blocked.
