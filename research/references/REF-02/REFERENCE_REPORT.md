# REF-02 — Caverta Steakhouse Menu

**Owner URL / captured URL:** `https://caverta.matchthemes.com/steakhouse/menu/`
**Captured:** 2026-12-11
**Capture status:** Complete baseline. Desktop and mobile screenshots, page text, and computed styles saved. The automated driver timed out on the initial load; a manual `agent-browser` capture succeeded.

## Evidence

- Desktop: `tmp/ref/ref-02-caverta/desktop/00-hero.png` through `07-scroll.png`
- Mobile: `tmp/ref/ref-02-caverta/mobile/00-hero.png` through `04-scroll.png`
- Computed styles: `tmp/ref/ref-02-caverta/desktop/computed.json`
- Text: `tmp/ref/ref-02-caverta/desktop/page-text.txt`

## Observed

- **Palette:** pure black `#020202`, white `#F2F2F2`, strong red accent `#C90B12`, warm photo tones.
- **Typography:** `Outfit` bold display (H1 108px, H2 48px); `Jost` body and navigation (16px, 2.4px nav tracking).
- **Header:** sticky black bar with centered nav; red rectangular “Book a Table” button.
- **Hero:** split composition: left “FROM GRILL TO TABLE / Our Menu”, right a top-down steak plate photograph on black.
- **Menu:** two-column list, section headings (Starters, Mains, Steaks & Chops, Sides, Desserts, Wines), item name + dotted leader + price, italic ingredient descriptions.
- **Rhythm:** full-width food-photo bands between menu groups; very high contrast; compact vertical rhythm.
- **Mobile:** single-column list, logo left, hamburger; images become full-width breaks; prices remain right-aligned.

## Transferable patterns

- Excellent menu scanability: section hierarchy, dotted leaders, right-aligned prices.
- Full-bleed photography can separate long menu groups without extra chrome.
- Desktop two-column menu becomes a clean single column on mobile.
- Sticky category/nav context helps long menus.

## Do not transfer

- The red/black steakhouse identity and generic bold sans treatment; 4YOU is gold/cream and more editorial.
- All-caps navigation at heavy tracking across every label.
- Dense imagery that would slow a mobile menu.

## Confidence

**High** for menu structure and responsive behavior; **medium** for motion (not measured).
