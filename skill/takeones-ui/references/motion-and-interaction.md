# Motion and interaction

Motion exists to orient, confirm, and explain change. If it only decorates, delete it.

## Rules

- **One signature moment.** Persuade/Experience at impact 2–3: one signature moment plus at most one supporting detail. Operate/Read at impact 0–1: feedback only. Do not run the same fade-up on every section.
- **From a visible default.** Content must be visible without JavaScript; animate it *in*, never hide it by default and depend on a script to reveal it.
- **Fast and interruptible.** UI feedback 120–200ms; overlays 200–300ms. Users can act mid-animation; never block input.
- **Directional.** New content enters from where it logically comes from (menus from their trigger, drawers from their edge). Exit reverses the entrance.
- **Animate transform and opacity.** Blur, `backdrop-filter`, `clip-path`, mask, and shadow are allowed when they stay smooth. Avoid animating width, height, top, left, or margin; use FLIP or transform for layout changes.
- **No cartoon bounce** in product UI. Use ease-out; reserve subtle springs for direct manipulation (drag, swipe).
- **Reduced motion is a requirement.** Remove parallax, stagger, and auto-movement; keep short opacity changes; nothing may become hidden or unusable.

## Expressive motion (impact 2–3)

- One signature moment per page; it must express the product, not decorate it.
- Never animate high-frequency actions; the moment must not delay a task.
- 60fps target; one WebGL canvas maximum; poster or static fallback; pause offscreen; cap DPR at 2.
- No scroll-jacking, blocking intro, or autoplay sound.
- Reduced motion gets the static composition; content stays visible.
- Full rules: `high-tech-expression.md`.

## Timing

| Interaction | Duration | Easing |
|---|---|---|
| Hover / color shift | 80–120ms | ease-out |
| Press | 80–100ms | ease-out |
| Tooltip | 120–160ms | ease-out |
| Toggle, checkbox | 150–200ms | ease-out |
| Dropdown, popover, menu | 150–200ms | ease-out |
| Modal | 200–300ms | ease-out in, ease-in out |
| Drawer, sheet | 250–350ms | ease-out |
| Page / route transition | 250–400ms | ease-in-out |
| Skeleton shimmer cycle | 1.2–1.6s | linear |
| List item stagger | 20–40ms per item, max 8 | ease-out |

Longer than 400ms needs a reason (cinematic Experience surface). Shorter than 80ms is imperceptible and wastes code.

## Easing tokens

```css
:root {
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);   /* entrances, hovers */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);        /* exits */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);/* movement both ends */
  --duration-fast: 120ms;
  --duration-base: 200ms;
  --duration-slow: 320ms;
}
```

- Entrances use ease-out: fast start, soft landing.
- Exits use ease-in: the element leaves decisively.
- Avoid linear except for continuous progress/shimmer.
- Very large movements may use slightly longer durations; small movements should stay quick.

## Choreography

- A modal: backdrop fades 160ms, panel enters 220ms with 8px rise + scale 0.98 → 1. Total under 300ms.
- A menu: scale 0.96 → 1 + 4px rise, 150ms, transform-origin at the trigger.
- A page: content fades/slides 8–16px; do not zoom the whole viewport.
- Lists: stagger only on first reveal, 20–40ms, cap at 8 items; never stagger on every re-render.
- Hero: one entrance (headline, then supporting copy, then CTA), total ≤600ms. Do not animate every element independently for 2 seconds.
- Loading → content: crossfade 120–160ms; avoid layout shift.

## What not to animate

- Layout properties (`width`, `height`, `top`, `left`, `margin`) on every frame.
- Large blurs, shadows, or filters on long lists.
- Infinite decorative loops that compete with content.
- Scroll-jacking, forced smooth scroll, long parallax sections.
- Auto-playing carousels; if unavoidable, pause on hover/focus and provide controls.
- Text resizing or letter-spacing effects on hover.
- Success confetti for routine saves.

## Scroll and reveal

- At most one reveal pattern per page; threshold 10–20%; 12–20px rise + fade, 200–300ms.
- Never hide content behind scroll listeners; `IntersectionObserver` adds a class; the default state is visible.
- Sticky headers: shrink max 20% on scroll; no jump.
- Keep scroll position on back navigation; move focus to the new heading on route change.

## Micro-interactions

- Button press: 1px translate or darker fill, 80ms. No scale below 0.96.
- Toggle: thumb 150–200ms, track color shifts simultaneously.
- Checkbox: check draw 150ms or a simple fade; no elastic overshoot.
- Copy: icon swaps to check for 1.5s, with an `aria-live` confirmation.
- Row hover: background tint 80ms; actions can fade in at 120ms but must also be visible on focus.
- Drag: item lifts (shadow + 1.01 scale), drop target highlights; return animation ≤200ms.

## Feedback timing

- <100ms: no indicator needed.
- 100–300ms: instant-feeling; a subtle inline state is enough.
- 300ms–1s: show a spinner or skeleton.
- >1s: show progress or a determinate bar; allow cancel for long tasks.
- >10s: move to background, notify on completion.

Skeletons should match final layout. Do not show a spinner for less than ~300ms — it flashes.

## Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- Remove parallax, auto-advancing carousels, and staggered reveals.
- Replace movement with a short opacity change or an instant state change.
- Confirm that no content is hidden when animation is disabled.
- On desktop, follow the OS "reduce motion" setting in QML/Win32 as well.

## Desktop motion

- QML: `Behavior on color { ColorAnimation { duration: 120 } }`, `NumberAnimation { duration: 160; easing.type: Easing.OutCubic }`.
- No web-style bouncy springs or long hero entrances in an operating desktop app.
- Do not animate window resize or native chrome; let the compositor handle it.
- Effects (blur/shadow) must be disabled on low-end GPUs or when the OS requests reduced effects.
