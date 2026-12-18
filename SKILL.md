---
name: takeones-ui
description: A self-contained design, UX, and accessibility guide for building, restyling, and reviewing web and desktop interfaces. Use for any UI task — pages, app shells, dashboards, settings, forms, tables, dialogs, components — including layout, typesetting, font and size selection, whitespace, information density, cohesion, click targets, interaction states, destructive-action confirmations, keyboard and screen-reader access. Applies to HTML/CSS, React/Tailwind, Qt/QML, and Win32/WPF.
---

# Takeone's UI — Core Design Guide

This file is the whole skill. It contains rules, not examples. Follow the rules by reasoning from the user's brief and content; do not imitate a stock look. Every rule may be broken only when the user's brief explicitly demands it.

## 1. How to design

Work in this order: understand → decide → structure → tokenize → build → state → verify.

1. **Understand the surface.** Identify who uses it, what single task they came to finish, where they are when they use it, the platform, and the target window sizes. Classify the surface: Persuade (someone decides), Operate (someone completes a task), Read (someone understands), Experience (someone is inside the work).
2. **Respect authority.** An explicit user brief beats your taste. An existing brand, screenshot, or design system beats your defaults. Existing behavior and copy stay unless the task includes changing them. When the request is to improve an existing UI, refine it and preserve its identity; only a request to redesign replaces the visual world.
3. **Choose one direction.** Pick one clear visual direction and one accent color. Do not blend directions. For task surfaces (Operate, Read), prioritize precision, calm, and speed over expression. For marketing and showcase surfaces, allow one memorable signature element and no more.
4. **Write the visual contract before code.** State in plain language: direction, surface mode, palette roles, type families and roles, spacing scale, radius scale, border-versus-shadow choice, density, the one accent, the single signature element if any, and what is explicitly banned on this project.
5. **Structure first, decoration last.** List every screen region and its single job. If a region has two jobs, split it. If a screen has two primary tasks, split it into two screens or demote one task visibly.
6. **Build with real content.** Use the longest realistic labels and real data shapes. Never ship placeholder text, invented metrics, fake testimonials, or fake product screenshots.
7. **Finish every state before polishing.** Default, hover, active, focus-visible, disabled, loading, selected, empty, error, and success where they can occur.
8. **Verify against the rules.** Inspect rendered output at desktop and mobile widths in both light and dark themes, walk the keyboard path, and fix failures in one batch.

## 2. Core do and do not

**Do:**
- Give every view one job, one focal point, and at most one primary action.
- Rank content by importance and put the single most important thing in the most prominent position: first in reading order, inside the first viewport, at the top hierarchy step, with the strongest contrast and the most isolation.
- Give each purpose exactly one element on a screen; if two elements do the same job, keep one.
- Use spacing, size, weight, and contrast for hierarchy; use borders, fills, shadows, and motion only when they carry meaning.
- Define design tokens for color, type, space, radius, shadow, motion, and hit sizes; use only tokens in components.
- Leave generous whitespace and split crowded content into more menus or more screens.
- Make every interactive element obviously interactive, with a generous click area and visible states.
- Make layouts, copy, and behavior consistent across every screen.
- Verify with keyboard, screen reader semantics, contrast checks, zoom, and real device widths.

**Do not:**
- Do not repeat the same element, action, data, heading, status, or message in more than one place on one screen.
- Do not bury the primary task or key content below decoration, a large hero, or the fold.
- Do not compress type, padding, or gaps to fit more content onto one page.
- Do not invent a new visual style per section; one accent, one icon family, one radius language, one spacing rhythm.
- Do not style a component differently in two places without a stated role difference.
- Do not use color as the only carrier of meaning, state, or emphasis.
- Do not hide required information behind hover, ellipsis, tooltips, or an "Advanced" group.
- Do not use decoration to compensate for weak hierarchy.
- Do not ship any component without its interactive states.

## 3. Layout and composition

