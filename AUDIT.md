# 4YOU — Migration Audit (Phase 1)

**Date:** 2026-12-13
**Brief applied:** `MIGRATION.md`
**Scope of this document:** audit only. No migration code has been written, no framework installed, and no branch created. Phase 2 starts only after owner approval.

---

## 1. What the project actually is today

`MIGRATION.md` assumes an existing application with routes, API calls, auth flows and a database. This repository does **not** contain one yet. What exists is a hand-authored, local design prototype for the approved “Gold Hour” direction:

| Area | Reality |
|---|---|
| Frontend | 4 static HTML files, one shared CSS bundle, two vanilla JS files |
| Framework | None |
| Package manager | None — no `package.json`, lockfile, lint, test or build command |
| Backend | None |
| Database | None |
| API contracts | None |
| Auth | None |
| Env vars | None |
| Hosting | Static Vercel preview (`4you-cafe-restaurant.vercel.app`), recorded in `PROJECT_STATE.md` |
| Menu data | `content/menu.json` (source) and a deployment copy at `prototype/content/menu.json` |

Consequence: the migration is **not** a like-for-like port of a running production app. It is the promotion of a validated prototype into a typed, componentised application, while the real backend (bookings, deposit verification, admin auth) is still unbuilt and unapproved. The parity checklist below therefore protects prototype behaviour, not production behaviour.

---

## 2. Page and route inventory

| # | Route (static file) | Page | Purpose | Primary interactive surface |
|---|---|---|---|---|
| 1 | `/prototype/index.html` | Home | Brand entry, six signature dishes, story, inline quick-booking, location | Quick-booking form, language switch, mobile nav |
| 2 | `/prototype/menu.html` | Menu | Full bilingual menu, search, category filtering | Search input, category chips, language switch |
| 3 | `/prototype/reserve.html` | Reserve | Full reservation request, deposit instructions, live summary, result panel | Multi-field form, conditional evidence fields, file upload, summary, result |
| 4 | `/prototype/admin.html` | Admin demo | Local-only settings and demo reservation inbox | Item price/image editing, site title/background, deposit amount, evidence toggles, request status, reset |

There is no router, no 404 page, no redirect map, no auth guard and no server route. `admin.html` uses `<meta name="robots" content="noindex,nofollow">` but has no access control.

Footer links also target `CREDITS.md`, which is served as plain text/Markdown rather than a styled page.

---

## 3. Component inventory

| Component | Where | Notes |
|---|---|---|
| Skip link | All pages | Targets `#main` |
| Site header | All pages | Logo, 3 nav links + CTA, language switch, mobile toggle |
| Mobile nav drawer | All pages | Same `#site-nav`, toggled by `aria-expanded`; `visibility` + opacity transition |
| Language switch | All pages | Rewrites text, placeholders, `aria-label`s, `<html lang>` and `dir` |
| Hero | Home | Copy, two CTAs, arch-framed image, floating stat badge |
| Signature grid | Home | 6 dishes, star motif, price + category |
| Story block | Home | Arch image, copy, 183/20 stats, link |
| Reserve band | Home | Copy + 4-column quick-booking form (`date`, `time`, `party`, submit) |
| Visit block | Home | Address, directions link, reservation-policy card |
| Map block | **Missing** | Owner requested a live Google Map above the footer |
| Footer | All pages | Medallion, tagline, nav, credits, prototype note |
| Page hero | Menu, Reserve | Eyebrow, `h1`, lede |
| Menu toolbar | Menu | Search, live count, horizontally scrollable category rail |
| Menu section | Menu | Rendered from JSON; 20 sections, 183 items |
| Menu item | Menu | Name (AR/EN), price, optional image from admin override |
| Reservation form | Reserve | 7+ fields, conditional payer phone / transfer proof, notes |
| Deposit card | Reserve | Amount, payer number, instructions, admin tag |
| Summary panel | Reserve | Live date/time/party/name/notes recap, hidden until core fields exist |
| Result panel | Reserve | Request id, status, copy, “new request” reset |
| Admin rail | Admin | In-page anchors to 4 editor sections |
| Item editor | Admin | Search, paginated list (40 at a time), price input, image upload (≤400 KB) |
| Site editor | Admin | Home title, background URL or upload, preview |
| Deposit editor | Admin | Amount, payer-phone toggle, transfer-proof toggle |
| Reservation inbox | Admin | Demo requests, confirm/reject actions, proof preview |
| Motion primitives | All pages | `.reveal` scroll reveal, scroll progress bar, header scrolled state, view transitions, hover/press states |

