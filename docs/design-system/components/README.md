# Components — Prototype Inventory

This inventory describes patterns in the static local prototype. These are not production
components or a component library. Keep semantics, responsive behavior, and Arabic RTL / English
LTR support aligned when the prototype is rebuilt on the approved production stack.

## Current reusable patterns

- Brand/header: logo lockup, language switch, primary navigation, mobile menu.
- Menu: category navigation, section heading, illustrated menu row, price display, search, and
  empty/error states. Each item currently has a category-level stock-photo placeholder; the admin
  concept can replace it with an item-specific upload.
- Reservation: date/time selection, party size stepper, guest details form, deposit
  instructions, evidence upload/toggle fields, review/submit, pending confirmation state.
- Feedback: inline validation, alert/banner, toast, dialog (used sparingly), skeleton/loading.
- Admin prototype: local menu search/editor, price input, image upload, homepage appearance
  fields, deposit input, status feedback, and reset confirmation. This is browser-local only;
  production reservation inbox, authentication, role permissions, storage, and audit/history do
  not exist yet.

Each component entry must include anatomy, variants, responsive behavior, RTL behavior, and
states (default, hover, focus-visible, active, disabled, loading, error). Reuse before adding
a new pattern.
