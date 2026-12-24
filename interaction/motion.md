# Motion design

Motion exists to orient, confirm, explain change, direct attention, and express character. If it only decorates, remove it.

## Purpose and restraint

- **Motion must do one of five jobs.** Orient (where did this come from), confirm (the action happened), explain (how state changed), direct attention (one important change), or express character (brand tone). If it does none, delete it.
- **One signature moment per surface.** Spend boldness once: one orchestrated entrance, one meaningful transition, or one expressive interaction. Everything else stays quiet feedback.
- **High-frequency actions stay instant.** Saves, toggles, row hovers, typing, and navigation feedback should feel immediate and not cinematic.
- **Respect attention.** No autoplaying decorative loops that compete with content, no forced intro, no scroll-jacking, no blocking overlays. Motion should never delay a task.

## Timing, easing, and physics

- **Duration by change.** UI feedback 80–200ms; menus, tooltips, and small state shifts 120–200ms; modals and drawers 200–300ms; page transitions 250–400ms; longer than 400ms needs a cinematic or storytelling reason. Small moves are quick; large distances may run slightly longer.
- **Easing by direction.** Entrances and appearing elements use ease-out (fast start, soft landing); exits use ease-in (decisive departure); movement between two positions uses ease-in-out; continuous progress and shimmer use linear. Avoid linear for spatial movement.
- **Origin and continuity.** New content enters from where it logically comes from: menus from their trigger, drawers from their edge, expanding panels from the control that opened them. Exit reverses entrance. Set transform origin where the motion should physically start.
- **Mass and speed.** Small lightweight controls move faster than large panels. Big surfaces slide subtly; tiny controls move crisply. Never give a toggle the timing of a billboard.
- **Springs are for direct manipulation.** Use bounce or spring only for dragged, swiped, or physics-driven elements, never for routine interface feedback. Product UI stays composed.
- **Stagger sparingly.** Stagger list items or headline lines only on first reveal, 20–40ms per item, capped around eight; never stagger every re-render or hover.

## Choreography

- **Enter–exit pairing.** Every entrance has a matching exit; every expanded state has a collapse. Animate transform and opacity; avoid layout properties, width, height, top, left, and margin.
- **Choreograph by hierarchy.** Primary change moves first and most; supporting elements follow with smaller amplitude or slight delay; background stays still. Total entrance under roughly 600–800ms.
- **Shared elements.** When an item becomes a detail view, the shared element or its position continues between states so the user understands the relationship. Preserve scroll and focus context where possible.
- **Loading to content.** Use skeletons that match final layout; crossfade to content; avoid spinner flashes by delaying short spinners and keeping them visible long enough to register.
- **Micro-interactions.** Button press shifts 1px or darkens over about 80–120ms; toggle thumb travels 150–200ms while track color changes together; checkbox check draws or fades quickly; copy confirmation swaps icon for about 1.5 seconds; row hover tints subtly and never reflows.
- **Kinetic typography and graphic motion.** Time text to reading speed, reveal by meaning, hold key lines long enough to read, keep captions and safe zones for social formats, loop seamlessly, and make the story understandable muted. Sound is optional, never required to understand.
- **Reduced motion.** Remove parallax, auto-movement, and stagger; replace movement with short opacity or instant state changes; keep all content visible and functional.

## Performance and access

- Prefer CSS transitions; for scripted motion, batch reads and writes, avoid layout thrash, and keep animations on compositor-friendly properties. Cap concurrent effects; do not animate large blurs, heavy shadows, or filters over lists.
- Animations must be interruptible: user input during motion is accepted, not queued behind it. Never animate layout properties or use `transition: all`.
- Autoplaying motion longer than about five seconds alongside content needs pause, stop, or hide controls. No flashing above three times per second. Autoplay sound is always wrong outside explicit media playback.
- Test under mid/high loads and on low-end devices; 60fps is the target, and reduced motion is a required path, not a fallback.
