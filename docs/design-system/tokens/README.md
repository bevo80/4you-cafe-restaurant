# Tokens — Proposed Workspace

No token set is approved yet. When the direction is approved, this folder will contain the
token source of truth (for example CSS custom properties or framework theme configuration)
plus a reference table of semantic names, values, and usage.

## Observed brand primitives (not approved tokens)

Measured from `assets/4you-logo-original.png` with ImageMagick: 1391×1131 PNG, sRGB, 8-bit.
The palette below comes from a 12-color quantization of the logo, so it is **observed and
approximate**, not a production palette.

| Observed hex | Description | Suggested primitive role (proposal) |
|---|---|---|
| `#020100` | Near-black background | Brand black |
| `#592B07` | Deep bronze shadow | Bronze dark |
| `#6D4C1E` | Bronze shadow | Bronze |
| `#9F6010` | Dark amber | Amber dark |
| `#AC6E1E` | Amber | Amber |
| `#C7A143` | Muted gold | Gold muted |
| `#D9AF54` | Sand gold | Gold sand |
| `#DB9D21` | Gold | Gold primary |
| `#F5E59B` | Pale gold highlight | Gold pale |
| `#F6D560` | Light gold highlight | Gold light |
| `#E5DBBD` | Warm cream | Cream |

Do not treat these as final UI colors. Contrast must be verified against actual surfaces, and
the owner must approve the proposed palette and typography.

## Required semantic groups

Color roles, typography (Arabic/Latin), spacing scale, layout/grid, radius/border/shadow,
motion, breakpoints, and layering. See `09_DESIGN_SYSTEM_PRINCIPLES.md`.