- **Spacing scale.** Use a 4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Keep every margin, padding, and gap on this scale except optical corrections of 1–2px.
- **Grid.** Desktop uses a 12-column grid with 24px gutters and 24–48px page margins; mobile uses 4 columns with 16px gutters and 16–20px margins. Content max-width: 680–760px for prose, 480–560px for forms, 1120–1280px for marketing, 1280–1440px for app content.
- **Alignment.** Every element aligns to another element or to a grid line. Keep text left-aligned; align parallel edges so left and right content boundaries are equal. Do not mix centered and left-aligned content in the same section without a functional reason.
- **Hierarchy tools, strongest first.** Size, weight, color contrast, space and proximity, alignment, then borders/fills/shadows. If hierarchy depends on decoration, rebuild it.
- **Three levels per screen.** Primary content, supporting content, metadata. Use at most three to four visible type sizes; if a fifth appears, fix the hierarchy instead.
- **One focal point per viewport.** The eye must land on the task first. Two competing focal points cancel each other.
- **Rank importance before placement.** Before laying out a screen, list its content in strict importance order: the primary task or decision, supporting facts, then metadata. The first item takes the most prominent slot. The primary slot is the first position in the reading order — the top of the main content area for left-to-right reading — inside the first viewport, not below a decorative hero or banner. Mobile carries the same ranking in its first screen.
- **Prominence comes from position, size, contrast, and surrounding space — never from decoration.** The most important element gets the largest hierarchy step, the strongest contrast, and the most isolation; the least important gets the quietest treatment. Never give two elements the same top prominence. If everything is emphasized, nothing is.
- **No duplicate elements.** Each purpose appears once per screen: one primary action, one link per destination, one heading per topic, one copy of any statistic or message, one search field, one navigation for the same destination. If the same button, card, heading, stat, or notice appears twice, delete one or merge them — the first occurrence wins. If two regions carry the same information, keep it where the user acts on it and remove the other.
- **Duplication exceptions.** Repeated content units are legitimate when each has distinct data: table rows, list items, collection cards, gallery items, calendar cells, and option groups. Global chrome may repeat across routes, but within one screen it must not repeat the same destination or action. Even repeated units must not repeat the same action or the same label to mean the same thing.
- **Place primary actions consistently.** Keep the primary action in one predictable slot per screen type — the end of the task path, or the page header's action area — and never duplicate it at the top and bottom of the same view.
- **Keep the frame predictable.** Respect safe-area insets on mobile, balance icon-and-text lockups optically, fix overflow instead of hiding it, and check narrow, laptop, and ultra-wide widths so the ranking survives reflow.
- **Proximity encodes grouping.** Space inside a group must be clearly smaller than space between groups — at least a 2× difference. Put more space above a heading than below it so the heading binds to its content. Container padding must be at least the gap between its children.
- **Whitespace before borders.** If adding space separates two groups clearly, remove the divider. Use a divider only when space alone cannot express the grouping.
- **Section rhythm.** Alternate density, alignment, or content type between consecutive sections; never repeat the same block layout more than twice in a row. Alternate section padding on marketing pages: 64–128px desktop, 40–64px mobile, up to 160–192px for generous marketing layouts.
- **Responsive.** Reflow, never shrink. Stack columns, collapse navigation into a drawer or bottom bar, turn wide tables into cards or contained horizontal scroll with a sticky key column. Breakpoints to test: 390, 768, 1024, 1280, 1440. Never allow page-level horizontal scroll at 320px; never clip or overlap text at any width.
- **Sticky elements.** At most two sticky layers per page (header plus one toolbar or filter). More than that steals the viewport.
- **Desktop layouts.** Use native window chrome, real menus, real shortcuts, and denser metrics than web: body 13–14px, controls 28–36px high, table rows 32–40px. Follow platform conventions before brand expression. Respect high-DPI scaling at 125%, 150%, and 200%.

## 4. Typography

### 4.1 Choosing typefaces

- Use at most two font families per project; one is usually better. Pair only when the contrast of roles is obvious: a distinctive display face with a neutral UI sans, or a UI sans with a mono used strictly for code, data, and measurement.
- Product UI uses a neutral, highly legible sans — the OS interface font or a well-drawn grotesque. Do not use a decorative face for controls, labels, tables, or body copy.
- A distinctive display face is appropriate only for marketing headlines, brand moments, or auth/splash surfaces, and only at large sizes. Never use a system display font such as Impact or Arial Black as a brand voice.
- Serif faces work for editorial display or long-form reading, not for small UI labels or dense controls.
- Monospace is for code, identifiers, numbers in tables, timestamps, and keyboard shortcuts. Never use monospace as a costume for "technical".
- For Chinese text, use a CJK-capable family with true weights. Order the font stack Latin-first, then CJK, then generic fallback. Never apply faux bold or faux italic to CJK; never use negative letter-spacing on CJK; avoid weights below 400 for CJK body text.
- Self-host fonts and subset them. Load at most two families and four weights on first paint. Use font-display swap, preload the above-the-fold face, and provide metric-matched fallbacks to prevent layout shift. Do not load a multi-megabyte CJK family for a few labels.
- Use tabular numerals in tables, metrics, timers, and counters; use proportional figures in prose.