No component library, no design-system package and no shared templating: header/footer markup is duplicated in each HTML file.

---

## 4. Feature inventory

### 4.1 Bilingual Arabic/English (global)
- Arabic is the default, regardless of browser language.
- Choice persists in `localStorage["4you-lang"]` as `"en"` or `"ar"`.
- Switching updates `<html lang>` and `dir`, every `[data-i18n]`, `[data-i18n-placeholder]`, `[data-i18n-aria]`, `[data-i18n-alt]`, price currency label (“جنيه” / “EGP”), document title and the language button label.
- Party sizes use Arabic plural forms (1, 2, 3–10) and English singular/plural.
- Menu data carries both `nameAr` and `nameEn`; categories likewise.

### 4.2 Menu
- Fetches `../content/menu.json` once, caches the promise.
- Renders 20 category sections and 183 items.
- Search filters by Arabic name, English name, category name, and price string; empty state shown when nothing matches.
- Category chip filters; clicking a chip clears an active search, re-renders, then scrolls to the section.
- Live count text uses Arabic/English item-count grammar.
- Admin price/image overrides are merged in from `localStorage`.
- Category chips are `aria-pressed`; the menu count is `aria-live="polite"`.

### 4.3 Reservation request
- Home quick form: `date`, `time`, `party`; on submit writes a draft to `sessionStorage["4you-booking"]` and navigates to `reserve.html`.
- Reserve form pre-fills from that draft; date minimum is today.
- Time options: 12:00–23:00 on the hour and half hour (23 slots) plus placeholder.
- Party options: 1–10 plus placeholder.
- Optional payer phone and transfer-proof fields are shown/hidden from admin settings; `required` is toggled with them.
- Live summary appears once date, time and party are all set.
- Submit validates, creates a local request object (`id`, fields, `deposit`, `status: "pending_verification"`, `createdAt`), stores it in `localStorage["4you-demo-reservations-v1"]`, shows the result panel, moves focus to it.
- No network request, no email, no WhatsApp, no payment. Copy states this is a local demo.
- “New request” clears the draft, resets the form, returns focus to the date field.

### 4.4 Admin demo
- All state in `localStorage["4you-prototype-settings-v1"]`: `items`, `site`, `deposit`, `reservationOptions`.
- Price edits and uploaded images (data URLs, ≤400 KB) show on the menu page.
- Home title/background overrides apply on the home page.
- Deposit amount and the two evidence toggles apply on the reserve page.
- Reservation inbox reads the demo reservations key and can set `confirmed` / `rejected` locally.
- “Reset” clears local demo data.
- No authentication, no server, no audit trail.

### 4.5 Motion and interaction (current)
- `.reveal` fade/translate on intersection, staggered by `--i`.
- Header scroll-progress line and `is-scrolled` state.
- Cross-document view transitions (`@view-transition`) with reduced-motion override.
- Hover lift on buttons, press scale, arrow nudge, card hover states.
- All programmatic scrolling respects `prefers-reduced-motion`.
- **Known defect:** hero copy/media and the home quick-booking form are `.reveal` elements, so they sit at `opacity: 0` until the observer fires; the quick-booking controls are absent from visibility-based accessibility snapshots and are focusable while invisible. This must be fixed before the motion system is considered done.

---

## 5. Network calls and third-party integrations

| Call | Type | Required? | Notes |
|---|---|---|---|
| `fetch("../content/menu.json")` | Same-origin static file | Yes | Fails under `file://`; an HTTP server is required |
| Google Fonts CSS (`Amiri`, `Cormorant Garamond`, `IBM Plex Sans Arabic`, `Manrope`) | Third-party stylesheet | Yes | Render-blocking; licensing must be verified |
| Unsplash photography (bundled locally) | Asset source | Yes | Credits in `prototype/CREDITS.md`; licence review still open |
| Vercel static hosting | Platform | Preview only | No server functions currently used |
| Google Maps embed | Third-party iframe | **To add** | Owner-supplied embed URL + `maps.app.goo.gl` short link |
| Google Analytics / Tag Manager | — | None | No analytics installed |
| Payment gateway | — | None | Deposit is manual bank transfer |
| Messaging / email | — | None | Confirmation is manual |
| Auth provider | — | None | Admin is unauthenticated |

