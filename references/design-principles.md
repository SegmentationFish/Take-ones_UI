# Design principles

Fundamentals that apply to every screen, web or desktop. Concrete numbers are defaults, not laws — break them deliberately, never accidentally.

## 1. Hierarchy

The eye should know where to land in under a second, and where to go second.

Tools, strongest to weakest:

1. **Size** — the most reliable hierarchy signal.
2. **Weight** — 400 vs 600 is often enough; 300 is rarely useful.
3. **Color/contrast** — primary ink vs muted ink.
4. **Space/proximity** — grouping and isolation.
5. **Alignment** — shared edges create order.
6. **Decoration** — borders, fills, shadows. Last resort.

Rules:

- One primary action per view. A second "primary" cancels the first.
- Use three levels per screen: primary content, supporting, metadata. If you have five, you have none.
- Emphasize by de-emphasizing: quiet the competitors before making the hero louder.
- One focal element per viewport. Two focal points = no focal point.
- Headings must differ by more than 2px to read as different levels. Prefer 1.25–1.5× jumps.
- Metadata is both smaller and lower-contrast. Size alone reads as a mistake.
- Squint test: blur the screen mentally. The intended hierarchy should survive.

## 2. Space

- Base unit: 4px. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Proximity encodes relationship. Gaps between hierarchy levels must differ by at least 2×; 8px inside a group and 12px between groups reads as noise.
- Padding defaults: cards 20–32px; sections 64–128px desktop / 40–64px mobile; page gutters 24–48px desktop / 16–20px mobile.
- Try space before borders. If a divider can be removed by adding 8px, remove it.
- Padding ≥ the gap between siblings; otherwise content looks like it is escaping its container.
- Optical spacing beats mathematical spacing: text needs less visual padding than boxes; buttons need more horizontal than vertical padding; icons often need 1px down-shift.
- Density is a mode, not an accident: comfortable rows 48–52px, compact 32–40px. Do not mix modes in one table or toolbar.
- Generous whitespace is not wasted space. Cramped UI is not "efficient", it is slower to scan.

## 3. Typography

- Body: 15–17px web, 13–14px desktop. Never 12px for reading text.
- Line-height: 1.5–1.7 for body, 1.1–1.3 for display, 1.3–1.45 for UI labels and controls.
- Measure: 60–75 characters per line for prose. Sidebars 35–50. Tables can be wider.
- Visible sizes per screen: four maximum (e.g. 30 / 20 / 15 / 13). A fifth size is usually a hierarchy bug.
- Weights: two is enough (400 + 600); three maximum.
- Tracking: −0.01 to −0.03em for display sizes; 0 for body; +0.06 to +0.1em for all-caps labels of three words or fewer.
- Left-align paragraphs. Center only short headings, CTAs, and empty states.
- Avoid all-caps for sentences. Use it for short labels, with tracking.
- Use tabular numerals in tables, metrics, and timers: `font-variant-numeric: tabular-nums`.
- Avoid pure black text on white; `#16181d` on `#f7f7f5` is easier on the eye and still passes contrast.
- Do not fake emphasis with letter-spacing on CJK; use weight or color.
- Type scale ratio 1.2–1.333 for product UI, 1.333–1.5 for marketing.
- One family with weights is safer than two families fighting. If pairing, make the contrast obvious (serif display + sans body, or grotesk + mono labels).

## 4. Color

- 60/30/10: neutral surfaces ~60%, secondary tones ~30%, accent ~10%. Accent is not a background color.
- Tint neutrals 2–6% toward the brand hue. Pure gray reads sterile; over-tinted gray reads muddy.
- One accent, reserved for: primary action, active state, links, selection, focus, and one data series. Nowhere else.
- Semantic colors (success, warning, danger, info) are separate from the accent and never decorative.
- Contrast minimums: 4.5:1 body text; 3:1 for text ≥24px or ≥18.66px bold; 3:1 for icons, meaningful borders, and focus indicators.
- Muted text still needs 4.5:1 if it is body copy. "Subtle" is allowed 3:1 only for non-essential large text or decorative metadata.
- Never encode meaning with color alone. Pair with text, icon, or pattern.
- Disabled controls are exempt from contrast minimums but must remain identifiable; 40–50% opacity is typical.
- Gradients: one hue family, low contrast, never behind text without a scrim. A gradient is not a hierarchy strategy.
- Glass/transparency is only valid when contrast passes against the worst-case backdrop; always provide a solid fallback.

## 5. Layout