### 4.2 Choosing font sizes

- Build a type scale with a ratio of 1.2–1.333 for product UI and 1.333–1.5 for marketing. Every size on a screen must come from that scale; no arbitrary sizes like 13px on a 16px base unless the scale defines it.
- Maximum four visible sizes per screen; three is typical. If headings differ by less than 1.25×, they will read as the same level — merge them or increase the jump.
- Body text: 15–17px on web, 13–14px on desktop apps. Never use 12px for reading text, form values, or essential labels. Mobile inputs must be at least 16px to prevent zoom on focus.
- Secondary text and captions: 12–13px. Metadata and overlines: 11–12px, never essential. Display headlines: desktop marketing may reach 36–72px and never exceed 96px; app surfaces reduce display sizes by roughly 20–35% and must never show a giant marketing hero.
- Line height: 1.5–1.7 for body; 1.7–1.8 for CJK body; 1.05–1.25 for display; 1.3–1.45 for UI labels, buttons, and table cells.
- Measure: 60–75 characters per line for prose, 35–50 for sidebars, no fixed limit for tables. Do not center paragraphs longer than two lines.
- Weights: two is enough (regular plus semibold); three maximum. Emphasize with weight, size, or contrast before color.
- Letter-spacing: slightly negative for large display sizes, zero for body and UI, slightly positive for short uppercase labels only. Never stretch letter-spacing to fake emphasis.
- Avoid pure black text on pure white and avoid light gray body text. Use a near-black ink and a tinted off-white surface that still passes contrast.

### 4.3 Type behavior

- Buttons and labels use sentence case, verb-first, and one term per concept.
- Numbers in tables right-align; text left-aligns. Align decimals. Use thousands separators and consistent units.
- Links are underlined or otherwise unmistakable without color alone; give underlines a visible offset and thickness.
- Truncation is a last resort: wrap first, allow expansion second, and never truncate the only label of a control.

## 5. Cohesion — how to make a design feel intentional rather than abrupt

- **Tokens are the contract.** Color, spacing, radius, typography, shadow, hit sizes, and motion durations exist as named roles and are used everywhere. A raw hex value, a one-off 7px margin, or a stray 13px size is a defect.
- **One accent.** Reserve the accent for primary actions, links, selection, focus, and at most one data series — roughly 10% of the visual area. Never use it as a large background. Semantic colors for success, warning, and danger are separate from the accent and appear only when they mean something.
- **Tinted neutrals.** Tint neutrals 2–6% toward the brand hue so surfaces feel related. Build light and dark as two real palettes; do not invert colors. In dark mode surfaces get lighter with elevation, text is near-white rather than pure white, borders are faint light lines, and the accent is lightened and slightly desaturated.
- **One surface strategy.** Choose tonal surfaces, hairline borders, or shadows as the main separation method and use it consistently. Do not stack a strong border and a strong shadow on the same surface. Keep at most two elevation levels above the page; reserve shadows for floating elements such as menus, popovers, and modals.
- **One radius language.** Pick two or three radius steps and keep them. Controls use the smaller step, cards the middle step, overlays the larger step. A nested child radius must be smaller than its parent radius by the padding or become square. Do not mix sharp and heavily rounded shapes without a role distinction.
- **Gradual hierarchy.** Adjacent hierarchy levels should step size, weight, and contrast by clear but plausible amounts. Do not place a 12px light-gray caption next to a 32px black headline in the same group; use intermediate levels so the jump reads as a system, not an accident.
- **Consistent icon language.** One open-license SVG family, one stroke width, one set of sizes (16, 20, 24), inheriting text color. Never mix filled and outlined styles arbitrarily; never use emoji or Unicode glyphs as icons.
- **Transitions between states.** Hover and active states shift tone, contrast, or elevation in the same direction across all components, with the same duration class. A hover state must not move layout, resize text, or shift neighbors. Focus rings, selection colors, and disabled opacity behave identically everywhere.
- **Transitions between regions.** Sections and screens share page margins, heading alignment, and spacing rhythm. Changing background tone or density between sections is fine; changing type scale, radius, or accent family mid-page is not.
- **Optical care.** Text needs less padding than boxes; buttons need more horizontal than vertical padding; icons often need a 1px optical shift. Fix optical imbalance with small corrections, not by changing the system. Balance icon-and-text lockups by weight, size, and spacing, and adjust ±1px where perception beats geometry.
- **One instance per meaning.** Each label, icon, badge, divider, and callout carries its meaning once per screen. Repeating the same motif to "tie things together" weakens hierarchy and looks machine-generated; let alignment and spacing do the connecting.
- **Derive distinctiveness from the subject.** When the brief leaves aesthetics open, take the visual direction from the product's subject, audience, and material rather than from a generic taste preset. Do not default to a warm cream background with a high-contrast serif and terracotta accent, near-black with an acid-green accent, dense broadsheet rules and columns, or the uniform rounded card kit with one radius and soft shadow on everything. Any of those is valid when the brief asks for it or the subject clearly earns it; none is a neutral default.
- **States get stronger, not flatter.** Hover, active, and focus states should increase contrast or shift toward the accent or deeper tone; they must never reduce legibility.
- **Dark mode geometry.** In dark themes, tint borders, shadows, and secondary text toward the background hue rather than using neutral gray or pure black; darken with layered tone, not black drop shadows. Set the page's color scheme and theme color so native controls, scrollbars, and browser chrome follow the theme, and give native selects explicit colors. Avoid dark gradients that band.