No API keys, tokens or secrets are present in the repository.

---

## 6. State and storage

| Key | Storage | Shape | Written by | Read by |
|---|---|---|---|---|
| `4you-lang` | `localStorage` | `"ar"` \| `"en"` | Language switch | All pages |
| `4you-booking` | `sessionStorage` | `{date, time, party}` | Home quick form | Reserve page |
| `4you-demo-reservations-v1` | `localStorage` | Array of request objects | Reserve submit, admin status actions | Reserve, admin |
| `4you-prototype-settings-v1` | `localStorage` | `{items, site, deposit, reservationOptions}` | Admin editors | All public pages |

All keys are prototype-scoped (`v1`) and must be preserved during migration unless the owner approves a reset.

Transient UI state: nav open/closed, active menu category, search query, summary visibility, result visibility, admin pagination. None of it is persisted.

---

## 7. Environment and build

- No `.env`, no `.env.example`, no environment variables.
- No build step. `prototype/README.md` documents `python -m http.server 4173` from the repo root.
- Baseline verification today: browser QA at 1440/390/320 px, `node --check` on both JS files, Lighthouse on all three public pages, manual Impeccable-style review. The Impeccable CLI is not installed in this workspace (only `.impeccable/config.json` exists), so no detector run is claimed.
- `prototype/assets/css/tokens.css` and `prototype/content/menu.json` are deployment copies of `docs/design-system/tokens/tokens.css` and `content/menu.json`; they must be kept in sync manually.
- Git: `main` tracks `4you` (`Bavleyhesham8/4you-cafe-restaurant`); legacy `origin` is broken.

---

## 8. Defects and risks found during the audit

These are reported, **not silently fixed**, per the migration golden rule. Items marked “prototype fix approved” are handled separately in the prototype improvement pass, not as part of the migration.

1. **Reveal hides above-the-fold and focusable content.** `.hero-copy`, `.hero-media` and `.booking-bar` are `.reveal`; until observed they are `opacity: 0`. Automated accessibility snapshots omit the three quick-booking fields, and keyboard focus can land on invisible controls. *(Prototype fix approved by owner’s motion request.)*
2. **Admin is not protected.** `admin.html` is `noindex` but publicly reachable and can edit local settings. Acceptable for a demo, not for production.
3. **Sensitive numbers are displayed.** The deposit card shows a payer number and the brief holds business numbers that are not approved for publication.
4. **Menu data is fetched client-side.** Good for a prototype, weak for SEO and first paint in production.
5. **Duplicated markup and CSS.** Header/footer repeat per page; `app.css` contains a second, minified style block after the main rules, including overrides that supersede earlier declarations.
6. **Two token/menu copies.** Root sources and `prototype/` copies can drift.
7. **No tests, lint, type checking or CI.**
8. **Language state is per-page DOM rewriting.** It works, but it is fragile and cannot be shared cleanly with a component tree without a store.
9. **No error state for a failed menu fetch** beyond a console error and an empty menu.
10. **Deposit amount and business rules remain unconfirmed.** The UI must keep saying “manual review” and must not invent an amount.
11. **Image and font licences are unverified.**
12. **`CREDITS.md` is linked as a page but rendered as raw text.**

### Post-audit verification (2026-12-13, prototype only)

The owner's map and motion request authorized fixes in the static prototype; the migration itself
is still untouched.

- Defect 1 is fixed: the hero is transform-only, and focus reveals any hidden `.reveal` panel.
- A new defect was found during verification: at ≤900 px the deposit card became
  `position: static`, letting its absolutely positioned image layer cover the reservation form.
  Fixed by keeping the card `position: relative`.
- The language switch failed WCAG 2.5.3 label-in-name; its accessible name now includes `EN` /
  `عربي`.
- Cross-document view transitions were briefly removed on a wrong suspicion, then restored and
  verified against the fixed form (no wash, no stuck overlay).
