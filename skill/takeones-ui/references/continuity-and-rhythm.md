# Continuity and rhythm

Two layers, one document. The first is **UI motion** — the feedback that makes an interface feel responsive. The second is **continuity** — what makes a sequence of beats read as one take instead of a slideshow.

Feedback keeps a UI usable. Continuity is what makes it remembered. They are different jobs, with different rules, and a surface almost never needs both at full strength.

**Motion exists to orient, confirm, and explain change. If it only decorates, delete it.**

Read this with `high-tech-expression.md` open: expression is bounded by impact level, and motion is where most over-expression happens.

---

# Part 1 — UI motion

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

---

# Part 2 — Continuity

Part 1 makes each beat acceptable. Part 2 makes the sequence hold.

## The failure this fixes

Most motion an agent produces is **loose**: title card, fade, UI shot, fade, feature card, fade, logo. Each shot can look fine on its own and the whole still reads as a slideshow, because **scenes replace each other** instead of becoming each other.

The diagnosis is not "the beats are bad". It is "nothing connects them". So the thing to design is not the beat — it is the **boundary between beats**.

At every boundary, something on screen must **survive and visibly become the next beat**:

- a prompt bar **opens into** the app window; the window **reflows into** the phone
- a bar **collapses into a line**; the line **shoots across** and **becomes the first grid line** of the next section
- a card **grows into** the page; a stage **opens from** the character
- the camera **pushes through** a card until it *is* the next scene
- at the end the cast **folds into** the lockup; a cursor **writes the name** in one stroke

## The four rules

### 1. Carry

Every boundary names what survives it, before any code is written. In the beat sheet, one line per boundary:

```
02 → 03   the input bar collapses to a 2px rule and becomes the table's top border
```

If you cannot write that line, the boundary is a cut. Two adjacent beats with no carry is a slideshow, no matter how good each beat is.

Carry wants to be **visible**: the carried object should be identifiable on both sides of the boundary — same hue, same edge, same weight, transforming. Invisible carry (two things that both happen to be white) does not count.

### 2. One camera

Not one camera per scene cut together. **One continuous viewpoint** for the whole sequence:

- follows the subject **a beat ahead** of it moving
- **whips** toward where the next thing will land, before it lands
- floats like a hand-held operator; shakes when something hits
- then **holds dead still** — rests are what make the moves land

A camera that reframes on every beat becomes a metronome. Rest duration is not padding; it is the thing the moves are measured against.

### 3. Rhythm: variation by at least 4×

Uniform cadence — every beat the same length — is the single clearest tell of machine assembly, and it survives even when every individual beat is good.

Write a beat sheet before composing. Column for duration, column for the carry, and check the arithmetic:

| Beat | Duration | Carry across the boundary |
|---|---|---|
| 01 | 2.4s | — (opening rest) |
| 02 | 0.6s | the bar's left edge lifts into the headline's baseline |
| 03 | 1.6s | the headline compresses into the sidebar's header |
| 04 | 0.4s | the sidebar's rule whips across and becomes the chart's axis |
| 05 | 3.2s | — (closing rest) |

2.4 / 0.6 = 4×. 3.2 / 0.4 = 8×. The long beats carry stillness; the short beats are where things change.

Two further checks: **stillness must exist** — a sequence with no rest reads as noise regardless of the rhythm; and **nothing may leave the frame unintentionally** — a subject that exits mid-beat without a carry behind it is a dropped handoff.

### 4. Continuity is scored, not felt

Count what crossed each boundary and give the sequence a carry score. A sequence whose beats replace each other scores **0.00**, no matter how good each beat looks isolated.

Published numbers from onetake's own case notes, as calibration for how harsh the judgement is:

| Version | Rhythm | Carry score | Verdict |
|---|---|---|---|
| launch film v1 | perfect | 0.00 | rejected — still a slideshow |
| same film v2 | — | 0.40 | rejected |
| same film v3 | — | 0.75 | accepted — every beat grows out of the last |
| onetake launch film | — | 0.83 | accepted |

The same oracle rejects uniform cadence, no stillness, clipped audio, fast moves with no motion blur, and a subject that leaves the frame.

Score by asking, per boundary: did something cross, was it visible, did it *become* the next beat or merely sit next to it? Three yes = 1, two = 0.5, otherwise 0. Sum, divide by boundaries.

## The process

1. **Deconstruct the reference in numbers** — how much of it is still, where it cuts, how its moves ease. Not vibes. "Static 40%, cuts on the beat, 0.55 power-out on every entrance."
2. **Three concepts, pick one.** Each concept is one sentence about the *picture*: "one dot becomes everything", "one zoom through scale", "one bar becomes every surface". Not three stories told with the same cards.
3. **Beat sheet for rhythm and carry.** Shot lengths vary ≥4×; every boundary names what survives it.
4. **Compose, then render.** Build the whole sequence as a function of time, not as a stack of independent scene animations. `window.__seek(t)` should reproduce any frame exactly — if it can't, the animation is stateful and will drift.
5. **Verify, then show a human.** Score the carry, check the cadence, confirm rests exist, check reduced motion.

## Where continuity belongs

| Surface | Continuity |
|---|---|
| Impact 3 Showcase | The whole sequence. This is the signature moment |
| Impact 2 Signature | One sequence: onboarding, launch, a success path, a command palette opening |
| Impact 1 Refined | Micro-carry only: a card that expands into a detail view, a row that becomes a panel |
| Impact 0 Quiet | None. Users want instant, interruptible feedback — a performance here is a liability |

Continuity is expensive in attention. Spend it where the surface is meant to be remembered, never on a task path someone walks ten times a day.

## Motion in the browser: constraints

- **Deterministic beats stateful.** Drive the sequence from a single time value. Pause, seek, and reduced-motion fallback all get easier, and the result is reproducible.
- **One continuous camera, one transform chain.** Nested transforms on every element make carry impossible to reason about. Move a container, not each child.
- **Motion blur is a cost, not a default.** It reads as "finished" for fast moves but multiplies capture cost; never let it cover up bad easing.
- **Sound is placed from events.** If the sequence has any, derive it from what actually happened on screen rather than adding tracks.
- **Reduced motion gets the still composition**, not a broken one: the sequence's key frames, or the final state, with content fully visible.

## Demo

`examples/motion/one-take.html` — a dependency-free 20-second sequence that follows these rules: five beats, shot lengths varying 8×, a carried object across every boundary, one camera, two resting beats. Open it, watch it, then read the beat sheet annotated in the source. Add `?t=12.4` to jump to a time and confirm the frame is identical every load.

## Applying this to interface UI

The rules transfer to product surfaces more directly than they look:

- **Route transitions** — carry a shared element across the route change (a list row's thumbnail becomes the detail header) rather than fading the whole viewport.
- **Expand / collapse** — the collapsed row and the expanded panel share their first line; the camera does not move, the container grows.
- **Onboarding** — a beat sheet, not five identical slides. One thing carries from step to step and is visibly the reason the step advanced.
- **Command palette** — opens from the trigger's position, holds still while typing (no idle motion), carries the selected row into the result.
- **Empty → filled** — the empty state's illustration becomes the loading skeleton's anchor, which becomes the first row. Not three unrelated screens.

Every one of these is still bound by Part 1: under 400ms, interruptible, transform/opacity, reduced motion honored.

---

## Sources

Adapted from [onetake](https://github.com/feitangyuan/onetake) — its one-take film protocol, carry scoring, and rhythm rules. The UI motion layer in Part 1 predates that adaptation and follows the same craft floor as the rest of this skill.
