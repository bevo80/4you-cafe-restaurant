# Tokens — Approved Direction Baseline

**Direction:** “Gold Hour” — approved by the owner on 2026-12-11.
**Token source:** `tokens.css` in this folder.
**Status:** Direction approved. This token set is derived from the approved palette and was
contrast-checked on 2026-12-11. Exact font files, numeral style, and final visual sign-off are
still open; treat values here as the working baseline for the prototype, not a frozen brand book.

## How to use

- Consume semantic tokens only (`--color-text-primary`, `--space-5`). Brand primitives exist
  for reference and for deriving new semantic tokens, not for direct component use.
- Use logical properties everywhere (`margin-inline`, `padding-inline`, `inset-inline`,
  `text-align: start`) so Arabic and English share one stylesheet.
- Dark sections opt in with `data-theme="dark"`; do not invert the whole page.
- Small gold text on light surfaces must use `--color-accent-text`, never `--color-accent`.
  `--color-accent` is a fill and large-display accent only.
- Input and control boundaries must use `--color-border-strong`; `--color-border` is for
  decorative hairlines and fails non-text contrast.
- Arabic labels never receive Latin letter-spacing; `[dir="rtl"]` zeroes the tracking tokens.

## Measured contrast — light surfaces

Measured with the WCAG 2.x relative-luminance formula. Ratios are rounded to two decimals.

| Pair | Ratio | Verdict |
|---|---|---|
| Primary text `#191410` on canvas `#F7F1E7` | 16.27:1 | AAA body |
| Primary text on surface `#FFFBF4` | 17.72:1 | AAA body |
| Secondary text `#6B5D4F` on canvas | 5.66:1 | AA body |
| Secondary text on surface | 6.16:1 | AA body |
| Subtle text `#776A5B` on canvas | 4.68:1 | AA body |
| Subtle text on surface | 5.09:1 | AA body |
| Gold text `#8B621F` on canvas | 4.84:1 | AA body |
| Gold text on surface | 5.27:1 | AA body |
| Large gold `#A97C2F` on canvas | 3.33:1 | AA large / UI only |
| Accent fill `#C6A15B` on canvas | 2.16:1 | Non-text only — never small text |
| Espresso `#191410` on accent fill `#C6A15B` | 7.53:1 | AAA body |
| Focus ring `#7A4E00` on canvas | 6.41:1 | AA body |
| Focus ring on surface | 6.98:1 | AA body |
| Hairline `#D9CBB7` on canvas | 1.42:1 | Decorative only |
| Control border `#7E6E5A` on canvas | 4.38:1 | Passes UI 3:1 |
| Success `#2F6B4F` on canvas | 5.60:1 | AA body |
| Warning `#8A5A00` on canvas | 5.28:1 | AA body |
| Danger `#8C2F2F` on canvas | 7.29:1 | AAA body |
| Disabled text `#6B5D4F` on disabled fill `#EADFCE` | 4.83:1 | AA body |

## Measured contrast — dark sections

| Pair | Ratio | Verdict |
|---|---|---|
| Primary text `#F7F1E7` on `#100D0A` | 17.24:1 | AAA body |
| Secondary text `#C9BCAA` on `#100D0A` | 10.39:1 | AAA body |
| Subtle text `#A99B89` on `#100D0A` | 7.14:1 | AAA body |
| Gold `#E2C07A` on `#100D0A` | 11.12:1 | AAA body |
| Gold `#C6A15B` on `#100D0A` | 7.98:1 | AAA body |
| Strong gold `#F0D49A` on `#100D0A` | 13.46:1 | AAA body |
| Focus ring `#F3D28A` on `#100D0A` | 13.28:1 | AAA body |
| Hairline `#3A3026` on `#100D0A` | 1.50:1 | Decorative only |
| Control border `#7A6A57` on `#100D0A` | 3.71:1 | Passes UI 3:1 |
| Control border on raised `#1B1611` | 3.44:1 | Passes UI 3:1 |
| Success `#8FD3AE` on `#100D0A` | 11.16:1 | AAA body |
| Warning `#F0C97A` on `#100D0A` | 12.31:1 | AAA body |
| Danger `#F0A6A6` on `#100D0A` | 9.88:1 | AAA body |

## Typography

Selected families — **not yet verified in this project**. License, Arabic subset, file weight,
and rendering on low-end Android must be checked before shipping.

| Role | Latin | Arabic |
|---|---|---|
| Display | Cormorant Garamond 300–500 | Amiri 400/700 |
| Body and UI | Manrope 400–600 | IBM Plex Sans Arabic 300–600 |
| Labels | Manrope 600, uppercase | IBM Plex Sans Arabic 500; no tracking |
| Prices and numbers | Manrope 500–600, tabular numerals | Western numerals with bidi isolation, pending owner choice |

Type scale:

| Token | Size | Use |
|---|---|---|
| `--text-display-1` | 44 → 88px | Home hero only |
| `--text-display-2` | 36 → 60px | Section openers |
| `--text-h1` | 32 → 48px | Page titles |
| `--text-h2` | 28 → 36px | Section headings |
| `--text-h3` | 20 → 24px | Item group headings |
| `--text-body-lg` | 18px | Intro paragraphs |
| `--text-body` | 16px | Default body and menu descriptions |
| `--text-sm` | 14px | Helper text, captions |
| `--text-label` | 12px | Eyebrows, status labels |
| `--text-price` | 16px | Price column |

Leading: Latin display `1.05`, Arabic display `1.4`; Latin headings `1.15`, Arabic headings
`1.45`; body `1.7`. These are starting values and must be checked with the real fonts, because
Arabic ascenders/descenders need more room than the Latin equivalents.

## Spacing, layout, shape, motion

- Spacing is a 4px base scale from `--space-1` (4px) to `--space-11` (160px).
- Content max width `1320px`, prose measure `608px`, gutter `24 → 64px`, section rhythm
  `48 → 128px` with a larger `64 → 160px` variant for major scene changes.
- Radii: `2px`, `4px`, `999px`, plus the arch `999px 999px 0 0` derived from the logo curve.
- Elevation is intentionally minimal: one soft raised shadow and one dialog shadow.
- Motion: `100/160/240/480/600ms`, `cubic-bezier(0.2, 0, 0, 1)` standard, 60ms stagger,
  12px reveal distance, 1.03 hover scale. Reduced motion collapses all durations to 1ms and
  removes translation/scale.
- Z-index is centralized from `--z-base` to `--z-toast`.

## Still to verify before implementation sign-off

1. Font licenses, Arabic subsets, and real rendering; then adjust Arabic leading and weight.
2. Numeral style for prices and dates in Arabic (Western vs Arabic-Indic) — owner decision.
3. Focus ring shape/offset on photography backgrounds.
4. Contrast of any new color introduced for admin status chips.
5. Final visual review of the token set inside the first prototype.
