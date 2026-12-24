---
name: takeones-ui
description: A self-contained design field guide for interfaces, posters, editorial layout, art direction, motion, and image-generation prompts. Use when designing, redesigning, styling, or reviewing any visual or interactive deliverable — web pages, desktop apps, dashboards, forms, social graphics, print pieces, motion sequences, or image prompts. Covers hierarchy, layout, whitespace, typography, color, contrast, cohesion, motion, interaction targets, accessibility, UX, destructive confirmations, art direction, and quality verification. Teaches how to judge and generalize principles rather than copy examples.
---

# Takeone's Design Guide

This is a field guide to judgement, not a catalogue of templates. It teaches how to reason about visual decisions, what makes a result good, and how to carry one principle across every place it applies. Every rule is a default with a reason; break one only when the user's brief, the medium, or the content demands it, and state the reason.

The guide governs interfaces, graphic design, motion, and image direction. It applies to itself: one hierarchy, clear sections, generous spacing, consistent terms, no decoration, no repetition.

## Contents

| Area | Sections | What it covers |
|---|---|---|
| Method | 0–2 | How to use the guide, how to design, how to generalize from any example |
| Visual foundation | 3–9 | Hierarchy and priority, layout, whitespace and density, typography, color and contrast, cohesion, surfaces and imagery |
| Time and interaction | 10–14 | Motion design, interaction and targets, accessibility, UX and copy, destructive confirmations |
| Extended media | 15–17 | Posters and editorial, image prompts and illustration, platform adaptation |
| Quality control | 18–19 | Hard bans, verification and definition of done |

## 0. How to use this guide

- **Reason from principles.** Every rule answers one question: what makes this work for this user, this message, and this medium? Apply the reasoning, not the wording.
- **Authority order.** The explicit user brief overrides an existing brand or reference, which overrides this guide's defaults. A user example is evidence of intent, not the ceiling of the work.
- **Finish the system.** When the brief names one element, deliver the coherent system around it: sibling components, states, themes, sizes, formats, and failure cases. See section 2.
- **Break rules deliberately.** A deviation is valid when it serves comprehension, expression, or the brief, is applied consistently, and does not break the accessibility floor.
- **Verify, don't assume.** Inspect the rendered result, the contrast, the keyboard path, and the narrowest and largest formats before calling it done.
- **Respect the floor.** Accessibility, readability, contrast, target size, and honest content are non-negotiable. Style never overrides them.

## 1. Design method

Work in this order: understand → frame → choose a system → compose → build → state → verify.

- **Understand the job.** Identify the audience, the single primary job or message, where and how the result is consumed, the medium and sizes, and what success looks like. A landing page persuades; a dashboard operates; an article reads; a poster stops and communicates at distance; an image prompt produces a precise visual.
- **One primary thing.** Every deliverable has one dominant idea, task, or focal point. If two things need equal priority, split them into two screens, sections, pieces, or variants.
- **Respect authority.** Existing brand, reference screenshots, design systems, behavior, copy, and constraints stay unless the task includes changing them. Refine preserves identity; redesign replaces the visual world while keeping product truth.
- **Choose one direction.** Commit to one visual idea, one accent, one type voice, and one mood derived from the subject. Do not blend directions or decorate a weak concept with several effects.
- **Write the contract before making.** Record the direction, medium, palette roles, type roles, spacing scale, radius or edge language, density, motion character, the single signature element if any, and what is banned on this project.
- **Structure before surface.** For an interface, list regions and each region's single job. For a poster, fix message order, reading distance, and focal composition. For an image, fix subject, composition, and use of negative space before style adjectives.
- **Build with real content.** Use realistic headlines, longest labels, real data, real product states. Placeholder text, invented metrics, fake logos, and stock clichés hide layout failures.
- **Finish states before polish.** Default, hover, active, focus-visible, disabled, loading, selected, empty, error, success, short content, long content, light and dark, narrow and wide.
- **Critique, then batch fixes.** Look at the rendered whole, compare against the brief and references, list the three biggest gaps, fix them together, and re-check.

## 2. Extrapolation — learn the pattern, not the sample

A user gives a sample because words are expensive, not because they want only that sample. Treat every example, reference, or single instruction as one visible instance of an unwritten system, then complete the system.

- **Extract four things from any example.** The intent it serves; the principle that makes it work (hierarchy, rhythm, contrast, proportion, tone, interaction rule); the scope where that principle applies; and what is invariant versus what may vary with context.
- **Complete the siblings.** One styled button implies the whole button family: primary, secondary, ghost, danger, icon-only, sizes, disabled, loading, focus. One card implies the card system. One field implies the full form behavior. One heading style implies the complete type scale.
- **Complete the states.** Anything interactive gets hover, active, focus-visible, disabled, selected, loading, empty, error, and success where meaningful. Anything with content gets short, average, very long, and missing content.
- **Complete the conditions.** Apply the pattern to light and dark themes, narrow mobile and wide desktop, 200% zoom, reduced motion, high contrast, touch and pointer, CJK and Latin text, first run and returning user.
- **Complete the flow.** A single screen is part of a path: entry, transition, empty state, failure, recovery, confirmation, and return. Design the neighbors the sample implies.
- **Translate across media.** A layout principle from a landing page applies to a poster's reading distance; a poster's focal contrast applies to a hero; a palette from print applies to a UI theme; a composition rule from illustration applies to image prompts. Carry the principle, re-solve the execution for the medium.
- **Generalize upward.** From one color derive a palette with roles and contrast checks. From one spacing value derive a scale. From one motion derive timing, easing, and reduced-motion behavior. From one image prompt derive a reusable style block and a variation matrix.
- **Do not over-extrapolate.** Preserve the brief's scope, constraints, and tone. Do not invent unrelated features, change product behavior, or add decoration because a pattern was noticed. Where a choice is genuinely ambiguous, pick the coherent default, state the assumption in one line, and proceed.
- **Learn the DNA, not the pixels.** When matching a reference, extract hue family, type genre, radius or edge language, density, separation method, motion character, and composition logic. Rebuild with the user's real content; never trace the sample literally or copy its placeholder text.
- **Ask the generalizing questions.** What rule did this example teach? Where else in this deliverable does that rule apply? What breaks if I apply it at the extremes? Which sibling, state, format, or theme did I leave unfinished?
- **Default to completeness.** If the user did not mention accessibility, responsive behavior, states, contrast, or edge cases, deliver them anyway. Silence in the brief is not permission to omit the floor.

## 3. Hierarchy, priority, and uniqueness