- Lighthouse on home, menu, and reserve: accessibility 100, best practices 100, SEO 100, zero
  flagged failures.
- Impeccable CLI is not installed in this workspace, so no detector run is claimed.

---

## 9. Framework decision

**Recommendation: Next.js (App Router) + TypeScript `strict` + Tailwind CSS + Motion + GSAP/ScrollTrigger.**

Why Next.js rather than the alternatives:

- The public site depends on organic search and fast first paint for a menu of 183 items. Static generation with per-page metadata is a direct win over a client-only React app.
- The product roadmap requires server-side work that does not exist yet: booking persistence, deposit-proof storage with authorization, admin authentication and image handling. Next.js Route Handlers keep that in one stack instead of adding a separate backend later.
- `next/image` gives AVIF/WebP, responsive sizes and intrinsic dimensions, which the mobile performance targets require.
- Vercel’s free Hobby tier covers the current static preview and this site’s scale.

Why not the others:

- **Vite + React** is client-only; SEO and LCP for a public menu would need extra work, and server routes would still be missing.
- **Astro + React islands** is attractive for a mostly static site, but every page here is interactive (global language switch, 183-item search, multi-step booking, admin editors). Most content would become one large React island per page, losing Astro’s main advantage while adding cross-island state complexity.

Cost check: Next.js, TypeScript, Tailwind, Motion and GSAP core + ScrollTrigger are free. GSAP Club plugins (SplitText, ScrollSmoother, etc.) are paid and will **not** be used.

---

## 10. Proposed migration plan

**Phase 2 — parity port (new branch `redesign`, old prototype kept runnable)**

1. Scaffold Next.js + TypeScript strict + Tailwind; port design tokens to CSS variables and Tailwind theme.
2. Create typed domain models: `MenuItem`, `MenuCategory`, `BookingDraft`, `ReservationRequest`, `SiteSettings`, `ReservationOptions`.
3. Build a `LanguageProvider` that reproduces `4you-lang`, `lang`/`dir`, and the existing string catalogue; no copy changes.
4. Port shared shell: header, nav drawer, language switch, footer, skip link, scroll progress.
5. Port Home, Menu, Reserve, then Admin demo. Keep every storage key and URL path.
6. Replace the client-side menu fetch with build-time JSON import while keeping the same data shape.
7. Add tests for: language persistence and `dir`, menu search/filter counts, booking draft hand-off, validation, conditional evidence fields, admin override application.
8. Build must pass after each page.

**Phase 3 — redesign and motion**

- Tokens first (colour, type, spacing, radius, motion), then primitives (button, input, select, chip, card, dialog, toast, empty/error).
- Hero entrance, scroll reveals, one or two pinned sections, light parallax, page transitions.
- Map section above the footer.
- Reduced motion and mobile-first at 360 px.

**Phase 4 — verification**

- Full parity checklist, Lighthouse mobile (≥90 perf, LCP <2.5 s, CLS <0.1, INP <200 ms), RTL/LTR screenshots at 1440/390/320, and a written before/after report.

---

## 11. Parity checklist

Each line must be verified in the migrated app before the prototype is retired.

### Routing and shell
- [ ] `/` renders Home; `/menu` renders Menu; `/reserve` renders Reserve; `/admin` renders Admin demo.
- [ ] Footer links, skip link and nav links resolve; current page is marked `aria-current="page"`.
- [ ] Mobile nav toggles, traps no focus, closes on navigation, and reports `aria-expanded`.
- [ ] Unknown route returns a branded 404.

### Language
- [ ] Default is Arabic with `lang="ar" dir="rtl"`.
- [ ] Switching to English sets `lang="en" dir="ltr"` and updates all copy, placeholders, `aria-label`s, `alt` text, titles and currency labels.
- [ ] Choice persists across reloads via `4you-lang`.
- [ ] Arabic plural forms for 1, 2, 3–10 are preserved.
- [ ] Layout has no horizontal overflow in either direction at 320 px.

### Menu
- [ ] 20 categories and 183 items render from the same JSON.
- [ ] Search matches Arabic name, English name, category and price; empty state appears for no matches.
- [ ] Category chip filters correctly, clears search, re-renders, then scrolls to the section.
- [ ] Count text is correct in both languages and is announced politely.
- [ ] Admin price and image overrides still apply.

