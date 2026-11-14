# Review checklist

An audit is evidence-based, batched, and prioritized. Look once, run every check, fix all FAILs in one pass, look again. Three rounds maximum.

## Severity

| Level | Meaning | Examples |
|---|---|---|
| **P0** | Blocks ship; broken or misleading | unreadable text, keyboard trap, missing labels, overflow, data loss, invented data |
| **P1** | Fix before ship | weak hierarchy, missing states, broken mobile nav, inconsistent tokens, poor errors |
| **P2** | Polish | spacing rhythm, optical alignment, shadow consistency, microcopy tone |
| **P3** | Optional | delight, extra motion, non-essential illustration |

## First pass (5 seconds)

1. Screenshot at 1440×900. What is this? What is the primary action? Can you answer in under 1.2 seconds?
2. Squint: is there one clear focal point?
3. Grayscale: does hierarchy survive without color?
4. Remove color from the primary action: is it still obviously primary?
5. Read the hero headline at 390px: does it fit without clipping or four lines?

## Cognitive load

Score each item pass/fail. 0–1 fails = low; 2–3 = moderate; 4+ = critical.

- [ ] Single focus: the primary task is not competing with decoration.
- [ ] Chunking: information is grouped into digestible sets (≤4 items per group where possible).
- [ ] Grouping: proximity/borders/background make related items obvious.
- [ ] Visual hierarchy: the most important thing is immediately clear.
- [ ] One decision at a time: the screen does not demand parallel decisions.
- [ ] Minimal choices: ≤4 visible options at any decision point, or clear grouping.
- [ ] Working memory: the user does not need to remember data from a previous screen.
- [ ] Progressive disclosure: complexity appears only when needed.

Working-memory rule: at any decision point, count distinct options, actions, and facts the user must hold simultaneously. ≤4 manageable; 5–7 needs grouping; 8+ is overload.

## Composition and hierarchy

| Check | Pass criteria | Verify |
|---|---|---|
| One primary action | Exactly one filled primary per view | Screenshot |
| Focal point | One dominant element per viewport | Squint test |
| Heading scale | Levels differ clearly (≥1.25×) | Computed styles |
| Hero headline | 2–3 lines at 1440; readable at 390 | Screenshot both |
| Equal edges | Marketing content has equal left/right margins | Measure |
| No dead space | No blank gap taller than ~50vh | Full-page screenshot |
| Section rhythm | Alternating density; not five identical sections | Full-page screenshot |
| Alignment | Every element aligns to something | Overlay guides |
| Mode fit | Operate is dense/quiet; Persuade is expressive | Judgement vs dials |
| No template feel | Not the generic centered hero + three cards | Compare to bans |

## Typography

- [ ] Body ≥15px web / ≥13px desktop; line-height 1.5–1.7.
- [ ] Measure 65–75ch for prose; 35–50 in sidebars.
- [ ] Max two families, three weights, four visible sizes per screen.
- [ ] Display max 6rem; tracking not below −0.04em.
- [ ] Headings balanced; no orphans or widows on mobile.
- [ ] Body text full ink, not `#999`.
- [ ] Tabular numerals in tables, metrics, timers.
- [ ] Underline offset and thickness on links; no color-only links.
- [ ] No faux bold/italic on CJK; line-height 1.7–1.8 for CJK.
- [ ] No text clipped at 320/390/768/1024/1440.

## Color and contrast

- [ ] Body/placeholder contrast ≥4.5:1; large text ≥3:1.
- [ ] Icons, meaningful borders, focus rings ≥3:1.
- [ ] One accent; semantic colors reserved for meaning.
- [ ] Dark mode is a real palette, not an inversion; text not pure white.
- [ ] Secondary text on colored surfaces is tinted from the hue, not gray.
- [ ] No meaning conveyed by color alone.
- [ ] Gradients are subtle and never behind text without a scrim.
- [ ] Glass/blur passes contrast against the worst-case backdrop; solid fallback exists.

Run `node scripts/contrast.mjs` for every core pair, in both themes.

## Spacing and layout

- [ ] All spacing/sizes on the token scale; no arbitrary values.
- [ ] Gaps between hierarchy levels differ by ≥2×.
- [ ] More space above a heading than below it.
- [ ] Card padding ≥ sibling gap; content is not cramped.
- [ ] One separation strategy (tone, hairline, or shadow) used consistently.
- [ ] Radius scale consistent; nested radii step down.
- [ ] No nested cards; no borders on everything.
- [ ] Grid columns and gutters consistent; no off-center drift.
- [ ] No horizontal page scroll at 320px; contained scroll for data tables.
- [ ] Sticky elements ≤2.

## Components and states

- [ ] Hover, active, focus-visible, disabled for every interactive element.
- [ ] Loading, empty, error for every async region.
- [ ] Selected state distinct from hover.
- [ ] Buttons: one primary; loading keeps width; disabled explained if unclear.
- [ ] Inputs: visible label, help text, inline errors, preserved values.
- [ ] Tables: alignment, sort, hover, selection, sticky header, empty state.
- [ ] Modals: focus trap, Escape, focus return, danger styling for destructive.
- [ ] Menus: keyboard navigation, shortcuts shown, destructive item separated.
- [ ] Toasts: not for critical errors; max 3; action available.
- [ ] Tooltips: not the sole source of essential information.
- [ ] Icons: one open-license SVG family, one stroke, 16/20/24px sizes, self-hosted, license recorded.
- [ ] No emoji or Unicode glyphs as icons; no mixed filled/outline styles.