## 6. Whitespace and information density

- **Whitespace is a feature, not leftover space.** Comfortable spacing is part of the product. Cramped screens are slower to scan and feel cheaper, not more efficient.
- **A page cannot hold too much.** Each screen carries one task and a few groups. If a screen has more than roughly seven primary choices, more than three competing actions, or needs scrolling to compare related decisions, split it.
- **Split before compressing.** When content does not fit, do not shrink fonts, tighten line-height, reduce hit areas, or remove whitespace. Add menu items, add a new menu, add tabs, or create another screen. Increasing the number of menus or pages is acceptable and preferred over crowding one page.
- **Navigation may grow in breadth, not in depth.** Top-level navigation can hold a grouped set of five to seven items; if there are more destinations, group them under clear menu labels or split into sections rather than dropping items. Keep navigation depth to two levels; use search, breadcrumbs, or wider layouts instead of a third level. Every navigation label must name the destination in the user's words, and the current location must be unmistakable.
- **Progressive disclosure.** Show what the common case needs; place rare options behind a clearly labeled "More options", overflow menu, or secondary step. Never hide a required field, a required action, or the primary path.
- **Chunking.** Group content into small meaningful sets (roughly four to seven items). Within a decision point, keep distinct options to about four; if there are more, group them under headings. Working memory holds about four things comfortably.
- **Density modes.** Choose comfortable or compact density for a whole region and keep it. Comfortable rows are 44–52px, compact rows 32–40px; comfortable controls 40px, compact 32px. Do not mix densities in one table or toolbar.
- **Breathing room defaults.** Card padding 20–32px; section padding 64–128px desktop and 40–64px mobile; page gutters 24–48px desktop and 16–20px mobile. Give the primary content more surrounding space than its supporting metadata.
- **Empty space has a job.** A large blank gap taller than half a viewport is usually a bug unless it is deliberate hero composition with a clear focal element. Use whitespace to group, separate, and pace — not simply to inflate page length.

## 7. Interaction, click targets, and states

