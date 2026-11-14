# High-tech expression

**Cool is a detail, not a layer.**

High-tech interfaces read as advanced because they are precise, quiet, and confident: exact alignment, one accent, real product UI, one signature moment. They do not read as advanced because of neon, HUD rings, or particles.

Use this reference when a product or page should feel high-tech, premium, or quietly impressive without sacrificing speed, clarity, or accessibility.

## The impact ladder

Pick a level per surface, not per product. A product's marketing page can be level 2 while its settings screen stays at level 0.

| Level | Name | Surfaces | Allowed | Not allowed |
|---|---|---|---|---|
| 0 | Quiet | settings, tables, forms, checkout, destructive flows | precise alignment, states, type, one accent, micro-feedback | decorative motion, spectacle, signature moments |
| 1 | Refined | default product UI, dashboards, editors | hairlines, subtle depth, one authored detail, 120–200ms feedback | multiple moments, heavy effects, animation on frequent controls |
| 2 | Signature | marketing shell, auth, onboarding, empty/success/404, command palette, about | one signature moment plus one supporting detail | spectacle on task paths, scroll-jacking, fake data |
| 3 | Showcase | portfolio, launch, event, experimental showcase | one world, one concept, one signature moment | breaking the floor: contrast, keyboard, mobile, reduced motion, performance |

Rules:

- **Declare the level** in the brief and `DESIGN.md`.
- **Expression budget:** roughly 10% of the visual area, one accent, one material, one moment.
- **On Operate, coolness lives in micro-detail** — focus rings, cursor, tabular numerals, menu transitions, keycaps — not in spectacle.
- **If the expressive layer slows a task, hides content, or fails reduced motion, remove it.**
- **Hierarchy before atmosphere.** A high-tech surface still needs one primary action and a readable type ramp.

## High-tech cues

| Cue | How to use it |
|---|---|
| Precision | Hairlines, exact alignment, 4/8px rhythm, optical type, consistent radii. |
| Scale contrast | Large tight display type against 13–15px UI text and mono labels. |
| One technical surface | A dark code/IDE/data panel inside a light shell, or a light app frame around a dark tool. |
| Mono metadata | 9–12px, uppercase or tracked; paths, shortcuts, timestamps, coordinates. Never paragraphs. |
| One electric accent | Blue, green, or cyan for action, selection, focus, and one data series. No second accent. |
| Depth | 1px border plus a soft large shadow for floating panels; subtle inner light. No neon glow. |
| Real UI as imagery | Build the editor, table, or command palette in HTML/CSS. No fake screenshots. |
| Restrained motion | 120–240ms, transform/opacity, one authored moment. |
| Detail | Tabular numerals, selection, caret, scrollbars, focus rings, keycaps, loading/empty/error states. |
| Copy | Short and confident. No "revolutionary", no invented benchmarks, no hype. |

## Where expression belongs

| Surface | Level | Good expression |
|---|---|---|
| Marketing hero / product story | 2–3 | type reveal, real product window, one scroll or pointer moment |
| Auth / onboarding | 1–2 | one reveal or progress moment; never delay the form |
| Empty / success / 404 | 1–2 | one illustration or small motion; one primary action |
| Command palette | 1–2 | opening transition, keyboard focus, real filtering |
| Settings / forms / tables / checkout | 0–1 | micro-feedback only |
| Destructive confirmation | 0 | clarity, no spectacle |

Never put a signature moment on a high-frequency action. A save button, row hover, or toggle should feel instant, not cinematic.

## Signature moment menu

Choose one per page. The moment must express the product, not decorate it.

| Moment | What it is | Constraints |
|---|---|---|
| Command palette | Real filtering, keyboard navigation, focus trap, Escape, focus return. | Usable without a mouse; no fake commands. |
| Section cut / lens | Pointer or scroll reveals a second layer of an image or UI. | Fine pointer only; static fallback; never hide essential content. |
| Type reveal | Masked display lines rise once on entry. | 400–800ms; once per page; no bounce; no repeated fade-ups. |
| Live code / data | Real-looking code or data states in a product window. | No invented metrics; pause offscreen; keep text contrast. |
| Product window | A real HTML/CSS editor, table, or palette as the hero visual. | One window, crisp text, no fake OS chrome. |
| Grid break | One element escapes the grid or crosses an edge. | Static; no motion needed; keep the rest aligned. |
| Spatial depth | One 3D/WebGL object or scene. | One canvas; poster fallback; budget; no generic orbs. |
| Cursor lens | A reveal follows the pointer, exposing detail. | Never hide the native cursor; no trails; touch fallback. |
| Micro-interaction | Press, toggle, copy confirmation, keycap feedback. | 80–150ms; no bounce; no animation on repeat tasks. |

