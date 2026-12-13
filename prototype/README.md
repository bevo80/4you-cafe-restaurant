# Prototype — 4YOU “Gold Hour”

A local, clickable design prototype for the approved “Gold Hour” direction. It is **not**
production code and must not be deployed as-is.

## Run it

From the repository root:

```powershell
python -m http.server 4173
```

Then open `http://localhost:4173/prototype/`.

A server is required because the menu page fetches `../content/menu.json`; opening the HTML
directly with `file://` will block that request.

`python -m http.server` sends no `Cache-Control` header, so Chrome may reuse a previously loaded
page or asset after an edit. If a page looks stale or unstyled, hard-reload with **Ctrl+F5** (or
open it with a query string such as `?v=2`). HTML and assets are versioned with `?v=20261213k`;
bump that token together in the four HTML files, their internal page links, the script link, the
quick-form redirect in `site.js`, and the `tokens.css` import in `app.css` whenever CSS or JS
changes. Internal page links carry the token so local navigation cannot reuse stale HTML.

The map section embeds the owner-supplied Google Maps location above the footer on all public
pages. It loads lazily and needs network access; the address and “Open in Google Maps” link remain
usable if the iframe is blocked. Scroll reveals, the signature spotlight, and desktop photo
parallax are progressive enhancements and are disabled for `prefers-reduced-motion`.

## Static client-preview deployment

For a Vercel static preview, set **Root Directory** to `prototype`, **Framework Preset** to
`Other`, leave the overridden **Build Command** empty, and use `.` as the **Output Directory**.
The `assets/css/tokens.css` and `content/menu.json` files are local deployment copies of the
repository sources under `docs/design-system/tokens/` and `content/`; keep them synchronized
when those sources change. This lets the preview run without requesting files outside its root.

## What exists

| Page | Purpose |
|---|---|
| `index.html` | Home: hero, six real signature dishes, brand story, inline reservation bar, visit block |
| `menu.html` | Full menu: 20 real categories, 183 real items, search, sticky category rail, scroll spy |
| `reserve.html` | Reservation request: date, time, party size, name, notes, optional payer phone and transfer proof, deposit panel, pending-status result |
| `admin.html` | Local admin concept for menu, page appearance, deposit, evidence-field toggles, and a manual-review reservation inbox |
| `assets/css/app.css` | Prototype UI built on `docs/design-system/tokens/tokens.css` |
| `assets/js/site.js` | Arabic/English switching, menu rendering, search, booking bar, form summary |
| `assets/js/admin.js` | Browser-only local content editor and preview settings |
| `assets/css/admin.css` | Responsive admin concept styles |
| `CREDITS.md` | Image, font, and content provenance |

## Data and policy status

- **Menu:** taken from the owner-designated current site `https://4you-cafe-restaurant.vercel.app/`
  on 2026-12-11. 20 active categories, 183 available items, all with Arabic and English names.
  The source database has **no item descriptions**, so none were invented. Prices are exactly
  as published and still need owner re-verification before launch.
- **Menu imagery:** every item now receives a local stock-photo thumbnail selected by category to
  complete the visual prototype. These are illustrative placeholders, not verified photos of each
  specific dish. Replace them with owner-approved item photography in the admin concept before
  using the menu publicly.
- **Currency:** EGP, confirmed by the owner.
- **Default language:** Arabic, confirmed by the owner.
- **Time slots:** 12:00–23:00 every 30 minutes are **display placeholders** because opening
  hours and bookable slots are not confirmed. They must be replaced by admin-managed slots.
- **Deposit amount:** unknown, so the UI says “set by the team” rather than inventing a number.
- **Receiving number:** `01039052308` is rendered in the prototype per the owner-supplied data.
  It is not approved for public deployment yet.
- **Reservation form:** the admin concept independently enables payer-phone collection and transfer-proof upload. Enabled fields are required; disabled fields are hidden.
- **Confirmation:** the pending → manual review → confirmed sequence reflects the confirmed
  business rule.

## Interaction notes

- The language switch persists in `localStorage` and flips `dir`/`lang` at the document root.
  Menu names come from both language fields in the data.
- The home booking bar stores date/time/party in `sessionStorage` and prefills the reserve page.
- The reserve form validates natively, then shows the intended pending-status result. Nothing
  is sent over the network. Demo requests are stored in this browser and shown in the admin inbox
  for a manual confirm/reject action.
- Motion uses the approved reveal tokens and is disabled under `prefers-reduced-motion`.
- Landing page section reveals use the existing tokenized opacity/12px-offset system; hero and
  booking actions use brief fine-pointer feedback, while focus remains visible for keyboard users.
- The sticky header is a solid espresso surface with rounded lower corners and a subtle scroll
  progress rule. Home sections use warm layered backgrounds, and public-route navigation uses the
  browser View Transitions API when available; reduced-motion users receive near-instant changes.
- The public header/footer now use translucent dark glass surfaces where backdrop blur is supported;
  the brand artwork sits unaltered inside a circular medallion. Reservation choice controls use
  rounded pill shapes.
- The home booking controls use larger tap targets, clearer labels, stronger dark-surface borders,
  and a visible keyboard focus ring. The reservation policy and placeholder time slots are unchanged.
- Reservation form inputs also use clearer focus rings, comfortable touch heights, and a more
  deliberate text-area size to support the same booking flow on phones.

## Not built yet

- Admin dashboard and authentication.
- Real availability, capacity, or slot management.
- Deposit amount configuration and payment proof storage.
- Server-side validation, notifications, database, and deployment.
- Production font loading (self-hosted, subsetted) and final image licensing.

## Before any public use

1. Replace placeholder time slots with approved opening hours and capacity rules.
2. Set and approve the deposit amount and currency display.
3. Confirm the receiving number, the two business numbers, and their public/private split.
4. Replace Unsplash imagery with owned or licensed final photography and keep attribution.
5. Re-verify every menu price and item with the owner.
6. Rebuild the UI on the approved production stack with server-side validation.

## Local admin concept limits

- Open `http://localhost:4173/prototype/admin.html` while the local server is running.
- Menu price/image edits, home headline/background, and deposit amount use this browser's `localStorage`; the public prototype reads those values locally.
- Reservation evidence toggles and demo requests also use local browser storage. Managers can mark a demo request confirmed or rejected; submission itself always stays pending.
- Evidence settings are snapshotted on each demo request. Uploaded transfer proof is limited to 500KB in the browser-only flow.
- Uploaded images are restricted to 400KB to reduce browser storage pressure. External background image URLs are accepted as supplied by the owner.
- This is not authenticated, shared across devices, connected to a database, or suitable for real operations. Do not enter guest data or use it as a production admin. Real management requires an approved stack, server-side auth/authorization, database, and protected media storage.
- No menu descriptions, reservation rules, payment integrations, or booking policy were changed. Demo booking entries are local test data and do not synchronize to a real service.
