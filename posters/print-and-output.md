# Posters — print and output

Production is part of the design. A poster that only works on an uncalibrated monitor, at the wrong size, or with unreadable final pixels is unfinished.

## Print specification

- **Design at final size.** Set the document at the actual physical dimensions. Verify reading distance on paper, not just on screen zoom.
- **Bleed, trim, safe margins.** Extend background art to bleed (commonly 3mm beyond trim, confirm with printer), keep essential text and logos inside safe margins, and account for folds, binding, frames, mounting, and edge damage. Nothing critical should sit near the trim line.
- **Resolution and vectors.** Use vector type, logos, and line art wherever possible. Supply raster imagery at 300dpi at final placed size (or the printer's stated requirement); never upscale low-resolution images to pretend sharpness.
- **Color management.** Work in a consistent color space and ICC profile agreed with the printer; convert to CMYK or spot colors deliberately, control total ink coverage, and beware rich black versus registration black. Bright RGB colors (especially vivid greens, oranges, and blues) may shift in print — preview in the output profile.
- **Minimums.** Respect minimum readable type sizes, hairline stroke weights, and small reverse-out text (light on dark fills tends to fill in). Thick enough strokes and sufficient contrast matter more in print than on screen.
- **Paper and printing method.** Choose stock, weight, coating, and process (offset, digital, risograph, screen print, large-format) from the concept, budget, quantity, and desired tactile quality. Uncoated stock absorbs ink and dulls detail; glossy stock increases contrast and reflections; riso and screen print have their own registration and color logic.
- **Proofing.** Check a printed proof or realistic soft proof at final size under expected lighting. Verify color, contrast, fold positions, cut marks, bleed coverage, and fine text before mass production.
- **Exports.** Provide print-ready PDF/X or printer-specified format with embedded fonts or outlined text, correct page boxes (trim/bleed), and named layers if required. Keep an editable master.

## Digital poster and screen output

- **Multiple ratios, re-composed.** Provide dedicated compositions for vertical, square, horizontal, and story formats. Never crop the hero message accidentally; re-balance hierarchy and negative space per ratio.
- **Thumbnail readability.** The main message must read at thumbnail size in a feed before anyone taps. Check at 10–20% scale; if the focal point vanishes, increase scale or value contrast and cut secondary detail.
- **Safe zones.** Keep text and key imagery clear of platform UI, buttons, captions, profile areas, and rounded screen corners. Account for cropping by different apps.
- **Screen color and export.** Design with sRGB assumptions where appropriate; export at platform-appropriate pixel dimensions and compression without banding or smeared gradients. Avoid relying on subtle dark tones that clip on cheap displays.
- **Accessibility and digital delivery.** Provide alt text or a described version for screen-reader users; ensure contrast remains sufficient on typical screens; offer a plain-text event summary alongside the image where the poster carries essential information.
- **Version discipline.** Name files by concept, format, size, and version; keep masters and exports separable so a copy change does not require rebuilding every composition.