- **Hit areas.** Touch targets are at least 44×44px; pointer targets are at least 24×24px and should be 32–40px for comfortable desktop use. The clickable area is the full hit box, not the visible glyph: pad small icons and text buttons until the hit box meets the minimum. Keep at least 8px between adjacent targets so they do not overlap.
- **Make the whole surface clickable when it is one action.** Rows, list items, and navigation entries should be clickable across their full width; a card may be clickable only when it has exactly one destination or action, and it must look clickable.
- **Icon-only controls.** They need a 32–40px hit box, an accessible name, and a tooltip. Never make a critical action available only as a tiny icon. Never make a tiny close button smaller than the hit minimum.
- **Affordance matches reality.** Anything that looks clickable must be clickable, and anything clickable must look clickable through cursor, hover, boundary, or label. A card that is sometimes a link and sometimes not is a lie.
- **One primary action per view.** Secondary actions are quieter by fill and weight, not by becoming tiny. Destructive actions look destructive, sit apart from the primary, and never occupy the primary's usual position.
- **State coverage.** Every interactive element has default, hover, active, focus-visible, disabled, and where relevant loading and selected states. Every async region has loading, empty, error, and success states. Every list handles one item, many items, and extremely long text.
- **Focus is sacred.** Focus-visible shows a 2px ring with 2–3px offset and at least 3:1 contrast against adjacent colors. Never remove the outline without a replacement. Focus order follows visual order. Focus traps exist only inside modals and are always escapable. Escape closes overlays and returns focus to the trigger.
- **Hover is a hint, not a door.** Everything revealed by hover must be reachable by keyboard and touch. Nothing may move under the cursor or reorder on focus. Actions should not appear above the element being clicked.
- **Loading and feedback.** Feedback under 100ms feels instant; under 300ms feels responsive; over 1s needs a progress indicator; over 10s should run in the background with a way to leave. Use skeletons for content areas and inline progress for actions; never use a fullscreen spinner for a partial update. Keep the trigger disabled while pending, preserve its width, and keep its original label visible next to the spinner — never replace the label with "Loading". Delay showing a spinner briefly and keep it visible long enough to avoid flicker. Optimistic updates must reconcile with the server and roll back visibly or offer undo on failure. No action may end in a dead end: every error, empty, or success state offers the next step or exit.
- **Native controls and keyboard.** Enter submits from a single-line input; Ctrl/Cmd+Enter submits from a multiline field; Space toggles controls; Escape cancels overlays; links navigate and support modifier-click and middle-click; buttons act. Never block paste in inputs or textareas. Never let a click-only handler stand in for a native control.
- **Tooltips and disclosure.** Delay the first tooltip in a group briefly, then show its peers instantly. Tooltips never hold the only copy of required information. Options that open a follow-up dialog end with an ellipsis; loading and processing labels also end with an ellipsis.
- **Touch and drag.** Suppress double-tap zoom on controls, contain overscroll inside modals and drawers, disable text selection and set dragged items inert during a drag, and provide tap and keyboard alternatives for every drag, swipe, pinch, or path gesture.
- **State lives in the URL.** In web apps, reflect filters, tabs, pagination, sorting, and expanded panels in the URL so refresh, sharing, and Back/Forward work; Back restores scroll position. Warn before leaving when there are unsaved changes. Autofocus a single primary input on desktop, never on mobile, and never steal focus while the user is typing.
- **Media behavior.** Information-bearing media needs captions, transcripts, or descriptions and keyboard-operable controls; decorative media is hidden from assistive technology. Prefer muted inline video over animated image formats and provide a still fallback.
- **Motion.** UI feedback lasts 120–200ms, overlays 200–300ms, and entrances use ease-out while exits use ease-in. Match easing to the kind of change — movement between two points uses ease-in-out, small state shifts use ease-out. Animate transform and opacity, not layout properties (`width`, `height`, `top`, `left`, `margin`). Never use `transition: all`; list the animated properties explicitly. Set the transform origin where the motion should physically start, and animate SVGs through a wrapper so transforms stay clean. Animations must be interruptible and input-driven. Autoplaying motion that lasts more than about five seconds beside content needs pause, stop, or hide controls. No bounce in product UI. Honor reduced-motion by removing parallax, stagger, and auto-movement while keeping all content visible and usable. At most one signature motion moment per surface, and never on a high-frequency action.

## 8. Destructive actions and confirmations

- **Undo before confirmation.** For reversible actions, act immediately and offer undo. Confirmation dialogs are for irreversible, high-impact, or hard-to-reverse actions.
- **How to confirm.** The dialog names the exact object and consequence, uses a verb-first destructive label rather than "OK" or "Yes", styles the destructive button as danger, and focuses the safe action by default. Escape cancels. Clicking the backdrop must not confirm a destructive action. Focus is trapped in the dialog and returns to the trigger afterward.
- **"Don't ask again" option.** When an action is confirmed repeatedly and the consequence is bounded and recoverable, place an unchecked checkbox beside the confirmation actions with a label that names the exact scope, such as not asking again when deleting items of this kind. It must be unchecked by default, persist the preference, apply only to the matching action class and context, never silently re-enable itself, and be reversible in settings. Do not offer "don't ask again" for irreversible data loss, account deletion, or bulk destructive operations — those keep a deliberate confirmation every time. The checkbox must be keyboard reachable with a visible label and its checked state visible without color.
- **Never clear user input on error.** Preserve everything typed. Show errors inline next to the cause with what happened, why, and the next step.
- **Avoid confirmation fatigue.** Do not confirm reversible actions, routine saves, or low-risk toggles. Do not use a modal for an inline edit, a single-field change, or a routine success message. A toast that names what happened is enough for success.
- **Dangerous affordances.** Destructive menu items are separated from normal items and marked with danger color and an icon or label. Never make a destructive action the default focused button. Give destructive actions undo where the platform allows.

