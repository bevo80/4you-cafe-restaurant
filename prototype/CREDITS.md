# Prototype credits and provenance

## Brand assets

- `assets/4you-logo-original.png` (repository root `assets/`) — supplied by the owner.
- `prototype/assets/img/4you-logo-medallion.png` — display copy made from the owner's logo by turning the near-black background transparent. The original source remains unchanged.

## Menu content

- Source: `https://4you-cafe-restaurant.vercel.app/` (owner-designated on 2026-12-11).
- Captured via the site’s public menu API on 2026-12-11 and normalized into
  `content/menu.json`. No item, price, category, or translation was invented.
- The source has no item descriptions; none were added.

## Photography

All five photographs are from **Unsplash** and are used under the Unsplash License
(free commercial use, no attribution required). Photographer metadata was not available from
the image CDN, and the Unsplash license page returned HTTP 401 to this environment’s automated
request, so the license must be re-verified manually before any public deployment.

| File | Unsplash image URL | Used on |
|---|---|---|
| `hero-dining.jpg` | `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4` | Home hero |
| `story-chef.jpg` | `https://images.unsplash.com/photo-1568901346375-23c9450c58cd` | Home story |
| `band-interior.jpg` | `https://images.unsplash.com/photo-1504674900247-0877df9cc836` | Reservation band background |
| `footer-interior.jpg` | [Glen Brankovic, Unsplash](https://unsplash.com/fr/photos/une-salle-avec-tables-et-chaises-e4B5AvA7Jqo) | Soft, blurred footer background |
| `accent-dessert.jpg` | `https://images.unsplash.com/photo-1565299624946-b28f40a0ae38` | Unused in the current pages; kept for the next pass |
| `coffee-cups.jpg` | `https://images.unsplash.com/photo-1554118811-1e0d58224f24` | Unused in the current pages; kept for the next pass |

These are placeholders for design review, not the final 4YOU photography.
The current menu prototype reuses these five approved-for-prototype stock assets as category
thumbnails across all 183 entries. The mapping is for visual coverage only; it does not assert that
the photographed dish is the named menu item. Upload a real approved image for each item before
public menu use.

## Fonts

Served from Google Fonts in the prototype:

- Cormorant Garamond
- Amiri
- Manrope
- IBM Plex Sans Arabic

Each family’s license, Arabic subset, file size, and rendering still need verification before
production. The production build should self-host subsetted files.

## Reference material

Reference analysis is inspiration only; no third-party layout, logo, copy, illustration, or
source code was reproduced. See `research/references/REF-01` through `REF-07`.