- Grid: 12 columns desktop, 24px gutters, 24–48px margins; 4 columns mobile, 16px gutters, 16–20px margins.
- Max widths: prose 680–760px; forms 480–560px; marketing 1120–1280px; app content 1280–1440px.
- Shared left edges for text. Do not mix centered and left-aligned content in the same section without a clear reason.
- Asymmetry usually beats centered layouts for product pages: 5/7 or 4/8 splits create rhythm; centered stacks of equal cards do not.
- Alignment is a promise: every element should align to something. If it aligns to nothing, question it.
- Breakpoints: 390 (mobile), 768 (tablet), 1024 (small laptop), 1280 (desktop), 1536+ (wide). Design at 390 and 1440 first.
- Reflow, do not shrink: stack columns, collapse navigation, convert tables to cards or allow deliberate horizontal scroll with a sticky first column.
- Never allow horizontal page scroll at 320px. Wide data regions may scroll inside their own container.
- Limit sticky elements to two (header + one toolbar/filter). More steals the viewport.

## 6. Surfaces and depth

- Choose one separation strategy per design: tonal surfaces, hairline borders, or shadows. Using all three everywhere creates mud.
- Elevation levels: page background, surface (cards/panels), raised (menus, popovers, modals). Nothing deeper.
- Shadows are for floating things. A static card usually needs a border or a tone change, not a shadow.
- Hairline borders: 1px at 8–14% ink. Pure `#ddd` on white is either invisible or dirty depending on the display.
- Radius scale: 0, 4, 6, 8, 12, 16, 24, full. Pick 2–3 and stay there. Controls 6–10, cards 10–16, modals 12–20, pills full.
- Nested radii must step down: child radius = parent radius − padding, or 0. Never put a 16px radius inside a 12px radius.
- Do not stack a border and a strong shadow on the same surface. Pick one.
- Dark mode depth comes from lighter surfaces and faint light borders, not from black shadows.

## 7. Density and information design

- Data-dense screens succeed on alignment, consistent row heights, and quiet chrome, not on decoration.
- Tables: left-align text, right-align numbers, align decimals, sticky header beyond ~15 rows, visible hover and selected states.
- At most 5–7 columns before horizontal scroll or a detail view. Hidden overflow menus are acceptable for rare actions.
- Progressive disclosure: show the common 80%, tuck the rest into "Advanced", overflow menus, or detail panels. Do not hide primary actions.
- Recognition over recall: visible labels for core navigation; icon-only for universally understood secondary tools, with tooltips.
- Group long forms into sections with clear headings; more than seven flat fields is a wall.
- Empty states explain what belongs here and offer the primary action.
- Data visualization: five or six colors maximum, direct labels over legends, no 3D, no decorative gridlines, consistent axis scales.

## 8. Feedback and interaction

- Response thresholds: under 100ms feels instant; under 300ms feels responsive; over 1s needs a progress indicator; over 10s should run in the background with a way to leave.
- Optimistic updates for low-risk actions (toggles, reordering, likes). Reconcile failures visibly.
- Undo beats confirmation for reversible actions; confirmation is for destructive, irreversible ones.
- Show errors inline, next to the cause, specific and actionable. Preserve everything the user typed.
- Loading: skeletons for content areas, inline spinners for short actions, determinate progress for long ones. No full-screen spinner for a partial update.
- Focus management: modals trap focus, Escape closes, focus returns to the trigger; route changes move focus to the new heading; toasts do not steal focus.
- Hover is a hint, never a requirement. Everything hover-reveals must also be reachable by keyboard and touch.
- Disabled controls explain why when the reason is not obvious (tooltip or helper text).

## 9. Consistency and conventions

- One open-license SVG icon family, one stroke width, sizes 16/20/24, self-hosted, license recorded. Never emoji or Unicode glyphs. Do not mix filled and outlined styles arbitrarily.
- Same term for the same concept everywhere. Synonyms read as different features.
- Same action, same appearance: destructive is always danger; primary is always the same fill.
- Follow platform conventions before inventing: native window controls and menus on desktop, URL and back button on web, standard shortcuts.
- Components behave the same in every context; a "card" that is sometimes clickable and sometimes not is a trap.
- Motion is part of consistency: same duration and easing for the same class of transition.

## 10. Content

- Sentence case for everything except brand names and short all-caps labels.
- Buttons name the outcome: "Save changes", "Create project", "Delete 3 files". Never "OK" / "Submit" / "Yes".
- Errors: what happened, why, and the next step. "Password must be at least 12 characters" beats "Invalid input".
- Empty states: what goes here, why it matters, one action.
- Numbers: consistent units, thousands separators, fixed decimals in tables. Use `No.` not `#` where ambiguity exists.
- One UI language. Mixed-language interfaces look unfinished unless the product is explicitly bilingual.
- Avoid jargon and internal names in user-facing copy. Name things by what users control.

## Taste checks before shipping

1. **Squint test** — hierarchy survives blur?
2. **Grayscale test** — does it still work with color removed?
3. **Delete test** — remove one element; did anything get worse? If not, keep it removed.
4. **Zoom test** — 200% browser zoom / 150% OS scaling: nothing breaks or overlaps.
5. **First-time test** — can a new user find the primary action in five seconds?
6. **Reference test** — side by side with the reference, would a designer say "same family"?
