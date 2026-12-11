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
