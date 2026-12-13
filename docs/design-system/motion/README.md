# Motion — 4YOU Prototype

Motion should support recognition and feedback while keeping menu content immediately readable.
The existing reveal tokens in `docs/design-system/tokens/tokens.css` are the timing source of
truth. Do not add an animation dependency for the prototype.

## Patterns in use

| Pattern | Trigger and purpose | Treatment | Reduced motion |
|---|---|---|---|
| Home/section reveal | First scroll into view; establish reading hierarchy | Existing opacity + small vertical offset using the token duration/easing | Remove movement and expose content immediately |
| Menu image | Pointer hover on fine-pointer devices; subtle tactile response | Existing image scale transition, short and bounded | No scale transition |
| Menu item price/name | Pointer hover; indicate the item under the pointer | Color/underline feedback; no layout movement | Keep the state feedback, no movement |
| Admin editor row | Hover; identify the focused row | Border/background color only | Unchanged, no motion |
| Wallpaper update | Admin save; update page atmosphere | Immediate image swap; no crossfade because background-image is not interpolable | Same |
| Form controls/buttons | Focus, hover, and press; confirm interaction | Existing explicit property transitions | Keep visible focus and state colors |
| Landing sections | First scroll into view; preserve continuity between story, menu, booking, and visit | Existing reveal observer: tokenized opacity plus 12px reveal offset and per-group stagger | Content is immediately visible with no offset |
| Primary landing actions | Fine-pointer hover/press; provide tactile feedback and show action priority | 1–2px translate with existing fast duration/easing; no continuous animation | No movement; retain color/focus feedback |
| Section heading accent | Heading enters view; reinforce the editorial section hierarchy | Gold rule reveals once with scaleX using the base duration | Rule appears immediately |
| Scroll position | User scrolls; show progress through the current page | A 2px gold line on the sticky header follows scroll progress via a passive, requestAnimationFrame-throttled listener | Progress indicator remains functional and non-animated |
| Hero entrance | Page load, above the fold; establish hierarchy without delaying copy | Transform-only rise (14px, 680ms) staggered by 40ms; no opacity and no observer dependency | Animation disabled by the global reduced-motion override; copy is visible immediately |
| Photo parallax | Photo enters the viewport on desktop; add depth to story and reserve-band imagery | CSS scroll-driven `animation-timeline: view()`, translateY −16px to +16px with a 1.04 scale; transform only | Disabled entirely; static images |
| Signature spotlight | Pointer moves over a signature card on fine pointers; tactile discovery | Radial gold light follows `--spot-x`/`--spot-y`; one rAF per frame; card lifts 3px | Suppressed on touch, coarse pointers, and reduced motion |
| Map section | First scroll into view; introduce the location block | Standard reveal plus the framed map's static gold border; iframe stays lazy | Content immediately visible |
| Page navigation | Browser supports cross-document View Transitions; preserve continuity between public routes | Old page lifts/fades by 4px, new page enters by 7px over 180–260ms | Near-instant route change |

## Rules

- Keep frequent interactions immediate. Do not animate every row when search rerenders a list.
- Gate hover movement under `(hover: hover) and (pointer: fine)`.
- Honor `prefers-reduced-motion` on all movement and reveals.
- Use `transform` and `opacity` for movement. Avoid layout animation, scroll hijacking, long
  sequences, or a blocking intro.
- Keep menu prices and booking controls stable while they are being read or used.
- Do not put above-the-fold content behind a scroll reveal; hero entrance is transform-only.
- Parallax is progressive CSS, not a scroll listener: unsupported browsers show a static photo,
  and reduced motion removes the animation. Do not add a JavaScript parallax fallback.
- Keep `transform` off the containing block of fixed/sticky UI. The deposit-card bug (2026-12-13)
  showed how a `position: static` card lets its absolutely positioned image layer cover the form.
- Cross-document view transitions are progressive; keep them short and verify form-heavy routes.
  A washed-out new page must be diagnosed in the new page's stacking/positioning before blaming
  the transition.
- Revisit the perceived wallpaper change in a browser; if abrupt, use a two-layer opacity swap
  only when it can be implemented without shifting layout.

## Evidence and review

The UI UX Pro Max motion guidance returned subtle scroll reveals, reduced-motion support, and
limiting simultaneous animation to a small number of elements. Emil Kowalski's local `animate`
and `review-animations` guidance was applied: motion must have a purpose, use the smallest
effective technique, and avoid animating high-frequency list updates.

Browser review was completed on 2026-12-13:

- 1440px desktop: hero, map grid, parallax (`ViewTimeline` reported as `running` for
  `.story-media img`), and spotlight (`--spot-x`, `::before` opacity `1`) all verified.
- 390px and 320px: no horizontal overflow, map iframe resizes (327px square, then 257px), map copy
  translates to English with `dir="ltr"`, and the reservation flow completes with focus moved to
  the result panel.
- Lighthouse on home, menu, and reserve: accessibility 100, best practices 100, SEO 100, zero
  flagged failures.
- Reduced-motion CSS was reviewed but not runtime-emulated; the browser tool exposes no media
  emulation. Manual OS-level verification remains. `prefers-reduced-motion` sets all animations and
  transitions to 0.01ms, forces `.reveal` visible, removes parallax/spotlight, and keeps route
  transitions near-instant.
