# 02 — Product Brief: 4YOU Cafe & Restaurant

## 1. Confirmed business information

| Field | Owner-supplied information | Status / note |
|---|---|---|
| Business name | 4YOU Cafe & Restaurant | Confirmed |
| Branches | One branch for now | Confirmed |
| Address | `4st Shebin, Salah El Din Square, Heliopolis` | Supplied; verify spelling and map pin before publishing |
| Brand logo | `assets/4you-logo-original.png` | Supplied original asset |
| Old website | `assets/old-website-homepage-reference.webp` | Supplied screenshot |
| Business contact string | `0120445558401002041538` | Appears to be two 11-digit numbers run together; likely `01204455584` and `01002041538`, but owner must confirm before publishing |
| Deposit receiving number | `01039052308` | Supplied for InstaPay / Vodafone Cash transfer instructions |
| Public languages | Arabic and English with a language switch | Confirmed |
| Visual direction | Premium / luxury + modern + creative | Confirmed |
| Main guest features | Browse menu and request a table reservation | Confirmed |
| Admin | Manage website content, menu, reservations, and deposits | Confirmed in principle |

Do not publish the concatenated business-contact string until the owner confirms the split and preferred display numbers.

## 2. Product concept

Build a distinctive, bilingual website for a cafe and restaurant. The public experience has two main jobs:

1. Let guests browse a polished, easy-to-read food and drink menu.
2. Let guests request a table reservation by providing their name, party size, and guest-selected arrival time, plus whichever deposit-evidence fields management has enabled.

A guest-submitted request is **not a confirmed reservation**. The manager must manually verify the deposit and change the reservation to confirmed in the admin panel.

The site must feel premium and memorable without sacrificing mobile speed, readability, or simple navigation.

## 3. Brand identity direction

### Supplied logo observations

The logo is a gold-on-black emblem featuring:

- A stylized coffee cup.
- Three upward steam/flame-like strokes.
- Ornamental gold flourishes.
- A prominent `4YOU` wordmark.
- The descriptor `cafe & restaurant`.

Use the supplied file as the official logo reference. Preserve its proportions and original artwork. Do not stretch, recolor, redraw, or replace it. The agent may propose a separate simplified responsive lockup or favicon, but it must be presented for owner approval and must not alter the master logo.

### Desired visual character

**Premium / luxury, modern, and creatively distinctive.**

Use the number **4** as a possible brand motif: oversized editorial numerals, a subtle monogram, category markers, section dividers, or a recurring visual rhythm. Treat these as creative hypotheses for the design proposal, not mandatory decisions.

Potential visual ingredients to explore after reference analysis:

- Deep near-black / espresso backgrounds balanced with warm ivory surfaces.
- Restrained metallic-gold accents drawn from the logo, not gold on every element.
- Strong editorial typography with a high-quality Latin display face and a legible Arabic counterpart.
- Carefully composed food photography.
- Architectural spacing, asymmetry, editorial grids, and distinctive category transitions.
- Small ornamental details derived from the cup/steam/flourish language.

Avoid the generic restaurant-template look, excessive gold gradients, clutter, hard-to-read decorative Arabic fonts, and effects that make prices difficult to scan.

### Old website reference

The supplied screenshot shows a darkened cafe/coffee-making background, centered brand treatment, an Arabic tagline (`تجربة بطعم مختلف`), a large 4YOU title, and a menu call-to-action.

Study what still feels valuable (brand recognition, warmth, clear CTA), but do not simply recreate its centered hero, typography, or layout. The new experience should feel like a deliberate next chapter for the brand.

## 4. Public guest experience

### Public site map — proposed

- `/ar` — Arabic menu and brand experience (proposed default; confirm).
- `/en` — English version.
- `/admin/login` — private staff sign-in.
- `/admin` — protected dashboard.
- `/admin/menu` — categories and menu items.
- `/admin/reservations` — reservation inbox and calendar/list.
- `/admin/settings` — business info, booking rules, and deposit settings.

Route names can change if the architecture review finds a better convention. Admin must remain protected server-side; a hidden URL is not security.

### Menu requirements

- Browse categories with quick, mobile-friendly navigation.
- Show item name, description (when supplied), price, and optional image.
- Support bilingual category and item content, not just translated navigation labels.
- Support menu item visibility/availability.
- Allow owner-approved badges such as new / popular / recommended, if useful.
- Do not invent real items, descriptions, photos, or prices.
- Currency is confirmed as Egyptian pound (EGP) by the owner (2026-12-12). Menu prices captured from the current site still need owner re-verification before release.

### Business information

The public site may show the confirmed business name, approved phone number(s), address/map link, and opening hours. Opening hours, social links, exact address spelling, and map pin are still required from the owner.

## 5. Table reservation experience

### Confirmed reservation fields and collection controls

The owner has confirmed the following reservation form behavior:

- Guest name — collected.
- Number of people — collected.
- Arrival time — chosen by the guest.
- Reservation date — collected; the owner confirmed date and guest-selected arrival time on 2026-12-11.
- Deposit-sender phone number — an independently configurable admin option. When enabled, show the field and require it; when disabled, hide it for new requests.
- Transfer screenshot upload — a second, independent admin option. When enabled, show the upload field and require a valid image; when disabled, hide it for new requests.

The two evidence controls must be independent. The admin can enable either one, both, or turn both off. Changing a setting applies only to new requests; it must not erase or retroactively change evidence already submitted. The reservation record should snapshot which evidence fields were enabled when it was created.

The payer phone is the number used by the person who sent the deposit. It must not be mislabeled as the guest's own contact number. A separate guest contact number is not collected by default (confirmed 2026-12-11); do not add one without owner approval.

