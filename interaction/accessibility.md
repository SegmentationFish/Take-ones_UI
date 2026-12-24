# Accessibility — the non-negotiable floor

Accessibility is not a review phase; it is part of every decision from structure to motion. These rules apply to every web, desktop, mobile, and document deliverable.

## Semantics and structure

- **Semantics first.** Use real semantic elements and native controls: buttons are buttons, links navigate, inputs have labels, headings outline the content, landmarks divide the page. Add ARIA only when no native element expresses the role, state, or relationship.
- **Accessible names.** Every control has a programmatic name. Icon-only controls get an accessible label plus a visible tooltip. Decorative imagery is hidden from assistive tech; meaningful images have concise alt text. Set the page language.
- **Structure.** One top-level heading per page with ordered headings; labels on regions; a skip-to-content link on pages with repeated navigation; anchor targets with enough scroll margin that sticky chrome does not cover them; page title matches the current screen.

## Perception

- **Color and contrast.** Meet the contrast minimums in `foundations/color-and-contrast.md`; never use color alone; ensure focus indicators, selection, and charts are distinguishable without hue.
- **Resize and reflow.** At 200% zoom and 320px width, content stays readable and operable without two-dimensional page scrolling, clipped text, or overlapping controls. Support increased text spacing and text resize without loss of content.

## Operability

- **Keyboard complete.** Every feature works from the keyboard alone. Tab visits interactive elements in visual order; focus is always visible and unobscured; sticky headers, banners, footers, and overlays never cover the focused element; focus is never trapped outside a dialog; shortcuts do not hijack assistive or browser keys.
- **Dialogs and overlays.** Use the dialog role and modal state, label by the visible title, move focus inside on open, trap focus while open, close on Escape, return focus to the trigger, contain overscroll, and keep the background inert.
- **Targets and gestures.** Meet the hit-area minimums from `interaction/interaction.md`; keep targets apart; provide single-pointer alternatives for every path, multitouch, or motion gesture.

## Forms and feedback

- **Forms.** Every field has a persistent visible label — never a placeholder as the sole label — and the label is clickable or shares one hit target with its control. Keep submit enabled until submission begins; validate on submit and blur, not by blocking typing; move focus to the first invalid field on submit; associate errors with fields, describe the cause in text, and preserve values. Set meaningful names, autocomplete, input type, and input mode; disable spellcheck for emails, codes, and usernames. Mark required fields once, in text, not color-only.
- **Dynamic feedback.** Announce async status, validation, and toast messages through polite live regions without stealing focus. Expose busy, loading, selected, expanded, and disabled states programmatically. Do not rely on visual-only indicators.

## Motion, media, and cognition

- **Motion and media.** Respect reduced-motion; provide pause/stop/hide for auto-moving content; no flashing above three times per second; captions and transcripts for information-bearing audio/video; keyboard-operable media controls.
- **Cognitive access.** Plain language, one concept per term, visible labels, consistent navigation, clear errors, and generous time limits. Never expire a dialog while it is being read without warning and a way to extend. Do not rely on memory across steps when the needed context can stay visible.
- **Verify with tools and people.** Walk the keyboard path, check computed contrast in both themes, test with a screen reader over the main flow, and inspect at 200% zoom. Automated checks catch some issues; judgement and real use catch the rest.
