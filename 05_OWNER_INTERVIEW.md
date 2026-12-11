# 05 — Owner Interview and Decision Capture

## Facts already supplied — do not ask again

- Brand: **4YOU Cafe & Restaurant**.
- The owner supplied the official logo and a screenshot of the old homepage; see `assets/`.
- One branch for now.
- Customer-facing site must support Arabic and English with a language switch.
- Visual direction: Premium / Luxury, modern, and creatively distinctive.
- Guests browse the menu and can request a table reservation.
- Reservation details confirmed: guest name, party size, and guest-selected arrival time. Reservation date still needs explicit confirmation.
- Deposit is a flat fixed amount per reservation, set by management.
- Payer-phone collection and transfer screenshot upload are two independent admin toggles. If enabled, each field appears and is required for new requests; either, both, or neither can be enabled.
- Guest transfers the deposit through InstaPay or Vodafone Cash to `01039052308`.
- A manager reviews the deposit and confirms the reservation from the admin panel.
- Admin staff should be able to manage site content, menu/prices, and reservation records.
- Address supplied: `4st Shebin, Salah El Din Square, Heliopolis`.
- Business-contact digits supplied as one continuous string: `0120445558401002041538`. It likely consists of `01204455584` + `01002041538`, but this split has not been confirmed.

## Interview round 1 — Remaining booking essentials

The owner has already answered the deposit amount and evidence questions. **Do not ask them again.** Confirmed:
- Guest chooses an arrival time.
- Deposit is one flat fixed amount per reservation, controlled by management in admin.
- Payer-phone collection and transfer screenshot upload are two independent admin toggles. If enabled, each field is visible and required for new requests; either, both, or neither can be enabled.

Ask only unresolved details, in small conversational batches:

1. **Reservation date and guest contact:** Should the guest choose a calendar date as well as an arrival time? Do you need a separate guest contact number, or is the payer's phone enough when that option is enabled?
2. **Transfer sequence:** Should the guest transfer before submitting the request, or submit first and transfer after seeing the instructions?
3. **Availability:** Should guests choose from manager-defined available time slots/capacity, or request any arrival time and wait for manual review?

In a later turn, ask about opening hours, weekly closing day, booking duration, party-size limits, cut-off/lead time, late arrival, cancellation, and refund policy.

## Interview round 2 — Confirm supplied contact information

Ask the owner to confirm:

- Does `0120445558401002041538` mean two public business numbers: `01204455584` and `01002041538`?
- Which number should be primary on the website?
- Is `01039052308` the correct receiving number for both InstaPay and Vodafone Cash?
- What currency should the flat deposit amount use? Do not assume EGP until confirmed.
- Should guests see both methods as available at all times, or should the manager enable/disable each method in admin?
- Confirm exact English address spelling, map pin, and whether the public address should appear exactly as supplied.

Do not reformat or publish uncertain numbers until confirmed.

## Interview round 3 — Menu and content

- Is there an existing menu in Excel, PDF, photos, or another website?
- What are the real menu categories and item data?
- Are prices in EGP? Are prices tax-inclusive?
- Do items have sizes, variants, add-ons, or different prices?
- Must each category and item have Arabic and English content?
- Which language should open by default? Proposed default: Arabic.
- Does the owner have original food photography? If not, use neutral placeholders in the prototype only.
- Are there dietary/allergen labels or sold-out states?

## Interview round 4 — Admin and notifications

- How many staff members need access?
- Are all staff equal, or are separate owner/manager roles required?
- Which settings can staff edit: deposit amount, receiving phone, contact numbers, opening hours, address, public copy, and social links?
- Should the admin see a calendar, list, or both?
- Should managers receive an email/WhatsApp notification for a new booking?
- Should the guest receive confirmation by WhatsApp, SMS, email, or only an on-screen reference/status?
- Must the admin be able to export reservations?
- How long should guest booking records be retained?

## Interview round 5 — Launch and operations

- Which social links should appear?
- Is the address/map pin correct and ready to publish?
- Is there a custom domain already?
- Who owns the Vercel and Supabase accounts?
- Is the launch intended to stay within free tiers initially, or is a modest monthly budget acceptable?
- Is there a target launch date?
- Does the owner want a QR code for tables / printed menus?

## Decision recording

Update `OWNER_DECISIONS.md` immediately after each owner answer. Use:

```markdown
| Date | Topic | Decision | Status | Notes / impact |
|---|---|---|---|---|
| YYYY-MM-DD | Booking deposit | Flat fixed amount per reservation | Confirmed | Editable by owner in admin; currency must be confirmed separately |
| YYYY-MM-DD | Evidence collection | Payer-phone field and transfer screenshot are separate admin toggles | Confirmed | Enabled fields are required for new requests; settings are snapshotted per request |
```

Use only three statuses:
- **Confirmed** — explicitly stated by owner.
- **Proposed** — sensible default awaiting approval.
- **Open** — decision still missing.

Never silently turn a guess into a confirmed decision.
