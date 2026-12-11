# 06 — Acceptance Criteria and Release Gates

## Gate 0 — Tooling ready

- [ ] Supported OS / environment detected.
- [ ] UI Clone Skills installed in a supported environment, or exact blocker documented.
- [ ] `ui-reverse-engineering`, `ui-capture`, and `visual-debug` are discoverable.
- [ ] Required dependencies are verified; no unnecessary duplicate installs.
- [ ] `research/TOOL_READINESS.md` exists.

## Gate 1 — Business discovery and references approved

- [ ] Confirmed facts are preserved in `OWNER_DECISIONS.md`.
- [ ] Remaining owner questions are answered or explicitly marked as assumptions.
- [ ] Business contact numbers and public address are verified.
- [ ] Flat deposit amount per reservation is admin-configurable; currency is confirmed.
- [ ] Payer-phone collection and transfer-screenshot upload are independent admin toggles, with required-field behavior and per-reservation setting snapshots.
- [ ] Transfer sequence is defined.
- [ ] Booking date/time rules, capacity, cancellation, and refund policies are defined.
- [ ] All supplied reference URLs are recorded and analyzed where accessible.
- [ ] Logo and old homepage are analyzed without treating the old design as a required template.
- [ ] At least three original visual directions are documented.
- [ ] Owner approves the design direction before production implementation.

## Gate 2 — Experience and architecture approved

- [ ] Arabic/English routing, default locale, translations, RTL/LTR, and fallback are defined.
- [ ] Menu data fields, prices, sizes, add-ons, and currency are defined.
- [ ] Guest booking form fields are defined; arrival-time selection is included, and reservation date requirement is explicitly confirmed.
- [ ] Payer phone and screenshot controls independently show/hide and validate fields for new reservations.
- [ ] Deposit settings and manual verification process are defined.
- [ ] Reservation statuses and admin workflow are defined.
- [ ] Availability/capacity behavior is defined.
- [ ] Staff access and roles are defined.
- [ ] Database model, RLS, server-side authorization, privacy, retention, and audit log are reviewed.
- [ ] Public and admin page maps are approved.

## Gate 3 — Prototype approved

- [ ] Mobile Arabic menu looks polished and reads naturally RTL.
- [ ] Mobile English menu reads naturally LTR.
- [ ] Language switch preserves context when practical.
- [ ] Menu categories and prices are quick to find.
- [ ] Reservation form has understandable field labels and validation.
- [ ] Deposit amount and recipient instructions are unambiguous.
- [ ] Pending state explicitly says request is not confirmed yet.
- [ ] Admin visual prototype covers menu management and reservation review.
- [ ] Motion is purposeful and can be disabled/reduced.
- [ ] Owner approves the prototype before the full functional build.

## Gate 4 — Functional implementation

- [ ] Public menu works without customer login.
- [ ] Admin login is protected server-side; no public admin registration.
- [ ] Admin can create/edit/reorder/publish/archive menu categories and items as agreed.
- [ ] Admin can edit Arabic and English content and prices.
- [ ] Admin can update the fixed deposit amount and booking settings according to role permissions.
- [ ] Admin can independently enable/disable payer-phone collection and screenshot upload requirement.
- [ ] When a toggle is off, its field is not collected for new reservations; existing reservations retain their original submitted evidence and settings snapshots.
- [ ] Screenshot uploads are validated server-side and stored privately; only authorized admins can view them.
- [ ] Guest can submit a reservation request with all required fields.
- [ ] Server validates all fields; browser validation is not the only validation.
- [ ] Deposit amount is snapshotted on each booking.
- [ ] Public request submission never sets the booking to confirmed.
- [ ] Admin can manually verify/reject deposit and explicitly confirm/reject a booking.
- [ ] Every sensitive status/setting change is authorized and audited.
- [ ] Public users cannot list, read, or mutate guest reservations.
- [ ] Public menu reflects approved admin changes without a code deployment.
- [ ] Uploads (if enabled) are validated and private; transfer screenshots are accessible only to authorized admins.
- [ ] No secret/service-role key reaches browser code or Git.

## Gate 5 — Mobile quality, accessibility, and performance

- [ ] Initial useful content appears without waiting for animation.
- [ ] Mobile category navigation is easy to operate with one thumb.
- [ ] Images are correctly sized, optimized, and lazy-loaded below the fold.
- [ ] Image dimensions/aspect ratios prevent layout shifts.
- [ ] No autoplay hero video, unnecessary WebGL, or blocking intro.
- [ ] Motion respects `prefers-reduced-motion`.
- [ ] Keyboard focus and semantic form controls are accessible.
- [ ] Arabic/English text, phone numbers, prices, and dates render correctly.
- [ ] Performance report records LCP, INP, CLS and test conditions.
- [ ] Target guide: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1; report lab and field evidence separately.

## Gate 6 — GitHub collaboration

- [ ] Private GitHub repository `4you-cafe-restaurant` is created in the account connected to VS Code, or an existing suitable remote is safely reused.
- [ ] The active GitHub identity and remote were verified before pushing.
- [ ] `.gitignore` excludes environment files, local databases, private captures/data, guest records, exports, and uploaded payment evidence.
- [ ] No credentials, `.env`, database dumps, private guest data, or transfer screenshots are committed.
- [ ] Initial branch is `main`; no force-push or destructive remote change was used.

## Gate 7 — Deployment and handover

- [ ] Owner approves production deployment.
- [ ] Vercel and database accounts are controlled by the business.
- [ ] Environment variables are configured securely.
- [ ] Database migrations and RLS policies are deployed and tested.
- [ ] Admin owner account and recovery procedure are documented.
- [ ] Backup/export and guest-data retention approach is documented.
- [ ] Custom domain, map link, and QR code (if needed) are configured with approval.
- [ ] Owner can update menu item, price, booking rules, and deposit amount without a developer.
- [ ] Manager can verify deposits and confirm bookings.
- [ ] Owner receives a concise admin handover guide.

## Stop conditions

Stop and report accurately if:

- A reference is inaccessible or blocks inspection.
- A required motion state cannot be observed.
- Deposit details or booking rules remain ambiguous.
- Admin authorization or RLS has not been tested.
- Production credentials are missing.
- Visual fidelity is claimed without comparison evidence.
- Performance claims lack recorded test conditions.
- Deployment has not actually been performed and verified.


## Context continuity and design-system gate

- [ ] Root `AGENTS.md` and `CLAUDE.md` point agents to the canonical rules.
- [ ] `PROJECT_STATE.md` reflects the actual phase, branch, commit, working tree, blockers, owner inputs, and exact next step.
- [ ] `WORK_LOG.md` contains meaningful actions, files, evidence, and failed attempts.
- [ ] `DECISION_LOG.md` records material technical/design decisions and their status.
- [ ] Every owner-provided reference has a report and evidence links under `research/references/`.
- [ ] Cross-reference synthesis explains what is borrowed as an abstract pattern and what is deliberately not copied.
- [ ] Design tokens, components, states, breakpoints, motion, RTL/LTR, accessibility, and performance rules are documented before production UI is scaled.
- [ ] A fresh agent can resume by reading the repo docs without asking the owner to repeat confirmed facts.
