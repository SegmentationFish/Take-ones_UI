# Layout and composition

Layout turns ranked content into spatial order. Composition applies the same logic to pages, screens, posters, and images: align deliberately, balance visual weight, and lead the eye.

## Structure and rhythm

- **Spacing system.** Use a 4px base scale (4, 8, 12, 16, 24, 32, 48, 64, 96, 128) and keep margins, padding, and gaps on it except 1–2px optical corrections.
- **Grid and alignment.** Desktop interfaces use a 12-column grid with 24px gutters and 24–48px margins; mobile uses 4 columns with 16px gutters. Every element aligns to another element, a grid line, or a baseline. Accidental placement is a defect; optical alignment may override geometric alignment by 1–2px.
- **Proportion and balance.** Balance visual weight, not symmetry for its own sake. Asymmetry and deliberate imbalance create energy; distribute weight so no edge feels heavier without reason. Use simple ratios (thirds, halves, φ-like proportions) as tools, not formulas.
- **Reading path.** Order follows the task: top to bottom, start to end of the reading axis. Use alignment, scale, and directional cues to lead the eye; never ask the user to look backward for required information.
- **Grouping by proximity.** Space inside a group must be clearly smaller than space between groups, at least by a factor of two. Put more space above a heading than below it so the heading binds to its content. Container padding must be at least the gap between its children.
- **Prefer space to borders.** If added space separates two groups clearly, remove the divider. Use lines, cards, or fills only when space alone cannot express the boundary.
- **Section rhythm.** Alternate density, alignment, scale, or content type between consecutive sections. Never repeat one block formula three times in a row. Vary tempo: dense, calm, dense.
- **Consistent edges.** Share page margins and align parallel edges across a whole page or series. Mixing centered and left-aligned content in one section requires a functional reason.

## Composition beyond interfaces

- **Composition in graphics.** In posters, covers, and illustrations, apply the same ranking: one dominant mass, one secondary support, one quiet area. Control negative space as a shape, not as leftover room. Use scale contrast, overlap, cropping, leading lines, and edge tension deliberately. Keep tangents and accidental near-touches resolved.
- **Layout defaults by format.** Web content widths: 680–760px prose, 480–560px forms, 1120–1280px marketing, 1280–1440px app content. Desktop apps use denser metrics: 13–14px body, 28–36px controls, 32–40px rows. Print uses physical margins, columns, and baseline rhythm. Promote one element to break the grid only when it helps the message.

## Adaptation

- **Responsive behavior.** Reflow, never shrink. Stack columns, collapse navigation into a drawer or bar, convert wide tables to cards or contained horizontal scroll with a sticky key column. Test 390, 768, 1024, 1280, 1440 widths, 320px minimum, and ultra-wide.
- **Safe zones.** Respect mobile safe-area insets, print bleed and trim, platform UI overlays, caption zones in video, and clear space around logos.
- **Sticky elements.** At most two sticky layers per page; more steals the viewport. Sticky chrome never covers focused elements or anchor targets.