A signature moment must:

1. Be visible in the first viewport or the first interaction.
2. Express the concept or product, not a generic effect.
3. Never delay a task or block input.
4. Degrade to a static composition under reduced motion or no WebGL.
5. Hold 60fps on mid hardware.
6. Adapt at 390px, not disappear with the content.

## Cool without hurting UX

- One primary action stays dominant; the moment never competes with it.
- No animation on high-frequency controls; hover/focus state changes are enough.
- No scroll-jacking, no blocking intro, no hidden content, no autoplay sound.
- Contrast floor still applies: 4.5:1 body, 3:1 large text, icons, and focus. A dark technical surface is not an excuse.
- Target sizes 44px recommended, never below 24px.
- Expression stays around 10% of the visual area; one accent; one material.
- Use real content and the longest strings; no fake data or placeholder metrics.
- Mobile: the signature adapts or becomes static; no hover-only information.
- Reduced motion: static composition; content visible; no lost meaning.
- Performance: respect the JS/WebGL budget, avoid layout animation, test on a mid-range device.
- **Final test:** if you remove the expressive layer, the interface should be equally usable — only less memorable. If usability drops, the expression is in the wrong place.

## Dark technical surfaces

- Use a dark panel, not the whole page, unless the brand is a developer tool.
- Dark palette: `#1e1f22` canvas, `#2b2d30` panels, `#3a3d41` borders, `#dfe1e5` text, `#9da0a8` muted.
- Syntax colors: keyword `#cf8e6d`, type `#b5b6e3`, string `#6aab73`, number `#2aacb8`, function `#56a8f5`, comment `#8a8f98`.
- Avoid pure black and neon. Use one soft accent, not glowing outlines on everything.
- Pair a light marketing shell with one dark app surface for an Apple-like contrast, or commit to a dark app shell for a JetBrains-like world.

## Style recipes

Use one; do not blend.

- **Apple-precise:** `#fbfbfd` canvas, `#1d1d1f` ink, `#0071e3` accent, system sans, 12–18px radius, glass nav, one dark product window, generous whitespace.
- **JetBrains-precise:** `#1e1f22` / `#2b2d30` / `#3a3d41`, syntax colors, mono labels, 6–10px radius, dense controls, keyboard shortcuts.
- **Linear-quiet:** near-black surfaces, hairline borders, one accent, subtle glow, command palette, compact rows.
- **Data-lab:** light shell, one dark data panel, mono labels, real tables or charts, one accent.

## Expression audit

- [ ] Impact level declared per surface.
- [ ] One signature moment, not five.
- [ ] The moment expresses the product, not a generic effect.
- [ ] It is absent from high-frequency task paths.
- [ ] It degrades to static under reduced motion or missing WebGL.
- [ ] Contrast, targets, and hierarchy remain intact.
- [ ] 60fps; no layout animation; no scroll-jacking.
- [ ] Real content; no fake metrics, stock collages, or emoji.
- [ ] The concept still reads at 390px.
- [ ] Removing the expressive layer changes memorability, not usability.

## Anti-slop for high-tech

- Neon cyberpunk, HUD rings, scanlines everywhere, glitch effects, random hex.
- Purple-blue gradients, glass cards on gradient, particle fields, floating orbs.
- Fake terminals, fake logs, invented benchmarks, animated counters with no data.
- "AI" sparkle icons, gradient text, emoji as icons.
- Everything glows; every element floats; every section fades up.
- Twelve micro-interactions and no focus state.
- Monospace used as a costume outside code, data, and measurement.
- Dark UI with insufficient contrast.
- A product window that is a picture instead of real UI.
- A signature moment that only works on a fast laptop.