- **One focal point per view.** The eye lands somewhere first, and that place is where the primary task or message lives. Two equal focal points cancel each other.
- **Rank before placing.** Order the content by importance: primary task or message, supporting facts, then metadata. The first item takes the primary slot: first in reading order, inside the first viewport or first glance, at the top hierarchy step, with the strongest contrast and the most isolation.
- **Prominence comes from position, size, contrast, weight, and surrounding space — never from decoration.** Never give two elements the same top prominence. If everything is emphasized, nothing is.
- **Three levels per view.** Primary, supporting, metadata. If a fourth competes, fix the hierarchy. Make the primary louder by quieting its neighbors before enlarging it further.
- **No duplicate elements.** Each purpose appears once per screen or composition: one primary action, one link per destination, one heading per topic, one copy of a statistic or message, one search field, one navigation per destination. If the same element appears twice, delete or merge one; the first occurrence wins.
- **Duplication exceptions.** Repeated content units with distinct data are legitimate: table rows, list items, gallery entries, calendar cells, option groups. Global navigation may repeat across screens, but within one screen it must not repeat the same destination.
- **One instance per meaning.** A label, icon, badge, or callout carries its meaning once. Repetition does not create cohesion; alignment, spacing, and consistent treatment do.
- **Place primary actions consistently.** Keep the primary action in one predictable slot per view type and never duplicate it at top and bottom of the same view.
- **Hierarchy must survive degradation.** Blur the view, remove color, shrink it to thumbnail size: the intended first, second, and third things must still read in that order. If color alone carries hierarchy, rebuild it.

## 4. Layout and composition

- **Spacing system.** Use a 4px base scale (4, 8, 12, 16, 24, 32, 48, 64, 96, 128) and keep margins, padding, and gaps on it except 1–2px optical corrections.
- **Grid and alignment.** Desktop interfaces use a 12-column grid with 24px gutters and 24–48px margins; mobile uses 4 columns with 16px gutters. Every element aligns to another element, a grid line, or a baseline. Accidental placement is a defect; optical alignment may override geometric alignment by 1–2px.
- **Proportion and balance.** Balance visual weight, not symmetry for its own sake. Asymmetry and deliberate imbalance create energy; distribute weight so no edge feels heavier without reason. Use simple ratios (thirds, halves, φ-like proportions) as tools, not formulas.
- **Reading path.** Order follows the task: top to bottom, start to end of the reading axis. Use alignment, scale, and directional cues to lead the eye; never ask the user to look backward for required information.
- **Grouping by proximity.** Space inside a group must be clearly smaller than space between groups, at least by a factor of two. Put more space above a heading than below it so the heading binds to its content. Container padding must be at least the gap between its children.
- **Prefer space to borders.** If added space separates two groups clearly, remove the divider. Use lines, cards, or fills only when space alone cannot express the boundary.
- **Section rhythm.** Alternate density, alignment, scale, or content type between consecutive sections. Never repeat one block formula three times in a row. Vary tempo: dense, calm, dense.
- **Consistent edges.** Share page margins and align parallel edges across a whole page or series. Mixing centered and left-aligned content in one section requires a functional reason.
- **Composition in graphics.** In posters, covers, and illustrations, apply the same ranking: one dominant mass, one secondary support, one quiet area. Control negative space as a shape, not as leftover room. Use scale contrast, overlap, cropping, leading lines, and edge tension deliberately. Keep tangents and accidental near-touches resolved.
- **Responsive behavior.** Reflow, never shrink. Stack columns, collapse navigation into a drawer or bar, convert wide tables to cards or contained horizontal scroll with a sticky key column. Test 390, 768, 1024, 1280, 1440 widths, 320px minimum, and ultra-wide.
- **Safe zones.** Respect mobile safe-area insets, print bleed and trim, platform UI overlays, caption zones in video, and clear space around logos.
- **Layout defaults by format.** Web content widths: 680–760px prose, 480–560px forms, 1120–1280px marketing, 1280–1440px app content. Desktop apps use denser metrics: 13–14px body, 28–36px controls, 32–40px rows. Print uses physical margins, columns, and baseline rhythm. Promote one element to break the grid only when it helps the message.
- **Sticky elements.** At most two sticky layers per page; more steals the viewport. Sticky chrome never covers focused elements or anchor targets.

## 5. Whitespace and information density

- **Whitespace is an active material.** It groups, separates, isolates the focal point, signals calm or premium quality, and gives the eye rest. It is designed, not leftover.
- **Two scales of whitespace.** Macro whitespace: margins, section padding, gaps between blocks, negative space in compositions. Micro whitespace: letter spacing, line height, cell padding, gaps between icon and label. Both carry quality.
- **A page cannot hold too much.** Each screen carries one task and a few groups. If a view has more than roughly seven primary choices, more than three competing actions, or requires scrolling to compare related decisions, split it.
- **Split before compressing.** When content does not fit, never shrink type, line height, hit areas, or gutters. Add a menu item, a menu, a tab, a section, a spread, or a second screen. Growing navigation breadth is acceptable; growing crowding is not.
- **Navigation grows in breadth.** Top-level navigation holds a grouped set of roughly five to seven items; more destinations become sections, groups, or a second column of clearly labeled menus. Keep depth to two levels; use search, breadcrumbs, and wider layouts instead of a third level. Labels name destinations; current location is unmistakable.
- **Progressive disclosure.** Show what the common case needs; put rare options in a clearly labeled overflow, secondary step, or advanced section. Never hide required fields, required actions, or the primary path.
- **Chunking.** Group related content into meaningful sets of roughly four to seven items. At one decision point keep distinct options near four; group more into labeled sets. Working memory holds about four things comfortably.
- **Density is a mode.** Choose comfortable or compact for a whole region and keep it. Comfortable rows 44–52px, compact 32–40px; comfortable controls 40px, compact 32px. Do not mix modes in one table or toolbar.
- **Defaults for breathing room.** Card padding 20–32px; section padding 64–128px desktop, 40–64px mobile, up to 160–192px for generous marketing layouts; page gutters 24–48px desktop, 16–20px mobile. Give the primary element more space around it than its supporting elements.
- **Whitespace in graphics.** Give the focal element clear space on all sides. Let large type or a single image command a quiet field. Crop tighter where intimacy helps; open space where scale or calm helps. Blank space in a poster is part of the composition, not emptiness waiting to be filled.
- **Blank is not empty.** Every blank region should serve grouping, focus, pacing, or breathing. A blank gap taller than half a viewport is a bug unless it is a deliberate hero composition with a clear focal element. Never fill space with decorative icons, dividers, or filler copy.
- **When dense is right.** Data tables, calendars, spreadsheets, reference sheets, and some editorial spreads are legitimately dense. Density works when alignment, row rhythm, and quiet chrome are precise — not when font size and padding are sacrificed.
- **Test the space.** Cover the decoration and check whether hierarchy survives. Remove one element; if nothing gets worse, leave it removed. If a section feels crowded, the answer is less content or another screen, not tighter spacing.

## 6. Typography and typesetting

### 6.1 Choosing typefaces

