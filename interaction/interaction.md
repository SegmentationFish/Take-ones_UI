# Interaction, click targets, and states

Interaction quality is mostly invisible: generous targets, honest affordances, every state designed, and native behavior respected.

## Targets and affordance

- **Hit areas.** Touch targets are at least 44×44px; pointer targets are at least 24×24px and should be 32–40px for comfortable desktop use. The clickable area is the full hit box, not the visible glyph: pad small icons and compact controls until the box meets the minimum. Keep at least 8px between adjacent targets.
- **Whole-surface click.** Rows, list items, and navigation entries are clickable across their full width; a card is clickable only when it has one destination or action, and it must look clickable.
- **Icon-only controls.** Give them a 32–40px hit box, an accessible name, and a tooltip. Never make a critical action available only as a tiny glyph. Never let a tiny visual close button have a tiny hit target.
- **Affordance matches reality.** Anything that looks clickable is clickable; anything clickable looks interactive through cursor, hover, boundary, or label. A surface that is sometimes a link and sometimes not is a lie.
- **One primary action.** Secondary actions are quieter by fill, weight, and placement, not by shrinking below usability. Destructive actions look destructive and sit apart from the primary.

## States and feedback

- **State coverage.** Every interactive element has default, hover, active, focus-visible, disabled, and where relevant loading and selected states. Every async region has loading, empty, error, and success states. Every list handles one item, many items, and extremely long content.
- **Focus is sacred.** Focus-visible shows a 2px ring with 2–3px offset and at least 3:1 contrast against adjacent colors. Never remove the outline without a replacement. Focus order follows visual order; focus traps exist only inside modals; Escape closes overlays and returns focus to the trigger.
- **Hover is a hint, not a door.** Everything revealed by hover is reachable by keyboard and touch. Nothing moves under the cursor, reorders on focus, or appears above the element being clicked.
- **Feedback and loading.** Under 100ms feels instant; under 300ms feels responsive; over 1s needs visible progress; over 10s runs in the background with a way to leave. Use skeletons for content and inline progress for actions. Keep the trigger's width and original label visible beside a spinner — never replace its label with "Loading". Optimistic updates reconcile with the server and roll back visibly or offer undo on failure.
- **No dead ends.** Every error, empty, success, and completion state offers the next step, recovery, or exit.
- **Tooltips and disclosure.** Delay the first tooltip in a group briefly, then show peers instantly. Tooltips never hold the only copy of required information. Options that open a follow-up dialog end with an ellipsis; loading states also end with an ellipsis.

## Native behavior

- **Native controls and keyboard.** Enter submits from a single-line input; Ctrl/Cmd+Enter submits from a multiline field; Space toggles; Escape cancels overlays; links navigate and support modifier-click; buttons act. Never block paste. Never let a click-only handler stand in for a native control; never put click handlers on non-interactive elements without keyboard behavior and semantics.
- **Touch and drag.** Suppress double-tap zoom on controls, contain overscroll inside modals and drawers, disable selection and set dragged items inert during drag, and provide tap and keyboard alternatives for drag, swipe, pinch, and path gestures.
- **URL and focus state.** In web apps, reflect filters, tabs, pagination, sorting, and expanded panels in the URL so refresh, sharing, and Back/Forward work; Back restores scroll position. Autofocus a single primary input on desktop, never on mobile, and never steal focus while typing.
- **Media behavior.** Information-bearing media needs captions, transcripts, or descriptions and keyboard-operable controls; decorative media is hidden from assistive tech. Prefer muted inline video over animated image formats and provide a still fallback.