## 9. Accessibility — the non-negotiable floor

- **Semantics first.** Use real semantic elements and native controls: buttons are buttons, links are links, inputs have labels, headings form a logical outline, and landmarks divide the page. Add ARIA only when no native element expresses the role, state, or relationship.
- **Accessible names.** Every control has a programmatic name. Icon-only controls get an accessible label plus a visible tooltip. Decorative imagery is hidden from assistive technology; meaningful images have concise alt text. Set the page language.
- **Contrast.** Text and placeholder text need at least 4.5:1 against their background; large text, icons, meaningful borders, and focus indicators need at least 3:1. Verify the worst-case backdrop for text on images, gradients, or translucent surfaces, and always provide a solid fallback. Test both light and dark themes.
- **Never color alone.** Pair color with text, icon, shape, underline, or position for errors, required fields, selection, status, links, and chart series.
- **Structure.** One top-level heading per page, with headings ordered so they outline the content. Provide a skip-to-content link on pages with repeated navigation, give anchor targets enough scroll margin that sticky headers do not cover them, and make the page title match the current screen.
- **Keyboard complete.** Every feature works with a keyboard alone. Tab reaches all interactive elements in visual order; Enter activates buttons and submits forms; Space toggles; Escape closes overlays; arrows move within composite widgets where expected. Focus is always visible, unobscured, and never shrinks when scrolling; sticky headers, banners, footers, and overlays never cover the focused element. Focus is never trapped outside a dialog. Provide a skip-to-content link on pages with repeated navigation.
- **Dialogs and overlays.** Mark dialogs with the dialog role and modal state, label them by their title, move focus inside on open, trap focus while open, close on Escape, and restore focus to the trigger on close. Do not use a modal for non-modal tasks. Contain overscroll inside open overlays and keep the page behind inert.
- **Forms.** Every field has a persistent visible label — never use a placeholder as the label — and the label is clickable or shares one hit target with its control, including checkboxes and radios. Keep the submit control enabled until submission starts; validate on submit, move focus to the first invalid field, and make errors programmatically associated with the field and described in text. Allow free text while typing and never block paste. Set meaningful field names, autocomplete, input type, and input mode; disable spellcheck for emails, codes, and usernames. Mark required fields once in the form header or label, not with a color-only asterisk. Preserve values on error, keep help text near its field, and warn before leaving with unsaved input.
- **Dynamic feedback.** Announce async status changes, errors, and toast messages through live regions without stealing focus. Expose loading and busy states programmatically. Do not rely on visual-only spinners.
- **Targets.** Meet the hit-area minimums above; never shrink an operant below 24×24px or place targets closer than 8px without spacing.
- **Motion and media.** Respect reduced-motion. Never autoplay sound or video; provide pause or stop for any moving, blinking, or auto-updating content; no flashing above three times per second. Caption video and provide transcripts or audio descriptions where media carries information, and keep media controls keyboard-operable; hide decorative media from assistive technology.
- **Zoom and reflow.** At 200% zoom and at 320px width, content must remain readable and operable without two-dimensional page scrolling, clipped text, or overlapping controls. Support increased text spacing without loss of content.
- **Consistency with assistive tech.** Status changes, selected states, expanded states, and disabled states must be exposed as states, not just visual styles. Verify with a keyboard walk and a screen-reader pass over the main flow.

## 10. UX fundamentals — obvious, forgiving, trustworthy

