# Platform and output adaptation

Each platform has its own conventions, physical constraints, and interaction habits. Carry the system across media, but re-solve the execution for the platform instead of scaling one artifact blindly.

## Digital platforms

- **Web.** Responsive reflow, semantic markup, URL state, native keyboard behavior, themed browser surfaces, accessible focus, font fallback metrics, lazy media, no page-level horizontal scroll at 320px.
- **Desktop apps (Qt/QML, Win32/WPF, macOS).** Follow OS conventions first: native chrome, real menus, shortcuts, context menus, system accent and theme, high-DPI scaling, denser controls and rows than web, effective focus and keyboard access. QSS has a CSS subset without shadows or transitions — use QML effects or a theme singleton when those are needed; never fake native chrome across platforms.
- **Mobile.** Touch targets 44px minimum, safe-area insets, thumb reach for primary actions, inputs 16px minimum, no hover-only behavior, bottom sheets and drawers contained.

## Physical and time-based media

- **Print and packaging.** Work at final physical dimensions, mind bleed, trim, folds, minimum type sizes, ink coverage, dot gain, paper tone, CMYK or spot constraints, and signature/panel structure. Check a printed proof where possible.
- **Motion and video formats.** Design for the destination aspect ratio (16:9, 9:16, 1:1, 4:5) and safe zones; keep captions, legibility, and muted comprehension; plan loop points and holds; adapt transitions rather than cropping a landscape animation into vertical.
- **Image prompts.** Match aspect ratio, resolution intent, text overlay space, platform style, and series consistency. Specify negative space and cropping where the output is composed with copy.

## Translation and tokens

- **Cross-medium reuse.** Translate the system, not the pixels: a UI palette becomes a print palette with print-safe values; a poster composition becomes a social crop; a hero illustration becomes a prompt style block. Re-solve for the medium's constraints while preserving hierarchy, palette, type voice, and tone.
- **Design tokens.** Carry color, type, space, radius, shadow, motion, and target sizes as named roles across platforms; document and implement once; adjust only for platform metrics.
