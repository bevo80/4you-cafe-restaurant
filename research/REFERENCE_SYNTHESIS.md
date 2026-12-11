# 4YOU — Reference Synthesis & Design Direction Proposal

**Date:** 2026-12-11
**Status:** “Gold Hour” approved by the owner on 2026-12-11. The semantic token baseline is in
`docs/design-system/tokens/`. No production application code has started; a local prototype is
the next step once menu and reservation content inputs are confirmed.
**Evidence:** Seven reference reports under `research/references/REF-01` … `REF-07`.

## 1. What the references agree on

| Dimension | Repeated pattern | 4YOU implication |
|---|---|---|
| Palette | Dark charcoal/black or deep green/teal + warm gold/cream | Keep the logo’s gold-on-black as the anchor, but use warm ivory as the primary light surface so the site is not another dark steakhouse |
| Type | High-contrast serif display + clean geometric sans body | Pair a Latin serif with an Arabic Naskh display face; keep body type modern and highly legible |
| Hero | Full-bleed food photography, short serif headline, one or two CTAs | Use one art-directed hero image, not a carousel; keep the menu action obvious |
| Menu | Category tabs or section headings; two columns desktop, one mobile; dotted leaders; right-aligned prices | Make the menu the product: fast category navigation and scannable item rows |
| Reservation | Persistent CTA; inline date/time/party-size bar in the stronger examples | Put a compact reservation bar on the home page and a calm step flow on its own page |
| Rhythm | Generous whitespace; image bands separate long content | Use whitespace and photography instead of decorative borders and cards everywhere |
| Ornament | Diamonds/stars, thin rules, arches, small eyebrow labels | Derive a four-point star and an arch from the 4YOU cup/flourish logo; use sparingly |
| Mobile | Logo + hamburger, single-column menu, stacked imagery | Design mobile first for menu scanning and thumb reach; do not shrink the desktop layout |

## 2. What each reference contributes — and what not to take

| Ref | Contribution | Do not take |
|---|---|---|
| REF-01 Delici | Gold-on-charcoal warmth; diamond motif; tabbed menu with thumbnails; floating reservation badge | Preloader, dummy text, 11,000px page length, dense utility bar on mobile |
| REF-02 Caverta | Best menu scanability; dotted leaders; full-bleed photo breaks | Red/black steakhouse identity; heavy all-caps |
| REF-03 Tastyc | Serif/sans pairing; arched images; diamond menu separators; circular reservation badge | Teal/gold copy, wave pattern, floating social rail clutter |
| REF-04 Blanquette | Cream + deep green warmth; inline booking bar; arched image; featured-item stars | Green/cream copy, OpenTable branding, tiny light body text |
| REF-05 EMP | Radical restraint; gallery-like photography; small nav type | Cold all-gray austerity; modal interruptions |
| REF-06 Dishoom | Warm cream editorial sections; bilingual script accent; captioned photography; diamond divider | Ornate wordmark, brand voice, illustrations, photography |
| REF-07 Zuma | Cinematic full-bleed imagery; sparse lower-case nav; tabbed selectors | Cold navy identity; cookie-heavy onboarding |

## 3. Recommended direction — “Gold Hour”

**One sentence:** a warm, editorial modern-heritage restaurant identity that treats the menu like a printed menu and the reservation like a private invitation, using the 4YOU gold-on-black logo as the jewel rather than the whole palette.

### 3.1 Why this direction

- It is the closest to the supplied logo: gold, black, warm cream, craftsmanship.
- It avoids the generic “dark steakhouse” look by making ivory the primary reading surface.
- It supports Arabic and English equally: a Naskh display face and a modern Arabic sans can carry the same hierarchy as the Latin serif/sans pairing.
- It is fast: no preloader, no autoplay video, no heavy ornament; photography and type do the work.
- It is ownable: the four-point star and arch are derived from the logo’s diamond and cup handle, not borrowed from a template.

### 3.2 Palette proposal

| Semantic role | Light surface | Dark surface |
|---|---|---|
| Canvas | `#F7F1E7` warm ivory | `#100D0A` near-black |
| Surface | `#FFFBF4` | `#1B1611` |
| Primary text | `#191410` espresso | `#F7F1E7` |
| Secondary text | `#6B5D4F` | `#C9BCAA` |
| Accent | `#C6A15B` burnished gold | `#E2C07A` light gold |
| Accent strong | `#A97C2F` | `#F0D49A` |
| Border | `#D9CBB7` | `#3A3026` |
| Focus ring | `#7A4E00` | `#F3D28A` |
| Success / warning / danger | `#2F6B4F` / `#8A5A00` / `#8C2F2F` | lighter equivalents |

These are proposals; contrast must be measured before approval. The measured logo palette is
recorded in `docs/design-system/tokens/README.md`.

### 3.3 Typography proposal