## Motion

- [ ] 120–300ms for UI; no long blocking animations.
- [ ] Entrances ease-out; exits ease-in; no cartoon bounce.
- [ ] Transform/opacity for movement; no layout-property animation.
- [ ] One signature moment at the declared impact level on Persuade/Experience; no repeated fade-up on every section.
- [ ] Reduced motion removes parallax/stagger and hides nothing.
- [ ] No scroll-jacking; autoplay has controls and pauses.

## Expression and high-tech (impact 2–3)

- [ ] Impact level declared per surface; expression stays within it.
- [ ] At most one signature moment; a second device supports it rather than competing.
- [ ] The moment expresses the product, not a generic effect.
- [ ] No signature animation on high-frequency task paths: save, row hover, toggles, forms.
- [ ] High-tech cues are precise: hairlines, mono metadata, one accent, real UI. No HUD/neon/particle defaults.
- [ ] The signature degrades to static with reduced motion or no WebGL; no content lost.
- [ ] The expressive layer is removable without reducing usability; it changes memorability only.
- [ ] Dark technical surfaces still pass contrast and target-size checks.

## Accessibility (WCAG 2.2 AA)

- [ ] Semantic elements/roles; heading order logical; landmarks present.
- [ ] Every control has an accessible name; icons have `aria-label`.
- [ ] Images have meaningful alt or empty alt when decorative.
- [ ] Keyboard: all actions reachable; no traps; visible focus.
- [ ] Skip link or bypass mechanism for repeated navigation.
- [ ] Target size ≥24×24px (recommend 44×44).
- [ ] Contrast AA in both themes.
- [ ] Form errors identified in text and programmatically associated.
- [ ] Status messages announced (`aria-live`) without stealing focus.
- [ ] Zoom 200% and reflow at 320px without loss of content.
- [ ] Reduced motion honored; no flashing >3/s.
- [ ] Drag actions have a non-drag alternative (2.5.7).
- [ ] Redundant entry avoided; consistent help location (3.2.6/3.3.7).
- [ ] Accessible authentication: no cognitive test without alternative.
- [ ] `lang` attribute correct; UI language consistent.
- [ ] Desktop: controls expose names/roles to the OS accessibility API.

## Content and trust

- [ ] Real copy, no lorem ipsum or placeholder.
- [ ] One UI language; consistent terminology.
- [ ] No invented metrics, testimonials, logos, addresses, or product screenshots.
- [ ] Prices, units, dates, and decimals consistent.
- [ ] Error copy names the problem and the recovery.
- [ ] Empty states explain what belongs and offer an action.
- [ ] Legal/privacy/contact links are real and reachable.
- [ ] Image credits present for open-license assets; no hotlinking.

## Responsive and platform

- [ ] 1440/1024/768/390 checked; 320 if time allows.
- [ ] Navigation usable at every width; no hamburger on desktop for five items.
- [ ] Tables reflow or scroll deliberately; sticky first column where needed.
- [ ] Touch targets and spacing adequate on touch widths.
- [ ] Desktop: native chrome, menus, shortcuts, context menus, high-DPI, system theme.
- [ ] No web-style hero inside an operating desktop app.

## Craft-floor checks

These catch the failures models skip most often:

- [ ] Browser selection, caret, scrollbars, focus ring, underline offset, and tabular numerals are themed.
- [ ] No eyebrow/kicker label above a heading without a functional reason.
- [ ] No gradient text; no hard offset shadows outside neobrutalism; no colored side borders >1px.
- [ ] No hero-metric template with decorative numbers.
- [ ] No monospace costume; no system display face as brand voice.
- [ ] One signature moment, not scattered effects.
- [ ] Real content in every control; no dead buttons or links.
- [ ] No content hidden under reduced motion or JS failure.
- [ ] Console clean: no errors, failed requests, or layout-shift warnings.
- [ ] Marketing image-led pages have at least four real images, credited.

## Nielsen heuristics (0–4 each)

Score honestly; 4 means excellent.

1. Visibility of system status — loading, progress, saved state.
2. Match to the real world — user language, not internals.
3. User control and freedom — undo, cancel, back, escape.
4. Consistency and standards — same action, same appearance; platform conventions.
5. Error prevention — constraints, defaults, confirmation for destructive.
6. Recognition over recall — visible options, context preserved.
7. Flexibility and efficiency — shortcuts, bulk actions, power paths.
8. Aesthetic and minimalist design — every element earns its place.
9. Help users recover from errors — specific messages, preserved input.
10. Help and documentation — findable, contextual, concise.

## Report format

```markdown
UI review — <screen / URL>
Mode: Operate · Expression 2 / Density 3 / Motion 1 · Impact 1
Signature: <none | one moment>
Verdict: Ship | Fix P1s | Rework

P0 (block): <issue — evidence — fix>
P1 (before ship): ...
P2 (polish): ...
P3 (optional): ...

Heuristics: <score>/4 average; weakest: <name>
Verified: 1440/1024/768/390 · light/dark · keyboard · contrast script · reduced motion
Not verified: <what you could not inspect>
```

Every finding must name evidence (screenshot, computed value, or rule) and a specific fix. "Looks off" is not a finding.
