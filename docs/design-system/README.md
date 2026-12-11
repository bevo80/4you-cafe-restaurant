# 4YOU — Design System Workspace

This folder holds the documented 4YOU design system. It is the shared source of truth for the
public menu/reservation experience and the admin dashboard.

## Status

**Direction proposed, not approved.** Seven references were analyzed on 2026-12-11. The
recommended direction (“Gold Hour”), alternate directions, palette, typography, and experience
architecture are in `research/REFERENCE_SYNTHESIS.md`. No production UI has been designed or
implemented. Everything here is either observed evidence or a proposed default awaiting owner
approval.

## Structure

| Path | Purpose |
|---|---|
| `tokens/` | Semantic token definitions and observed brand primitives |
| `components/` | Component inventory, anatomy, variants, and states |
| `motion/` | Motion principles, duration/easing scales, reduced-motion rules |
| `accessibility/` | Contrast, keyboard, focus, RTL/bidi, and screen-reader requirements |

## Rules

- Follow `09_DESIGN_SYSTEM_PRINCIPLES.md`.
- Read the approved direction in `research/REFERENCE_SYNTHESIS.md` before defining tokens.
- Tokens are semantic (`--color-surface`) rather than presentational (`--gold-2`).
- Do not scatter hard-coded colors, spacing, radii, or durations through components.
- Do not finalize brand colors or font choices from a compressed screenshot; sample the
  original logo and analyze references, then propose tokens for approval.
- Arabic and English are both first-class; use logical CSS properties and explicit `dir`.
- Every interactive component documents default, hover, focus-visible, active, disabled,
  loading, empty, and error states where relevant.
