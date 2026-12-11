# Motion — Proposed Workspace

No motion system is approved yet. The motion layer must feel premium and intentional, never
decorative at the cost of speed or accessibility.

## Rules to finalize

- Define a small duration scale and easing set as semantic tokens.
- Motion must communicate hierarchy or state change, not delay content.
- Menu content must be readable immediately; avoid blocking splash/loading sequences.
- Respect `prefers-reduced-motion`; provide non-animated equivalents.
- Avoid parallax/scroll effects that cause jank on mid-range phones.
- Record measured motion from references as `Observed`/`Measured`; mark unknown values as
  `Unknown` rather than guessing.
- Document trigger, from/to state, duration, delay, easing, and distance/scale/opacity.

Evidence from reference analysis belongs in `research/references/REF-XX/extracted/`.