- **One or two families.** One family with weights is safest. Two are allowed when the role contrast is obvious: distinctive display with neutral body, or UI sans with mono for code, data, and measurement. Never three or more.
- **Match personality to subject.** Serif reads editorial, human, traditional, trustworthy; humanist sans reads warm and approachable; grotesque reads neutral, modern, institutional; geometric sans reads clean, engineered; mono reads technical; display faces carry the loudest voice. Choose from the subject's world, not from habit.
- **Product interfaces use legible, neutral UI faces.** Reserve decorative and worn display faces for marketing, posters, covers, and brand moments. Never set controls, tables, labels, or body copy in an expressive display face.
- **Monospace is a role, not a costume.** Use it for code, identifiers, numeric columns, shortcuts, timestamps, and technical metadata. Never for paragraphs or as generic "technical" styling.
- **CJK and bilingual type.** Choose CJK families with true weights; order Latin first, CJK next, generic fallback last. Never faux bold or italic on CJK; no negative letter-spacing on CJK; body weight at least 400; CJK line height 1.7–1.8; keep Chinese punctuation full-width; balance mixed CJK and Latin spacing; test mixed lines and long compound words.
- **Loading discipline.** Self-host and subset. At most two families and four weights on first paint. Swap with metric-matched fallbacks, preload the above-the-fold face, and never load a multi-megabyte CJK family for a few labels.
- **Distinctiveness without cliché.** When the brief leaves typography open, choose a face whose character belongs to the subject rather than a default system display or a trend clone. When the brand or existing system specifies type, respect it.

### 6.2 Scale, size, and weight

- **Build a scale.** Use a ratio of 1.2–1.333 for product UI and 1.333–1.5 for marketing or editorial display. Every size comes from the scale; no stray sizes.
- **Limit visible steps.** At most four visible sizes per view; three is typical. Heading levels must differ by at least about 1.25× or clear weight/space contrast to read as different levels.
- **Bodies.** 15–17px web, 13–14px desktop apps, 16px minimum for mobile inputs. Never 12px for reading text, form values, or essential labels. Secondary text 12–13px; metadata 11–12px and never essential.
- **Display.** Marketing display may run 36–72px and never exceeds 96px; app surfaces reduce display sizes by roughly 20–35% and never show a giant marketing hero. Posters and covers scale display type to viewing distance: readable at a glance from several meters, supporting line from arm's length, details up close.
- **Weights.** Two is enough, three maximum. Emphasize with weight, size, or contrast before color. Avoid thin weights on dark backgrounds and for CJK.
- **Fluid display, fixed body.** Large display sizes may scale fluidly with viewport; body text and controls stay fixed for readability.
- **Line height.** 1.5–1.7 for body; 1.7–1.8 for CJK body; 1.05–1.25 for display; 1.3–1.45 for labels, buttons, table cells. Give serif body slightly more leading than sans.

### 6.3 Finer typesetting

- **Measure.** 60–75 characters per line for prose, 35–50 for sidebars, 45–65 for mobile; tables have no fixed limit. Never run body lines beyond roughly 90 characters.
- **Tracking.** Slightly negative for large display sizes, zero for body and UI, slightly positive for short uppercase labels and small caps. Never stretch letter-spacing to fake emphasis, and never add tracking to CJK body text.
- **Alignment.** Left-align body copy and paragraphs; right-align numbers in tables; center only short headings, calls to action, empty states, and deliberate poster compositions. Justify only with hyphenation and rag control. Avoid centered paragraphs longer than two lines.
- **Line breaks are design.** Break headlines by meaning, not by container width. Avoid single-word widows and orphans; balance heading lines. Keep labels and units together with non-breaking spaces.
- **Punctuation.** Use proper curly quotes, the ellipsis character, en and em dashes correctly; never straight quotes in finished copy; never an ellipsis in place of omitted copy in UI labels. Use the multiplication sign for dimensions and a proper minus where needed.
- **Numerals.** Tabular numerals in tables, metrics, timers, and counters; proportional figures in prose. Right-align numeric columns and align decimals; consistent units and separators.
- **Hierarchy details.** Use three levels (primary, supporting, metadata), not six. A heading is not decoration: if it labels nothing useful, remove it.
- **Type as voice in graphics.** In posters, covers, and editorial pieces, the typeface and its composition are part of the image: scale contrast, deliberate line breaks, cropped or layered type, and grid tension are valid when they serve the message. Never stretch, squeeze, outline, or add drop shadows to type unless the specific style world demands it.

### 6.4 Common typographic failures

- More than four visible sizes, headings differing by 2px, four weights, or mixed families with no role difference.
- Body text in 12px or light gray; centered paragraphs; lines over 90 characters; orphaned single words.
- Placeholder-style uppercase eyebrows, accenting one word in a headline with color or italic, meta strings joined with middle dots, or arrows appended to labels as decoration.
- CJK faux bold, negative tracking, tight line height, or wrong punctuation.
- Loading critical fonts late with no metric fallback; loading five weights for a brochure page.
- Unreadable text placed directly over busy imagery without a scrim or quiet zone.

## 7. Color, contrast, and tone

### 7.1 Choosing a palette

- **Start from meaning.** Derive color from the subject, brand, mood, and viewing context before reaching for a preset. Ask what the piece should feel like and what the audience should notice first; choose temperature, saturation, and value range from that.
- **Decide value first.** Design in grayscale mentally: dominant tone, secondary tone, accent tone. If the value structure fails without hue, color will not save it. Use a thumbnail or squint test.
- **Use harmony with dominance.** Monochrome, analogous, complementary, split-complementary, and triadic relationships are tools, not equal-weight formulas. One family dominates, one supports, one accents. Never distribute three colors at equal area and saturation.
- **Neutrals carry the design.** Most of the surface is neutral: canvas, surfaces, borders, primary ink, muted ink. Tint neutrals 2–6% toward the brand hue so they feel related; pure gray feels sterile and heavy tint feels muddy. Warm neutrals feel human and editorial; cool neutrals feel technical and precise.
- **One accent, about 10% of the area.** Reserve the accent for primary actions, links, selection, focus, and at most one data series. Accent hover/active states shift within the same hue. Never use the accent as a large background.
- **Saturation discipline.** High saturation is a spotlight; keep it small and rare. Large fields use lower saturation. Pastels need darker text or realistic contrast checks; deep dark palettes need lifted surfaces and softened accents.
- **Semantic colors are separate.** Success, warning, danger, and info have their own roles and hues; they never double as brand accents and never appear decoratively.
- **How to derive from references.** Take the reference's hue family, temperature, value range, accent frequency, and material logic — not a single eyedropper pixel. Build a coherent role set and test it on the actual surfaces, not on a swatch sheet.
- **Test for color blindness.** Never let red versus green, blue versus purple, or similar values be the only distinction. Use lightness steps, labels, icons, and patterns. Prefer palettes that separate in grayscale.

### 7.2 Color roles and application

- **Semantic roles only in components.** Define canvas, surface, raised surface, text, muted text, border, strong border, accent, accent hover, accent soft, on-accent, focus, danger, success, warning; components reference roles, never raw colors.
- **Light and dark are two palettes.** Build both intentionally; never invert. In dark mode surfaces lighten with elevation, text is near-white rather than pure white, borders are faint light lines, accent is lightened and slightly desaturated, and depth comes from tone and light borders rather than black shadows.
- **On colored surfaces, tint.** Secondary text on a colored fill is tinted from that hue or from the foreground, never neutral gray.
- **Gradients and translucency.** Gradients stay in one hue family with low contrast and never sit behind text without a scrim. Glass or blur is allowed only when the world calls for it, contrast passes against the worst-case backdrop, and a solid fallback exists.
- **State colors shift, not multiply.** Hover, active, and focus increase contrast or move deeper within the same hue. Do not introduce a new color for a state.
- **Data color.** Use a color-blind-safe series palette with a small number of series, vary lightness as well as hue, label directly where possible, and keep the same color mapping across comparable charts.

