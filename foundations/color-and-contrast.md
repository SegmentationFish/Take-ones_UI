# Color, contrast, and tone

Color communicates before words do. Choose it from meaning and value structure, use roles to keep it consistent, and make contrast carry the hierarchy.

## Choosing a palette

- **Start from meaning.** Derive color from the subject, brand, mood, and viewing context before reaching for a preset. Ask what the piece should feel like and what the audience should notice first; choose temperature, saturation, and value range from that.
- **Decide value first.** Design in grayscale mentally: dominant tone, secondary tone, accent tone. If the value structure fails without hue, color will not save it. Use a thumbnail or squint test.
- **Use harmony with dominance.** Monochrome, analogous, complementary, split-complementary, and triadic relationships are tools, not equal-weight formulas. One family dominates, one supports, one accents. Never distribute three colors at equal area and saturation.
- **Neutrals carry the design.** Most of the surface is neutral: canvas, surfaces, borders, primary ink, muted ink. Tint neutrals 2–6% toward the brand hue so they feel related; pure gray feels sterile and heavy tint feels muddy. Warm neutrals feel human and editorial; cool neutrals feel technical and precise.
- **One accent, about 10% of the area.** Reserve the accent for primary actions, links, selection, focus, and at most one data series. Accent hover/active states shift within the same hue. Never use the accent as a large background.
- **Saturation discipline.** High saturation is a spotlight; keep it small and rare. Large fields use lower saturation. Pastels need darker text or realistic contrast checks; deep dark palettes need lifted surfaces and softened accents.
- **Semantic colors are separate.** Success, warning, danger, and info have their own roles and hues; they never double as brand accents and never appear decoratively.
- **How to derive from references.** Take the reference's hue family, temperature, value range, accent frequency, and material logic — not a single eyedropper pixel. Build a coherent role set and test it on the actual surfaces, not on a swatch sheet.
- **Test for color blindness.** Never let red versus green, blue versus purple, or similar values be the only distinction. Use lightness steps, labels, icons, and patterns. Prefer palettes that separate in grayscale.

## Color roles and application

- **Semantic roles only in components.** Define canvas, surface, raised surface, text, muted text, border, strong border, accent, accent hover, accent soft, on-accent, focus, danger, success, warning; components reference roles, never raw colors.
- **Light and dark are two palettes.** Build both intentionally; never invert. In dark mode surfaces lighten with elevation, text is near-white rather than pure white, borders are faint light lines, accent is lightened and slightly desaturated, and depth comes from tone and light borders rather than black shadows.
- **On colored surfaces, tint.** Secondary text on a colored fill is tinted from that hue or from the foreground, never neutral gray.
- **Gradients and translucency.** Gradients stay in one hue family with low contrast and never sit behind text without a scrim. Glass or blur is allowed only when the world calls for it, contrast passes against the worst-case backdrop, and a solid fallback exists.
- **State colors shift, not multiply.** Hover, active, and focus increase contrast or move deeper within the same hue. Do not introduce a new color for a state.
- **Data color.** Use a color-blind-safe series palette with a small number of series, vary lightness as well as hue, label directly where possible, and keep the same color mapping across comparable charts.

## Contrast and legibility

- **Contrast is structural, not just accessibility.** Contrast of value, size, weight, saturation, shape, and space tells the eye where to look. The focal element gets the strongest contrast; supporting elements quiet down; backgrounds recede.
- **WCAG minimums.** Body text, labels, placeholders, and form values need 4.5:1 against their background; large text (≥24px, or ≥18.66px bold) needs 3:1; icons, meaningful borders, focus indicators, and chart lines need 3:1. Verify worst-case pixels over images, gradients, and translucency.
- **Muted text still must pass.** "Subtle" is not an excuse for failing body copy. Disabled controls are exempt from the ratio but must remain identifiable.
- **Never color alone.** Errors, required fields, selection, status, links, chart series, and current state pair color with text, icon, shape, underline, or position.
- **Focus and states.** Focus rings need 2px thickness and 3:1 against adjacent colors. Hover and active states increase contrast or differentiate by more than slight tint.
- **Scrims and overlays.** Text over imagery needs a scrim, quiet zone, or solid panel strong enough at the brightest and busiest pixel, not at an average screenshot value.
- **Print and physical media.** Check contrast under real lighting, paper tone, and ink absorption. Dark inks on textured or glossy stock shift; very fine light type on dark fills fills in. Keep minimum type sizes for print and ensure essential copy stays readable in grayscale.
- **Value structure in art.** Use a clear light–dark arrangement (notan): group values into a few readable masses before adding color, detail, or texture. If the thumbnail reads as gray mush, the composition is not finished.
- **Contrast fatigue.** Do not make everything high-contrast neon. Contrast is relative: quiet areas make the focal point louder. Reserve the strongest contrast for the one thing that matters most.