### Booking
- [ ] Home quick form hands `{date, time, party}` to Reserve through `4you-booking`.
- [ ] Date minimum is today; 23 time slots; party 1–10.
- [ ] Summary appears only when date, time and party are set and updates live.
- [ ] Payer phone and transfer proof appear, become required, and hide according to settings.
- [ ] Submit creates a `pending_verification` request in `4you-demo-reservations-v1` and shows the result with focus moved to it.
- [ ] “New request” clears the draft, resets the form and focuses the date field.
- [ ] No automatic confirmation language anywhere.

### Admin demo
- [ ] Item search and “show more” pagination work.
- [ ] Price edit persists and appears on Menu.
- [ ] Image upload rejects non-images and files over 400 KB, and persists under the size limit.
- [ ] Home title/background overrides apply.
- [ ] Deposit amount and evidence toggles apply.
- [ ] Confirm/reject updates request status locally and is reflected in the inbox.
- [ ] Reset clears demo data.
- [ ] Admin remains `noindex`.

### Motion and accessibility
- [ ] Every interactive element has a visible `:focus-visible` state.
- [ ] Scroll reveals never hide above-the-fold content or focusable controls.
- [ ] Reduced motion disables reveals, parallax, pinning and view transitions.
- [ ] Animations use only `transform` and `opacity`; no layout shift.
- [ ] Colour contrast passes for text and controls in both themes.
- [ ] Map iframe has a title, is lazy-loaded and reserves its space.
- [ ] No console errors on any page.

### Build and performance
- [ ] `tsc --noEmit`, lint and production build pass.
- [ ] Lighthouse mobile ≥90 performance; LCP <2.5 s; CLS <0.1; INP <200 ms.
- [ ] Images served as AVIF/WebP with dimensions.
- [ ] GSAP is loaded only on pages/sections that need scroll storytelling.

---

## 12. Visual direction proposal

The owner already approved “Gold Hour”. The migration should **port and formalise**, not redesign from zero:

- **Palette:** cream canvas `#F7F1E7`, deep espresso/black surfaces, antique-gold accent, warm off-white text. Semantic tokens only.
- **Type:** Amiri for Arabic display, Cormorant Garamond for Latin display, IBM Plex Sans Arabic / Manrope for UI. Keep the existing scale.
- **Signature motifs:** four-point star, arch frame, hairline gold rules, oversized translucent “4”.
- **Layout:** generous negative space, asymmetric hero, framed photography, editorial section heads.
- **Motion language:** slow, restrained, gold-line reveals; 180–320 ms UI transitions; 600–800 ms entrance reveals; parallax limited to ±24 px; no bounce, no spin, no scroll hijacking.
- **Map:** a framed, full-width map above the footer with a floating address/directions card; lazy iframe; no custom pin artwork that implies a false location.

---

## 13. Assumptions and open inputs

Still required from the owner before production:

1. Deposit amount and whether it is fixed or per-party-size.
2. Opening hours, real bookable slots, capacity and lead time.
3. Cancellation/refund policy and late-arrival rule.
4. Admin roles, authentication method and who may confirm bookings.
5. Notification channel for new requests (email, WhatsApp, dashboard only).
6. Approved public business phone(s) and the receiving number for transfers.
7. Final menu source of truth and image rights.
8. Production hosting/domain approval.

Until these arrive, the migrated app must keep the prototype’s honest “manual review / local demo” language.

---

## 14. Approval gate

Phase 1 ends here.

- No migration code has been written.
- No `redesign` branch exists.
- No dependencies have been installed.
- The existing prototype remains the runnable reference.

**Owner approval received 2026-12-13:** Phase 2 may start. The Next.js stack recommendation, parity checklist, and visual direction are accepted.

Before scaffolding, one prototype review issue is being closed: the open-nav “Book a table” CTA had ~1.6:1 contrast and the deployed preview was stale. The CTA is fixed locally (10.49:1); local page links are cache-busted. Phase 2 begins on branch `redesign` with the old prototype kept runnable, once the owner confirms the corrected local build or approves a preview redeploy.