### 7.3 Contrast and legibility

- **Contrast is structural, not just accessibility.** Contrast of value, size, weight, saturation, shape, and space tells the eye where to look. The focal element gets the strongest contrast; supporting elements quiet down; backgrounds recede.
- **WCAG minimums.** Body text, labels, placeholders, and form values need 4.5:1 against their background; large text (≥24px, or ≥18.66px bold) needs 3:1; icons, meaningful borders, focus indicators, and chart lines need 3:1. Verify worst-case pixels over images, gradients, and translucency.
- **Muted text still must pass.** "Subtle" is not an excuse for failing body copy. Disabled controls are exempt from the ratio but must remain identifiable.
- **Never color alone.** Errors, required fields, selection, status, links, chart series, and current state pair color with text, icon, shape, underline, or position.
- **Focus and states.** Focus rings need 2px thickness and 3:1 against adjacent colors. Hover and active states increase contrast or differentiate by more than slight tint.
- **Scrims and overlays.** Text over imagery needs a scrim, quiet zone, or solid panel strong enough at the brightest and busiest pixel, not at an average screenshot value.
- **Print and physical media.** Check contrast under real lighting, paper tone, and ink absorption. Dark inks on textured or glossy stock shift; very fine light type on dark fills fills in. Keep minimum type sizes for print and ensure essential copy stays readable in grayscale.
- **Value structure in art.** Use a clear light–dark arrangement (notan): group values into a few readable masses before adding color, detail, or texture. If the thumbnail reads as gray mush, the composition is not finished.
- **Contrast fatigue.** Do not make everything high-contrast neon. Contrast is relative: quiet areas make the focal point louder. Reserve the strongest contrast for the one thing that matters most.

## 8. Cohesion and visual systems

- **Tokens are the contract.** Color, spacing, radius, type, shadow, motion, and target sizes exist as named roles and are used everywhere. A raw hex, a 7px margin, or a stray 13px size is a defect.
- **One accent, one radius language, one surface strategy, one icon language.** Pick two or three radius steps and stay there; nested radii step down with padding or go square. One separation method dominates (tone, hairlines, or shadows) and elevation stops at two levels. Do not mix sharp and heavily rounded shapes without a role distinction.
- **One transition language.** Hover, active, focus, selection, disabled, and loading shifts look the same everywhere and use the same duration classes. Hover never moves layout.
- **Gradual hierarchy.** Adjacent levels step size, weight, and contrast plausibly. Do not put a 12px pale caption beside a 32px black headline without intermediate levels. Emphasis comes from consistent steps, not random jumps.
- **Steady edges.** Sections and screens share margins, heading alignment, spacing rhythm, and component treatment. Changing background tone or density between sections is fine; changing type scale, radius, or accent family mid-piece is not.
- **Derive distinctiveness from subject.** Avoid generic default worlds: cream canvas with high-contrast serif and terracotta, near-black with acid green, dense broadsheet rules as a reflex, or the identical rounded card kit with one radius and soft shadow on everything. Each is valid when the brief or content earns it; none is neutral.
- **Variety inside a system.** Keep the DNA constant — palette, type roles, grid logic, edge language, motion character — and vary composition, density, and emphasis between sections or pieces so the series breathes without breaking identity.
- **Across media.** A campaign, app, poster, social set, and image prompt series share the same palette, type roles, compositional rules, and tone, re-solved for each medium's constraints.
- **Optical quality.** Text needs less padding than boxes; buttons need more horizontal than vertical padding; icons often need a 1px optical shift; icon-and-label lockups balance by visual weight. Fix imbalance with small optical corrections, not by bending the system.

## 9. Surfaces, depth, iconography, and imagery

- **Depth is functional.** Use elevation for floating things — menus, popovers, modals, dragged items — not for static cards. Static surfaces separate by tone or hairline first.
- **Separation choices.** Choose tonal contrast, 1px hairlines around 8–14% ink, or layered soft shadows as the main method. Do not stack strong border and strong shadow on one surface. Shadows carry an offset and a soft blur; avoid hard offset shadows outside an explicit brutalist direction.
- **Material logic.** Glass, grain, texture, gradients, or glow belong only when they are part of the committed visual world and survive contrast checks. Texture is never a substitute for composition.
- **Iconography.** One open-license SVG family or authored set, self-hosted, one stroke width, sizes 16/20/24, inheriting current text color. Never use emoji or Unicode glyphs as icons; never mix filled and outlined styles arbitrarily. Record licenses; brand logos use official assets.
- **Imagery is content.** Use real, purposeful images with consistent crop rules, aspect ratios, and tonal treatment. Preserve the subject's focal point during crops; reserve dimensions to avoid layout shift; provide concise alt text for meaningful images and hide decorative ones.
- **Illustration and art direction.** Choose one coherent stylization: shape language, line weight, texture, detail hierarchy, and color range stay consistent across a set. A single illustration style per surface, not a collage of unrelated styles.
- **Avatars, thumbnails, and placeholders.** Use real assets when available; otherwise build intentional fallbacks (initials, geometric patterns, agreed placeholders) that fit the system — never generic gray blobs or unrelated stock.
- **Data graphics.** Choose the chart from the question: comparison uses bars or lines, distribution uses histograms, parts use stacked bars sparingly, trend uses lines. Start axes at meaningful baselines, label directly, keep scales consistent, remove decorative gridlines, and make charts readable without color.
- **Stability.** Images and media carry explicit dimensions or aspect ratio. Below-fold media lazy-loads; above-fold critical media and fonts get priority. Lists beyond roughly 50 items virtualize. Reserve async space so nothing shifts.

## 10. Motion design

### 10.1 Purpose and restraint

- **Motion must do one of five jobs.** Orient (where did this come from), confirm (the action happened), explain (how state changed), direct attention (one important change), or express character (brand tone). If it does none, delete it.
- **One signature moment per surface.** Spend boldness once: one orchestrated entrance, one meaningful transition, or one expressive interaction. Everything else stays quiet feedback.
- **High-frequency actions stay instant.** Saves, toggles, row hovers, typing, and navigation feedback should feel immediate and not cinematic.
- **Respect attention.** No autoplaying decorative loops that compete with content, no forced intro, no scroll-jacking, no blocking overlays. Motion should never delay a task.

### 10.2 Timing, easing, and physics