- **Answer three questions in two seconds.** Where am I, what can I do here, and what happens if I do it. If the screen cannot, fix structure and labels before styling.
- **Labels name outcomes.** Buttons say the result in the user's words — save changes, create project, delete three files — never OK, Submit, Confirm, or Yes. One verb per button. A dialog's buttons must still make sense with the title hidden. Use one language and one term per concept everywhere.
- **Errors say three things.** What happened, why if known, and what to do next — placed next to the cause. Never blame the user or expose internal names.
- **Empty states teach.** Say what belongs here, why it matters, and offer exactly one primary action. Never show a bare table with headers or the word "No data".
- **Ask once and prefill.** Never ask for the same information twice or in two places. Prefill what the system already knows. Choose safe, sensible defaults.
- **Never lose work.** Auto-save drafts where appropriate, warn on unsaved changes, and never destroy typed text when a dialog or error appears.
- **Make numbers explicit.** Show counts, progress, and steps in figures — results found, items done, steps remaining — rather than vague status words. Format dates, times, and numbers for the user's locale; use proper punctuation, the ellipsis character for pending states and follow-up options, and non-breaking spaces in units, shortcuts, and brand names.
- **Resilient content.** Design every text container for short, average, and very long user content: wrap, clamp, truncate with a way to read the full value, or scroll inside a controlled region; never let content break layout or clip with no recovery. Provide designed empty, sparse, dense, and error states. Balance headings so they do not leave one orphaned word.
- **One name through the whole flow.** The button, its loading state, its confirmation, and the resulting state use the same verb and noun — an action called "Publish" shows "Publishing…" while pending and "Published" when done. Never rename the same concept between screens, labels, and messages.
- **Errors do not apologize or blame.** Say what happened, why if known, and what to do next, in direct plain language. No filler, no jokes at the user's expense, no vague "Something went wrong" when a cause and fix are known.
- **Forms behave predictably.** Keep the submit control enabled until the request begins; validate on submit and on blur rather than blocking typing; place errors inline and focus the first invalid field; never clear input after an error; warn before leaving with unsaved changes; preserve typed values across re-renders and hydration.
- **Native behavior is part of UX.** Enter submits, Escape cancels, Tab moves forward, the back button works, Ctrl/Cmd+Z undoes, scrollbars scroll normally, selection and caret behave as expected. Do not break muscle memory.
- **Navigation orientation.** The active navigation item, the page title, and the breadcrumb for deeper pages agree with each other. Use the same title on the nav entry and the page it opens.
- **Disabled is explained.** Disable a control only when the reason is obvious; otherwise keep it enabled, validate on submit, or state the reason next to it. Never hide a control merely to indicate it is unavailable.
- **Progressive disclosure.** Common actions visible; rare actions in a clearly labeled overflow. Do not hide required fields or primary actions.

## 11. Color, surfaces, and icons

- Define semantic color roles — canvas, surface, raised surface, text, muted text, border, strong border, accent, accent hover, accent soft, on-accent, focus, danger, success, warning — and reference only roles in components.
- One accent, about 10% of the visible area, reserved for primary actions, links, active selection, focus, and at most one data series. Accent hover and active states shift the same hue; they never introduce a second accent.
- Use a neutral surface tinted slightly toward the brand hue; pure gray looks sterile. On colored surfaces, tint secondary text from that surface's hue rather than dropping to neutral gray.
- Pick one separation strategy per design and keep it. Keep at most two elevation levels; use shadows only for floating elements. Hairline borders should be subtle but visible (around 8–14% ink). In dark mode, depth comes from lighter surfaces and faint light borders, not black shadows.
- Gradients are allowed only as a single-hue, low-contrast surface treatment, never behind text without a scrim. Glass or translucency is allowed only when it is part of the committed visual direction, passes contrast against the worst-case backdrop, and has a solid fallback.
- Icons: one open-license SVG family or authored SVG set, self-hosted, one stroke width, sizes 16/20/24, inheriting current text color. Never use emoji or Unicode glyphs as an icon system. Record the license. Brand logos use official assets and follow their guidelines.
- **Stability and speed.** Give images and media explicit dimensions or aspect ratio so async content does not shift layout. Lazy-load below-fold media, prioritize above-fold critical media, preload critical fonts, and swap fonts with a matched fallback. Virtualize lists longer than about 50 items. Prefer CSS transitions over scripted animation for interface feedback, batch DOM reads and writes, and never read layout during render. Reserve space for loading content so it lands in place.
- **Data graphics.** Use a color-blind-safe series palette with at most a few series, label series directly where possible, use consistent scales across comparable charts, and never make color the only way to tell series, status, or values apart.

## 12. Hard bans

Never ship these unless the user's explicit brief demands it:

