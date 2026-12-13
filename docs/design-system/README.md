# 4YOU — Design System Workspace

This folder holds the documented 4YOU design system. It is the shared source of truth for the
public menu/reservation experience and the admin dashboard.

## Status

**Direction approved.** The owner selected “Gold Hour” on 2026-12-11. The synthesis and
experience architecture are in `research/REFERENCE_SYNTHESIS.md`. A semantic token baseline with
measured contrast lives in `tokens/tokens.css` and `tokens/README.md`. The Next.js public experience
and owner CMS UI are implemented locally; Supabase configuration, live project validation, final
photography, and owner visual review remain open.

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