The owner has confirmed a flat, fixed deposit amount per reservation (not a per-person calculation). The manager sets and edits the amount in the admin panel. Currency is confirmed as EGP (2026-12-12); the amount itself is still unknown, so do not hardcode or publish a number.

### Deposit and transfer settings

- Receiving number supplied: `01039052308`.
- Transfer channels supplied: InstaPay and Vodafone Cash.
- Manager controls the fixed deposit amount.
- Admin should be able to configure the evidence fields independently: collect payer phone (on/off) and require transfer screenshot (on/off).
- Do not invent an amount or claim an automated payment confirmation.
- Before request submission, show the current deposit amount, currency (EGP), enabled payment channels, and applicable instructions.
- The exact order of transfer versus form submission remains open.

**Manual verification only in version one:**

- No automatic InstaPay or Vodafone Cash payment integration is assumed.
- The website must not claim a transfer succeeded.
- A reservation becomes confirmed only after an authorized manager checks the transfer and explicitly confirms it.
- The guest must see a clear pending message after submission, explaining that the request awaits deposit verification and manager confirmation.
- Admin actions must record who verified/confirmed and when.

Possible reservation states (final names can be refined):

`pending_verification` → `confirmed` / `rejected` / `cancelled` → `completed` / `no_show`

Do not show the public customer a false “confirmed” state just because the form was submitted.

## 6. Admin requirements

The protected admin panel should allow authorized staff to:

### Menu management
- Add, edit, reorder, publish/unpublish, and archive categories.
- Add, edit, reorder, publish/unpublish, mark unavailable, and archive menu items.
- Edit Arabic and English names/descriptions.
- Update prices and availability without a code deployment.
- Add/replace item images, with file validation and optimization.
- Configure approved labels/badges.

### Reservation management
- View incoming reservation requests.
- Filter by date and status.
- Open a request and review guest name, party size, arrival date/time (date field remains subject to owner confirmation), payer phone and transfer screenshot when those fields were enabled for that request, plus the chosen transfer channel.
- Mark the deposit as verified or rejected.
- Confirm or reject a reservation.
- Add private internal notes.
- Record the admin user and timestamp for deposit verification and status changes.
- Avoid accidental double confirmation or conflicting status changes.

### Business and booking settings
- Edit the flat deposit amount per reservation and deposit instructions.
- Independently enable/disable collection of the deposit-sender phone number and requirement to upload a transfer screenshot. When enabled, each field is required for new requests; when disabled, it is hidden for new requests.
- Manage which transfer methods are accepted.
- Manage the displayed receiving number only with appropriate permissions and audit logging.
- Edit opening hours, business phone numbers, address, map link, social links, and public copy.
- Manage reservation lead time, allowed slots, and any capacity rules once approved.

### GitHub project repository

At the beginning of the coding-agent workflow, create a **private** GitHub repository named `4you-cafe-restaurant` using the GitHub account already authenticated in the owner's VS Code environment. Check the active GitHub identity and existing remotes before creating anything. Never create a public repository unless the owner explicitly approves that change. Keep the brief and approved non-secret project documentation in the repository, but never commit `.env` files, tokens, credentials, private guest records, deposit screenshots, or local database data. See `07_GITHUB_REPOSITORY.md`.

### Staff access
- No public admin registration.
- At least one owner-level administrator.
- Number of staff/admin users and roles remain to be confirmed.
- Every privileged operation must be authorized on the server and protected by database policies.

## 7. Visual and motion principles

Use the reference research to propose original motion. Ideas worth evaluating:

- A short, lightweight logo/steam-inspired micro-animation (optional and never a loading gate).
- A restrained category-switch transition.
- Tactile press feedback on menu and reservation controls.
- Subtle reveal of section headings or item imagery.
- A considered language-switch transition that does not reset the guest's place in the menu.

Avoid:

- Full-screen preloader or forced intro.
- Autoplay background video.
- Heavy WebGL or 3D scenes unless evidence proves they are necessary and mobile-safe.
- Scroll hijacking or forced smooth scrolling.
- Large animations on every card.
- Motion that shifts prices or delays content.
- Unoptimized image galleries above the fold.

Prefer CSS and native browser capabilities for simple effects. Add a motion dependency only when the approved prototype justifies its bundle cost. Respect `prefers-reduced-motion`.

## 8. Content and assets required

- Menu source: current site data captured on 2026-12-11 (20 categories, 183 items); owner re-verification and item descriptions still required.
- Arabic and English item/category names (captured from the current site) and descriptions (not supplied by the source).
- Confirm current prices, sizes, add-ons, and availability rules.
- Food and drink photos owned by the business or licensed for use.
- Confirmed phone numbers and exact public address.
- Opening hours and weekly closure details.
- Social links and map pin.
- Reservation date collected; allowed arrival-time/slot rules still required.
- Party-size limits, opening hours, and booking cut-off.
- Deposit amount; transfer order; cancellation/refund policy (currency confirmed as EGP).
- Separate guest contact number: not collected by default. Payer phone and transfer screenshot are independently optional via admin-controlled toggles.
- Admin/staff accounts and role requirements.

## 9. Version-one success definition

A guest can open the website quickly on a phone, switch between Arabic and English, find menu items and prices, and submit a table reservation request with whichever evidence fields are enabled by management (payer phone, transfer screenshot, both, or neither). The guest understands that the reservation stays pending until a manager verifies the deposit and confirms it.

An authorized manager can update the menu, deposit amount, business settings, and reservation statuses without editing source code. Guest information and deposit details remain private.