| Role | Latin | Arabic | Notes |
|---|---|---|---|
| Display / headlines | Cormorant Garamond (300–500) | Amiri (400/700) | High-contrast, editorial; test Arabic line heights separately |
| Body / UI | Manrope (400–600) | IBM Plex Sans Arabic (300–600) | Modern, legible at 15–18px; supports Arabic and Latin |
| Labels / eyebrows | Manrope 600, uppercase, 0.14–0.18em | IBM Plex Sans Arabic 500 | Keep labels short; do not track Arabic letterforms |
| Prices / numbers | Manrope, tabular numerals | Western numerals with bidi isolation | Confirm numeral style with owner |

All candidates are proposed, not final. Verify license, Arabic subsets, loading weight, and
rendering on low-end Android before shipping. Do not use a display face for long menu
descriptions or form fields.

### 3.4 Layout and motif

- 12-column grid, max content width 1320px, page gutters 24 / 40 / 64px.
- Section spacing scale: 48 / 72 / 96 / 128 / 160px; more space, fewer boxes.
- Arched image mask: top corners fully rounded, bottom square; aspect ratios 4:5 and 3:4.
- Four-point star: two overlapping diamonds, used as a section marker, menu tab separator,
  scroll cue, and favicon. Not as a repeating background.
- Thin 1px gold rules and dotted price leaders; no heavy shadows.
- Photography: warm, directional, close-up food and interior; avoid blue-cast stock images.

### 3.5 Motion

- Reveal: opacity 0→1 + translateY 12px, 480ms, ease-out, stagger 60ms.
- Hover: image scale 1.03, 600ms; link underline grows from left/inline-start.
- Menu category change: 200ms fade/slide; preserve scroll position where appropriate.
- Reservation step change: 240ms fade/slide; never block input.
- `prefers-reduced-motion`: remove translation/scale, keep instant state changes.
- No preloader, no scroll-jacking, no autoplay video with sound.

## 4. Experience architecture

### Public

1. **Home** — utility strip (desktop), header, cinematic hero with “Explore the Menu” and
   “Reserve a Table”, a short brand statement, signature menu preview, story/atmosphere split,
   inline reservation band, visit/contact, footer.
2. **Menu** — category rail (sticky on desktop, horizontal scroll on mobile), section headings,
   two-column list desktop / one column mobile, optional thumbnails for signature items,
   dietary/allergen tags, price leaders, language switch preserving category.
3. **Reserve** — date, time, party size, guest name; deposit instructions; payer phone and
   screenshot only when enabled by admin; review; submit; pending confirmation screen.
4. **Visit / Contact** — address, map link, hours, public contact details, social links (only
   after owner confirms which numbers/links are public).
5. **Language switch** — Arabic/English at the layout boundary with `dir="rtl"` / `dir="ltr"`;
   no manual mirroring hacks.

### Admin

- Reservation inbox with status filters and a detail panel: guest, date/time, party size,
  deposit amount snapshot, enabled evidence fields, screenshot preview, confirm/decline.
- Menu editor: categories, items, descriptions, prices, availability, archive (not hard delete).
- Settings: deposit amount, InstaPay/Vodafone Cash toggles, receiving number, payer-phone and
  screenshot toggles, reservation form field configuration.
- Calm ivory UI, same tokens, denser spacing, clear status chips; no decorative hero.

## 5. Reservation flow proposal

The owner confirmed: date + time + party size + name; no separate guest phone by default;
admin can edit the form; transfer before confirmation; manual verification.

Proposed sequence:

1. Guest selects date, time, and party size.
2. Guest enters name; optional notes; payer phone appears only if enabled.
3. Deposit panel shows the flat amount, InstaPay/Vodafone Cash, receiving number, and the
   required screenshot upload if enabled.
4. Guest confirms the transfer and submits.
5. Request enters `pending_verification` with a non-sequential reference code.
6. Manager verifies in admin and confirms or declines; the guest sees the pending state and
   the manager’s decision on the status page.

Open implementation detail: the exact moment the transfer instructions appear (before or
after the form) still needs a final owner confirmation; the proposal puts them before final
submission so the required screenshot can be attached.

## 6. What 4YOU should not do

- Do not reproduce any reference layout one-to-one, or reuse its logo, photography, copy,
  illustrations, icons, or exact palette.
- Do not use a blocking preloader, autoplay video with sound, heavy parallax, or a cookie wall.
- Do not turn the site into an all-black steakhouse clone; the ivory surface is the differentiator.
- Do not use gold gradients/bevels everywhere; the logo is the only beveled object.
- Do not show unavailable time slots or invent capacity rules.
- Do not publish either business number or the receiving number until the owner confirms.

## 7. Approval needed

1. Approve “Gold Hour” or choose an alternate: **Midnight Gold** (black-dominant, more
   cinematic) or **Cairo Modern** (sand/terracotta/olive, brighter daytime cafe).
2. Approve the serif/sans + Arabic pairing direction.
3. Confirm the default language (proposed Arabic) and whether prices use Western numerals.
4. Confirm photography source: owner photos, licensed stock, or a planned shoot.
5. Confirm currency and the reservation rules still open in `OWNER_DECISIONS.md`.

No production implementation starts until this direction is approved.
