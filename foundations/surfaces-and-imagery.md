# Surfaces, depth, iconography, and imagery

Surfaces establish order and depth establishes relationships. Icons and images carry the visual voice and must obey the same discipline as type and layout.

## Surfaces and depth

- **Depth is functional.** Use elevation for floating things — menus, popovers, modals, dragged items — not for static cards. Static surfaces separate by tone or hairline first.
- **Separation choices.** Choose tonal contrast, 1px hairlines around 8–14% ink, or layered soft shadows as the main method. Do not stack strong border and strong shadow on one surface. Shadows carry an offset and a soft blur; avoid hard offset shadows outside an explicit brutalist direction.
- **Material logic.** Glass, grain, texture, gradients, or glow belong only when they are part of the committed visual world and survive contrast checks. Texture is never a substitute for composition.

## Iconography and imagery

- **Iconography.** One open-license SVG family or authored set, self-hosted, one stroke width, sizes 16/20/24, inheriting current text color. Never use emoji or Unicode glyphs as icons; never mix filled and outlined styles arbitrarily. Record licenses; brand logos use official assets.
- **Imagery is content.** Use real, purposeful images with consistent crop rules, aspect ratios, and tonal treatment. Preserve the subject's focal point during crops; reserve dimensions to avoid layout shift; provide concise alt text for meaningful images and hide decorative ones.
- **Illustration and art direction.** Choose one coherent stylization: shape language, line weight, texture, detail hierarchy, and color range stay consistent across a set. A single illustration style per surface, not a collage of unrelated styles.
- **Avatars, thumbnails, and placeholders.** Use real assets when available; otherwise build intentional fallbacks (initials, geometric patterns, agreed placeholders) that fit the system — never generic gray blobs or unrelated stock.

## Data and stability

- **Data graphics.** Choose the chart from the question: comparison uses bars or lines, distribution uses histograms, parts use stacked bars sparingly, trend uses lines. Start axes at meaningful baselines, label directly, keep scales consistent, remove decorative gridlines, and make charts readable without color.
- **Stability.** Images and media carry explicit dimensions or aspect ratio. Below-fold media lazy-loads; above-fold critical media and fonts get priority. Lists beyond roughly 50 items virtualize. Reserve async space so nothing shifts.
