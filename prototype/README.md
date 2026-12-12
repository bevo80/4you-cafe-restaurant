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

## What exists

| Page | Purpose |
|---|---|
| `index.html` | Home: hero, six real signature dishes, brand story, inline reservation bar, visit block |
| `menu.html` | Full menu: 20 real categories, 183 real items, search, sticky category rail, scroll spy |
| `reserve.html` | Reservation request: date, time, party size, name, notes, optional payer phone and transfer proof, deposit panel, pending-status result |
| `assets/css/app.css` | Prototype UI built on `docs/design-system/tokens/tokens.css` |
| `assets/js/site.js` | Arabic/English switching, menu rendering, search, booking bar, form summary |
| `CREDITS.md` | Image, font, and content provenance |

## Data and policy status

- **Menu:** taken from the owner-designated current site `https://4you-cafe-restaurant.vercel.app/`
  on 2026-12-11. 20 active categories, 183 available items, all with Arabic and English names.
  The source database has **no item descriptions**, so none were invented. Prices are exactly
  as published and still need owner re-verification before launch.
- **Currency:** EGP, confirmed by the owner.
- **Default language:** Arabic, confirmed by the owner.
- **Time slots:** 12:00–23:00 every 30 minutes are **display placeholders** because opening
  hours and bookable slots are not confirmed. They must be replaced by admin-managed slots.
- **Deposit amount:** unknown, so the UI says “set by the team” rather than inventing a number.
- **Receiving number:** `01039052308` is rendered in the prototype per the owner-supplied data.
  It is not approved for public deployment yet.
- **Reservation form:** payer phone and transfer screenshot are shown with “admin setting”
  tags to demonstrate the configurable fields. No submission occurs.
- **Confirmation:** the pending → manual review → confirmed sequence reflects the confirmed
  business rule.

## Interaction notes

- The language switch persists in `localStorage` and flips `dir`/`lang` at the document root.
  Menu names come from both language fields in the data.
- The home booking bar stores date/time/party in `sessionStorage` and prefills the reserve page.
- The reserve form validates natively, then shows the intended pending-status result. Nothing
  is sent over the network.
- Motion uses the approved reveal tokens and is disabled under `prefers-reduced-motion`.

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