- **Duration by change.** UI feedback 80–200ms; menus, tooltips, and small state shifts 120–200ms; modals and drawers 200–300ms; page transitions 250–400ms; longer than 400ms needs a cinematic or storytelling reason. Small moves are quick; large distances may run slightly longer.
- **Easing by direction.** Entrances and appearing elements use ease-out (fast start, soft landing); exits use ease-in (decisive departure); movement between two positions uses ease-in-out; continuous progress and shimmer use linear. Avoid linear for spatial movement.
- **Origin and continuity.** New content enters from where it logically comes from: menus from their trigger, drawers from their edge, expanding panels from the control that opened them. Exit reverses entrance. Set transform origin where the motion should physically start.
- **Mass and speed.** Small lightweight controls move faster than large panels. Big surfaces slide subtly; tiny controls move crisply. Never give a toggle the timing of a billboard.
- **Springs are for direct manipulation.** Use bounce or spring only for dragged, swiped, or physics-driven elements, never for routine interface feedback. Product UI stays composed.
- **Stagger sparingly.** Stagger list items or headline lines only on first reveal, 20–40ms per item, capped around eight; never stagger every re-render or hover.

### 10.3 Choreography

- **Enter–exit pairing.** Every entrance has a matching exit; every expanded state has a collapse. Animate transform and opacity; avoid layout properties, width, height, top, left, and margin.
- **Choreograph by hierarchy.** Primary change moves first and most; supporting elements follow with smaller amplitude or slight delay; background stays still. Total entrance under roughly 600–800ms.
- **Shared elements.** When an item becomes a detail view, the shared element or its position continues between states so the user understands the relationship. Preserve scroll and focus context where possible.
- **Loading to content.** Use skeletons that match final layout; crossfade to content; avoid spinner flashes by delaying short spinners and keeping them visible long enough to register.
- **Micro-interactions.** Button press shifts 1px or darkens over about 80–120ms; toggle thumb travels 150–200ms while track color changes together; checkbox check draws or fades quickly; copy confirmation swaps icon for about 1.5 seconds; row hover tints subtly and never reflows.
- **Kinetic typography and graphic motion.** Time text to reading speed, reveal by meaning, hold key lines long enough to read, keep captions and safe zones for social formats, loop seamlessly, and make the story understandable muted. Sound is optional, never required to understand.
- **Reduced motion.** Remove parallax, auto-movement, and stagger; replace movement with short opacity or instant state changes; keep all content visible and functional.

### 10.4 Performance and access

- Prefer CSS transitions; for scripted motion, batch reads and writes, avoid layout thrash, and keep animations on compositor-friendly properties. Cap concurrent effects; do not animate large blurs, heavy shadows, or filters over lists.
- Animations must be interruptible: user input during motion is accepted, not queued behind it. Never animate layout properties or use `transition: all`.
- Autoplaying motion longer than about five seconds alongside content needs pause, stop, or hide controls. No flashing above three times per second. Autoplay sound is always wrong outside explicit media playback.
- Test on mid/high loads and low-end devices; 60fps is the target, and reduced motion is a required path, not a fallback.

## 11. Interaction, click targets, and states

- **Hit areas.** Touch targets are at least 44×44px; pointer targets are at least 24×24px and should be 32–40px for comfortable desktop use. The clickable area is the full hit box, not the visible glyph: pad small icons and compact controls until the box meets the minimum. Keep at least 8px between adjacent targets.
- **Whole-surface click.** Rows, list items, and navigation entries are clickable across their full width; a card is clickable only when it has one destination or action, and it must look clickable.
- **Icon-only controls.** Give them a 32–40px hit box, an accessible name, and a tooltip. Never make a critical action available only as a tiny glyph. Never let a tiny visual close button have a tiny hit target.
- **Affordance matches reality.** Anything that looks clickable is clickable; anything clickable looks interactive through cursor, hover, boundary, or label. A surface that is sometimes a link and sometimes not is a lie.
- **One primary action.** Secondary actions are quieter by fill, weight, and placement, not by shrinking below usability. Destructive actions look destructive and sit apart from the primary.
- **State coverage.** Every interactive element has default, hover, active, focus-visible, disabled, and where relevant loading and selected states. Every async region has loading, empty, error, and success states. Every list handles one item, many items, and extremely long content.
- **Focus is sacred.** Focus-visible shows a 2px ring with 2–3px offset and at least 3:1 contrast against adjacent colors. Never remove the outline without a replacement. Focus order follows visual order; focus traps exist only inside modals; Escape closes overlays and returns focus to the trigger.
- **Hover is a hint, not a door.** Everything revealed by hover is reachable by keyboard and touch. Nothing moves under the cursor, reorders on focus, or appears above the element being clicked.
- **Native controls and keyboard.** Enter submits from a single-line input; Ctrl/Cmd+Enter submits from a multiline field; Space toggles; Escape cancels overlays; links navigate and support modifier-click; buttons act. Never block paste. Never let a click-only handler stand in for a native control; never put click handlers on non-interactive elements without keyboard behavior and semantics.
- **Tooltips and disclosure.** Delay the first tooltip in a group briefly, then show peers instantly. Tooltips never hold the only copy of required information. Options that open a follow-up dialog end with an ellipsis; loading states also end with an ellipsis.
- **Touch and drag.** Suppress double-tap zoom on controls, contain overscroll inside modals and drawers, disable selection and set dragged items inert during drag, and provide tap and keyboard alternatives for drag, swipe, pinch, and path gestures.
- **URL and focus state.** In web apps, reflect filters, tabs, pagination, sorting, and expanded panels in the URL so refresh, sharing, and Back/Forward work; Back restores scroll position. Autofocus a single primary input on desktop, never on mobile, and never steal focus while typing.
- **Feedback and loading.** Under 100ms feels instant; under 300ms feels responsive; over 1s needs visible progress; over 10s runs in the background with a way to leave. Use skeletons for content and inline progress for actions. Keep the trigger's width and original label visible beside a spinner — never replace its label with "Loading". Optimistic updates reconcile with the server and roll back visibly or offer undo on failure.
- **No dead ends.** Every error, empty, success, and completion state offers the next step, recovery, or exit.
- **Media behavior.** Information-bearing media needs captions, transcripts, or descriptions and keyboard-operable controls; decorative media is hidden from assistive tech. Prefer muted inline video over animated image formats and provide a still fallback.

## 12. Accessibility — the non-negotiable floor