- Nested cards, or cards used as the default structure for every section.
- Duplicate elements within one screen: a second primary button, the same destination in two visible navigations, the same statistic or message repeated in two regions, or two sections making the same point.
- The main task, key data, or primary action pushed below a decorative hero, a large illustration, or the first viewport while decoration takes the most prominent position.
- The centered hero with three equal feature cards, gradient blobs, and colored icon squares as a page formula.
- Generic defaults chosen without regard to the subject: warm cream canvas with high-contrast serif display and terracotta accent, near-black canvas with one acid-green accent, dense broadsheet columns and hairlines, or the identical rounded card kit with one radius and soft shadow on every block.
- Eyebrow labels above headings with no functional meaning; tracked uppercase labels as decoration; decorative section numbers unless the content is a real sequence.
- Emphasizing a single word in a headline with color, italic, or a different font; meta strings joined by middle dots; arrows appended to link or button labels; monospace used as a decorative label style.
- Gradient text for emphasis; emphasis comes from weight, size, or contrast.
- Hero-metric templates and dashboards built from decorative numbers instead of real data.
- Generic HUD, cyberpunk, neon, scanlines, glitch, random hex, fake terminals, particle fields, or floating 3D orbs as a stand-in for an idea.
- Effect stacks: more than one signature moment, more than one accent, more than one decorative material on one surface.
- Hard offset shadows, or thick colored side borders on cards, outside an explicitly brutalist direction.
- Pure black text on pure white, light gray body text that fails contrast, and 12px body copy.
- Shrinking fonts, padding, or hit areas to fit more content; cramming a page instead of splitting it into more menus or screens.
- Placeholders used as labels; errors far from their field; disabled controls with no explanation.
- Hover-only actions, clickable non-semantic elements without keyboard behavior, hidden required fields.
- Full-screen spinners for partial updates; auto-advancing carousels; auto-playing sound; animations that ignore reduced motion; autoplaying motion over five seconds without pause or stop controls.
- Confirmation dialogs for reversible actions, "OK/Submit/Yes" button labels, and destructive buttons focused by default.
- "Don't ask again" offered for irreversible data loss or bulk deletion.
- Emoji icons, mixed icon families, mixed UI languages, invented testimonials or metrics, fake product screenshots.
- Layout-property animations, `transition: all`, scroll-jacking, and content that stays hidden until a script reveals it.
- Blocking paste in inputs, validating by refusing characters while typing, clearing a form after an error, or silently dropping unsaved input on navigation.
- Sticky headers, banners, or overlays that cover the focused element or an anchor target; images and media without reserved dimensions that cause layout shift.

## 13. Verification and definition of done

Before claiming the interface is finished, confirm all of these:

- The screen has one job, one focal point, and one primary action that is obvious within two seconds.
- Content is ranked by importance and the single most important thing takes the most prominent position — first in reading order, inside the first viewport, at the top hierarchy step — with no decoration or secondary content competing for that slot.
- No duplicate elements: each button, destination, heading, statistic, message, and status appears once per screen; the only repetitions are distinct content units such as rows, list items, or options.
- The visual contract and tokens exist and components use only token values; when the brief left aesthetics open, the direction is derived from the subject rather than a generic default.
- Type uses at most two families, three weights, and four visible sizes; body text meets minimum sizes and line-height; headings are clearly stepped; CJK rules are respected.
- Spacing follows the 4px scale with clear group separation; whitespace is generous; no section is crowded; overflow content was split into more menus or screens rather than compressed.
- Cohesion: one accent, one surface strategy, one radius language, one icon family, consistent state transitions, and no mid-page style breaks.
- All interactive states exist and are visibly distinct; focus-visible is present everywhere; disabled and loading states are communicated.
- Hit areas meet minimums; adjacent targets are spaced; rows and cards behave as they look.
- Destructive actions are confirmed or undoable as appropriate; the confirmation names the object and consequence, defaults to the safe action, and any "don't ask again" option is unchecked by default, clearly scoped, persisted, and reversible.
- Accessibility: semantic controls and names, contrast verified in both themes, keyboard path complete, dialogs manage focus, forms label and announce errors, reduced motion honored, zoom and 320px reflow do not clip or overlap.
- UX: labels name outcomes and keep one name through the whole flow (button, loading, success state); errors say what happened, why, and the fix without apologizing; empty states teach and offer a next step; user input is preserved; no dead end exists; platform conventions are unbroken.
- Forms: labels are visible and clickable, the submit control stays enabled until the request starts, validation runs on submit and focuses the first invalid field, paste is never blocked, and unsaved changes are protected.
- Interaction details: tooltips are delayed on first show, overlay scroll is contained, drag gestures have tap and keyboard alternatives, and autofocus appears only on desktop single-input screens.
- Web state: filters, tabs, pagination, and panels live in the URL; Back/Forward restore scroll; deep links open the intended state.
- Content resilience: short, average, and very long user content all hold layout; headings avoid orphans; dates, times, and numbers follow the user's locale; images and media reserve their dimensions; long lists are virtualized; no layout shift or jank appears on load.
- Media and data: information-bearing media has captions or transcripts and keyboard-operable controls; charts use a color-blind-safe palette, direct labels, and consistent scales.
- Verified visually at 390, 768, 1024, 1280, and 1440 widths in light and dark themes, with no console errors, no clipped text, and no horizontal page scroll.