- **Semantics first.** Use real semantic elements and native controls: buttons are buttons, links navigate, inputs have labels, headings outline the content, landmarks divide the page. Add ARIA only when no native element expresses the role, state, or relationship.
- **Accessible names.** Every control has a programmatic name. Icon-only controls get an accessible label plus a visible tooltip. Decorative imagery is hidden from assistive tech; meaningful images have concise alt text. Set the page language.
- **Structure.** One top-level heading per page with ordered headings; labels on regions; a skip-to-content link on pages with repeated navigation; anchor targets with enough scroll margin that sticky chrome does not cover them; page title matches the current screen.
- **Color and contrast.** Meet the contrast minimums in section 7.3; never use color alone; ensure focus indicators, selection, and charts are distinguishable without hue.
- **Keyboard complete.** Every feature works from the keyboard alone. Tab visits interactive elements in visual order; focus is always visible and unobscured; sticky headers, banners, footers, and overlays never cover the focused element; focus is never trapped outside a dialog; shortcuts do not hijack assistive or browser keys.
- **Dialogs and overlays.** Use the dialog role and modal state, label by the visible title, move focus inside on open, trap focus while open, close on Escape, return focus to the trigger, contain overscroll, and keep the background inert.
- **Forms.** Every field has a persistent visible label — never a placeholder as the sole label — and the label is clickable or shares one hit target with its control. Keep submit enabled until submission begins; validate on submit and blur, not by blocking typing; move focus to the first invalid field on submit; associate errors with fields, describe the cause in text, and preserve values. Set meaningful names, autocomplete, input type, and input mode; disable spellcheck for emails, codes, and usernames. Mark required fields once, in text, not color-only.
- **Dynamic feedback.** Announce async status, validation, and toast messages through polite live regions without stealing focus. Expose busy, loading, selected, expanded, and disabled states programmatically. Do not rely on visual-only indicators.
- **Targets and gestures.** Meet the hit-area minimums from section 11; keep targets apart; provide single-pointer alternatives for every path, multitouch, or motion gesture.
- **Motion and media.** Respect reduced-motion; provide pause/stop/hide for auto-moving content; no flashing above three times per second; captions and transcripts for information-bearing audio/video; keyboard-operable media controls.
- **Zoom and reflow.** At 200% zoom and 320px width, content stays readable and operable without two-dimensional page scrolling, clipped text, or overlapping controls. Support increased text spacing and text resize without loss of content.
- **Cognitive access.** Plain language, one concept per term, visible labels, consistent navigation, clear errors, and generous time limits. Never expire a dialog while it is being read without warning and a way to extend. Do not rely on memory across steps when the needed context can stay visible.
- **Verify with tools and people.** Walk the keyboard path, check computed contrast in both themes, test with a screen reader over the main flow, and inspect at 200% zoom. Automated checks catch some issues; judgement and real use catch the rest.

## 13. UX, content, and copywriting

- **Answer in two seconds.** Where am I, what can I do here, and what happens if I do it? If the screen cannot answer, fix structure and labels before styling.
- **Labels name outcomes.** Buttons say the result in the user's words — save changes, create project, delete three files — never OK, Submit, Confirm, or Yes. One verb per button. A dialog's buttons must still make sense with its title hidden.
- **One name through the flow.** The button, its loading state, its confirmation, and the resulting state use the same verb and noun. An action called "Publish" shows "Publishing…" and "Published". Never rename a concept between screens, labels, and messages.
- **One language, one term.** Use one UI language and one term per concept everywhere. Synonyms read as different features. Replace internal system names with the user's words.
- **Errors do not apologize or blame.** State what happened, why if known, and what to do next, next to the cause. No filler, no vague "Something went wrong" when a cause and fix are known, no internal codes as the only explanation.
- **Empty states teach.** Say what belongs here, why it matters, and offer exactly one primary action. Never show a bare table with headers or the word "No data".
- **Ask once and prefill.** Never request the same information twice or in two places. Prefill what the system knows. Choose safe, sensible defaults.
- **Never lose work.** Auto-save drafts where appropriate, warn on unsaved changes, and never destroy typed text when a dialog or error appears.
- **Make numbers explicit.** Show counts, progress, and steps in figures — results found, items done, steps remaining. Format dates, times, and numbers for the user's locale; use proper punctuation, ellipsis characters, and non-breaking spaces in units, shortcuts, and brand names.
- **Resilient content.** Design every container for short, average, and very long content: wrap, clamp, truncate with a way to read the full value, or scroll inside a controlled region. Handle empty, sparse, dense, and error states. Balance headings and avoid widows.
- **Forms behave predictably.** Keep submit enabled until the request starts; validate on submit and blur; keep errors inline and focus the first invalid field; never clear input after error; warn before leaving with unsaved input; keep values across re-renders and hydration.
- **Navigation orientation.** Active navigation, page title, and breadcrumb agree. The nav label and the destination title use the same words. Depth beyond two levels uses breadcrumbs or search.
- **Disabled is explained.** Disable a control only when the reason is obvious; otherwise keep it enabled, validate on submit, or state the reason next to it. Never hide a control merely to show it is unavailable.
- **Progressive disclosure.** Common actions visible; rare actions in a clearly labeled overflow or secondary step. Never hide required fields or primary paths.
- **Native behavior is UX.** Enter submits, Escape cancels, Tab moves forward, Back works, Ctrl/Cmd+Z undoes, scrollbars scroll, selection and caret behave normally. Do not fight muscle memory.
- **Tone and voice.** Plain verbs, sentence case, active voice, no hype, no filler. Match the brand's tone but never at the cost of clarity. Each piece of copy does one job: explain, label, guide, or confirm.
- **Never fabricate.** No invented testimonials, metrics, customer logos, product screenshots, availability claims, or policies. If real content is missing, use clearly marked placeholder copy that names what is needed and keep its shape realistic.
- **No dead ends.** Every state offers a next action, recovery path, or exit.

## 14. Destructive actions and confirmations

- **Undo before confirmation.** Reversible actions happen immediately and offer undo. Confirmations are for irreversible, high-impact, or hard-to-reverse actions.
- **Confirmation anatomy.** The dialog names the exact object and consequence, uses a verb-first destructive label instead of OK or Yes, styles the destructive button as danger, and focuses the safe action by default. Escape cancels; clicking the backdrop never confirms. Focus is trapped and returned to the trigger.
- **"Don't ask again" option.** When an action is confirmed repeatedly and the consequence is bounded and recoverable, place an unchecked checkbox beside the confirmation actions whose label states the exact scope. It is unchecked by default, persists the preference, applies only to that action class and context, never silently re-enables itself, and can be turned back on in settings. Never offer it for irreversible data loss, account deletion, or bulk destructive operations; those keep a deliberate confirmation every time. The checkbox must be keyboard reachable with a visible label and a checked state visible without color.
- **Escalation by severity.** Reversible: act + undo. Risky but recoverable: confirm + remember option. Irreversible or large-scale: explicit confirmation naming count and consequence; for extreme loss, require typing the object name or re-selecting it. Never put a destructive action where the primary action usually sits.
- **Preserve input on error.** Show errors inline next to the cause with what happened, why, and the next step. Never clear typed content after an error.
- **Avoid confirmation fatigue.** Never confirm reversible actions, routine saves, or low-risk toggles. Never use a modal for inline edits or routine success; a toast naming what happened is enough. Destructive menu items are separated from normal items and marked with danger color and an icon or label.
- **Give recovery.** Where the platform allows, provide undo, recycle bin, version history, or a grace window before permanent deletion.

## 15. Posters, editorial, and art typography

- **One message, one image.** A poster or cover has one dominant idea readable in a glance. Support it with one secondary layer and quiet details, not a list of equal claims.
- **Design for viewing distance.** The headline or dominant image reads from across the room; supporting text from a few steps; details only up close. Size, contrast, and weight follow physical distance, not screen pixels.
- **Composition drives attention.** Use one dominant mass, strong scale contrast, deliberate negative space, directional lines, cropping, and edge tension. Place the focal point where it can be discovered quickly; asymmetry carries energy, symmetry carries calm — choose from the message.
- **Grid with tension.** Use visible or invisible columns, margins, and baseline alignment as structure, then break the grid once, purposefully, for the key message. Accidental near-alignments read as mistakes.
- **Type is image.** Treat headline typography as a designed form: deliberate line breaks by sense, strong scale relationships, tight display tracking at large sizes, limited palettes, and confident negative space. Do not stretch or distort type to fill space.
- **Color for print and display.** Build value structure first; keep two or three dominant colors plus one accent, account for paper tone and lighting, and check contrast in grayscale. Design for the actual final size and medium.
- **Editorial rhythm.** Body measure 60–75 characters; consistent columns and baseline; captions close to their images; folios and furniture quiet; pull quotes and callouts create pacing, not clutter. Alternate dense and open spreads; let images bleed or sit within margins deliberately.
- **Print production.** Respect bleed (commonly 3mm), safe margins, trim, fold, and binding gutter. Supply 300dpi-at-final-size raster art, vector type/logos, consistent ICC color, and readable minimum type sizes. Check the printed proof or realistic preview, not just the RGB screen.
- **Series and identity.** A poster set, magazine, or campaign keeps shared grid logic, type roles, palette, and image treatment while varying composition and density. One piece implies the series; one series implies a reusable system.
- **Concept over decoration.** Find the visual metaphor or tension in the subject itself. Avoid stock slogans, generic gradients, floating shapes, and effects that could belong to any product. One surprising, well-executed move beats five decorative ones.
- **Accessibility in graphics.** Keep text contrast sufficient, avoid essential text over busy imagery, use legible type sizes, and provide alt text or described versions when published digitally.

## 16. Illustration and image-generation prompts

### 16.1 Art direction before words

- **Decide what the image must do.** Identify its purpose (hero, editorial illustration, icon, texture, poster visual, concept reference), audience, aspect ratio, where text will overlay, and what must be instantly legible.
- **Choose one visual idea.** Subject + action + point of view + mood. One focal point, one visual hierarchy, one dominant style. Do not stack multiple unrelated ideas into one frame.
- **Compose first.** Decide framing, camera angle or viewpoint, subject placement, scale, foreground/midground/background layers, leading lines, negative space for copy, and cropping. Describe the composition, not only the subject.
- **Ground the style in the subject.** Choose medium (photography, oil, gouache, risograph, vector, 3D, pencil, ink), texture, line quality, color range, lighting logic, and era from the subject's world. Vague praise adjectives add nothing.
- **Plan the series.** Define a reusable style block (medium, palette, lighting, texture, lens, composition habits) and a variation matrix (subject, action, crop, background) so multiple images stay consistent.

### 16.2 Prompt architecture

- **Order by visual priority.** Subject and action first; composition and camera second; medium and technique third; lighting fourth; color and atmosphere fifth; constraints, aspect ratio, and exclusions last.
- **Use concrete visible nouns and verbs.** Describe what is in frame, what it is doing, where it sits, how it is lit, and how it is rendered. Replace subjective praise words (beautiful, stunning, masterpiece, ultra-detailed, 8K, trending) with observable qualities: material, light direction, lens, texture, palette, geometry.
- **Keep the prompt coherent.** Limit to roughly three to six dominant clauses. Do not combine contradictory media, lighting, or styles. Every added descriptor must support the same concept.
- **Specify framing and output.** State aspect ratio, full/half/close-up framing, background treatment, negative space, and crop preferences. State what must not appear only when it prevents a likely failure or protects layout.
- **Constraints and ethics.** Avoid imitating a named living artist's style as a shortcut; describe the desired traits instead. Avoid stereotypes, real identifiable people without permission, trademark misuse, and content that violates platform policy. Treat cultural symbols with care.
- **Iterate one variable at a time.** Compare against the intent; change only the failing dimension (composition, light, palette, medium, detail) before adding more words. If an edit is local, describe the preserved parts and the one changed part. Do not pile on edits and lose the working qualities.
- **Control consistency.** Reuse the style block, reference images, seeds, and character descriptions across a series. For character sets, fix proportions, outfit details, palette, and rendering; vary pose, framing, and action.
- **Check the result.** Verify focal point, value structure, text/negative space, anatomy and perspective, edge quality, repetition artifacts, and unintended text or watermarks. Regenerate or edit rather than rationalizing a broken image.

### 16.3 Composition and visual quality for images

- **Value structure.** Group the scene into a few light and dark masses (notan) so the focal point separates immediately even in grayscale.
- **Depth layers.** Use foreground, midground, and background separation through scale, overlap, atmospheric perspective, and focus. Avoid a flat everything-sharp frame unless the graphic style calls for it.
- **Lighting logic.** Choose a clear light source, direction, quality (hard/soft), and color temperature; keep shadows consistent with it. Lighting is a compositional tool: it directs the eye and sets mood.
- **Color harmony.** One dominant color family, one supporting tone, one accent. Control saturation so the accent stays scarce. Check that grayscale values still read.
- **Detail hierarchy.** Highest detail and sharpest edges at the focal point; simplify or soften the rest. Clutter everywhere destroys focus.
- **Focal clarity.** One subject or interaction leads; everything else supports it. Avoid competing centers, tangent edges, awkward crops, and busy backgrounds behind text.
- **Stylization coherence.** Shape language, line weight, texture, rendering, and proportion belong to one world. Mixing realistic and cartoon rendering without intent reads as error.

### 16.4 Illustration and graphic art specifics

- **Vector and icon sets.** Consistent stroke or fill logic, geometry, corner rounding, optical sizing, and metaphor style. Icons share one visual grammar across a set.
- **Editorial illustration.** Interpret the idea, not the literal noun. Use metaphor, scale contrast, and a clear focal gesture; leave breathing room for headline and caption if composed for layout.
- **Character and environment design.** Define silhouette, proportions, costume logic, palette, and world rules; keep them consistent across poses and views; design readability at thumbnail size.
- **Texture and finish.** Use grain, halftone, paper, brush, or glow deliberately and consistently; never stack every texture as a shortcut to richness.

## 17. Platform and output adaptation

- **Web.** Responsive reflow, semantic markup, URL state, native keyboard behavior, themed browser surfaces, accessible focus, font fallback metrics, lazy media, no page-level horizontal scroll at 320px.
- **Desktop apps (Qt/QML, Win32/WPF, macOS).** Follow OS conventions first: native chrome, real menus, shortcuts, context menus, system accent and theme, high-DPI scaling, denser controls and rows than web, effective focus and keyboard access. QSS has a CSS subset without shadows or transitions — use QML effects or a theme singleton when those are needed; never fake native chrome across platforms.
- **Mobile.** Touch targets 44px minimum, safe-area insets, thumb reach for primary actions, inputs 16px minimum, no hover-only behavior, bottom sheets and drawers contained.
- **Print and packaging.** Work at final physical dimensions, mind bleed, trim, folds, minimum type sizes, ink coverage, dot gain, paper tone, CMYK or spot constraints, and signature/panel structure. Check a printed proof where possible.
- **Motion and video formats.** Design for the destination aspect ratio (16:9, 9:16, 1:1, 4:5) and safe zones; keep captions, legibility, and muted comprehension; plan loop points and holds; adapt transitions rather than cropping a landscape animation into vertical.
- **Image prompts.** Match aspect ratio, resolution intent, text overlay space, platform style, and series consistency. Specify negative space and cropping where the output is composed with copy.
- **Cross-medium reuse.** Translate the system, not the pixels: a UI palette becomes a print palette with print-safe values; a poster composition becomes a social crop; a hero illustration becomes a prompt style block. Re-solve for the medium's constraints while preserving hierarchy, palette, type voice, and tone.
- **Design tokens.** Carry color, type, space, radius, shadow, motion, and target sizes as named roles across platforms; document and implement once; adjust only for platform metrics.

## 18. Hard bans

Never ship these unless the user's explicit brief demands it:

- Nested cards, or cards used as the default structure for every section.
- Duplicate elements within one screen or piece: a second primary action, the same destination twice, the same statistic or message in two regions, or two sections making the same point.
- Primary content or action buried below decoration, a large hero, or the fold while decoration takes the most prominent position.
- The centered hero with three equal feature cards, gradient blobs, and colored icon squares as a page formula.
- Generic default worlds chosen without regard to subject: cream canvas with high-contrast serif and terracotta, near-black with acid green, dense broadsheet rules as reflex, identical rounded card kits with one radius and soft shadow on everything.
- Eyebrow labels with no function; tracked uppercase labels as decoration; section numbers unless the content is truly sequential; accenting one word in a headline with color, italic, or a different face; meta strings joined by middle dots; arrows appended to labels; monospace as costume.
- Gradient text for emphasis, hero-metric templates and decorative statistics, fake HUD/cyberpunk/neon/scanline/glitch/random-hex/fake-terminal/particle/orb effects as a stand-in for an idea.
- Effect stacks: more than one signature moment, accent, or decorative material on one surface. Hard offset shadows or thick colored side borders outside explicit brutalist direction.
- Pure black text on pure white, low-contrast gray body text, 12px body copy, unreadable text over imagery without a scrim.
- Shrinking fonts, padding, or hit areas to fit content instead of splitting into more menus, pages, or sections.
- Placeholder text as a label; errors far from their cause; disabled controls with no explanation; hidden required fields; hover-only actions; clickable non-semantic elements with no keyboard behavior.
- Confirmation dialogs for reversible actions, OK/Submit/Yes labels, destructive actions focused by default, "Don't ask again" for irreversible loss or bulk deletion.
- Full-screen spinners for partial updates; auto-advancing carousels; autoplaying sound; motion that ignores reduced-motion; auto-moving content over five seconds without pause or stop; flashing above three times per second.
- Emoji as icons, mixed icon families, mixed UI languages, invented testimonials or metrics, fake product screenshots, placeholder data presented as real.
- Layout-property animations, `transition: all`, scroll-jacking, and content that stays hidden until script reveals it.
- Blocking paste, refusing typed characters as validation, clearing forms after errors, silently dropping unsaved input.
- Sticky chrome covering focused elements or anchors; images and media without reserved dimensions causing layout shift.
- In graphics and prompts: stretched or distorted type; unreadable contrast for the viewing distance; overfilled posters with no focal point; keyword-soup prompts; contradictory style or lighting tags; empty hype words; named-artist imitation as a shortcut; garbled generated text treated as finished copy; cultural or trademark carelessness.
- Accessibility failures: missing labels, invisible focus, keyboard traps, color-only meaning, targets below minimum, no text alternative for media, zoom or narrow-width clipping.

## 19. Verification and definition of done

Check the whole deliverable against its own medium and against these gates:

- **Intent.** The brief is satisfied; one direction is committed; principles were reasoned from the subject, not copied from a template; any deviation from defaults is deliberate and documented.
- **Extrapolation.** Sibling components, states, themes, sizes, content lengths, locales, formats, and edge cases implied by the request are complete. No unfinished sibling or missing state remains.
- **Hierarchy and uniqueness.** One focal point and one primary action or message; the most important thing occupies the most prominent position; no duplicate elements; repeats only as legitimate content units; hierarchy survives blur, grayscale, and thumbnail.
- **Layout and whitespace.** Alignment is deliberate; spacing follows a scale with clear group separation; whitespace is generous; no page is crowded; overflow was split into more menus, pages, or sections; section rhythm varies.
- **Typography.** At most two families (three with mono), three weights, four visible sizes; body sizes and line heights meet minimums; headings step clearly; CJK rules respected; punctuation, quotes, numbers, and widows handled.
- **Color and contrast.** Palette roles are defined and used; accent stays rare; contrast passes 4.5:1 body / 3:1 large, icons, focus in both themes; color is never the only signal; grayscale value structure holds; dark mode is a real palette.
- **Cohesion.** One surface strategy, one radius language, one icon family, consistent transitions; no mid-piece style fracture; tokens cover color, type, space, radius, shadow, motion, hit sizes; components use only tokens.
- **Interaction.** Every interactive element has hover, active, focus-visible, disabled, and relevant loading/selected states; hit areas meet minimums; targets are spaced; rows and cards behave as they look; forms validate and focus correctly; no dead ends; URL state works on web.
- **Motion.** Motion has a purpose; timing and easing match the change; one signature moment at most; high-frequency actions stay instant; transforms and opacity only; interruptible; reduced-motion leaves content visible and usable; no flashing or blocking.
- **Accessibility.** Semantic controls and names; logical headings and skip link; full keyboard path; dialogs manage and return focus; live regions for async feedback; captions/transcripts for media; 200% zoom and 320px reflow without clipping or overlap; targets and gestures accessible.
- **UX and copy.** Labels name outcomes and keep one name through the flow; errors state what, why, and the fix; empty states teach; input is preserved; one language and one term per concept; no invented content; destructive actions are undoable or properly confirmed; any "don't ask again" is scoped, unchecked by default, persisted, and reversible.
- **Graphics and print.** One dominant message readable at the intended distance; composition and negative space controlled; type treated as designed image; bleed, safe zones, resolution, color, and minimum sizes respected; series shares DNA while varying composition.
- **Image prompts and illustration.** Prompt is specific, ordered, coherent, and free of empty hype; composition, value structure, lighting logic, palette, and focal clarity are intentional; series consistency is controlled; results are inspected for artifacts, anatomy, text, and suitability for copy overlay.
- **Performance and stability.** Images and media reserve dimensions; critical assets preload and below-fold assets lazy-load; fonts swap with matched fallbacks; long lists virtualize; no layout shift, jank, clipped text, console errors, or page-level horizontal scroll.
- **Visual check.** Inspect rendered output at 390, 768, 1024, 1280, and 1440 widths, light and dark themes, print or final-size preview where applicable, real content, longest strings, and reduced-motion mode. Fix failures in one batch and re-check.

A result is done when a first-time viewer understands what matters in seconds, every repeated element is intentional, and nothing looks left to chance.
