# Color and type systems

Two systems carry most of the perceived quality. Build them once, record them in `DESIGN.md`, use them everywhere.

## Palette anatomy

Three layers, never skip one:

1. **Primitives** — raw ramps: accent 50–950, neutral 0–1000, plus fixed semantic hues.
2. **Semantic roles** — `canvas`, `surface`, `text`, `text-muted`, `border`, `accent`, `on-accent`, `focus`, `danger`.
3. **Components** — only semantic roles. A button never references `blue-600`; it references `accent`.

Build ramps in OKLCH for perceptual uniformity. If writing CSS by hand is faster, generate first:

```bash
node scripts/palette.mjs "#2f5fe0"        # accent + neutral ramps, hex + oklch
node scripts/palette.mjs "#0f766e" --css  # paste-ready custom properties
```

### Neutrals

- Pick the brand hue and tint neutrals 2–6% toward it. Pure gray reads sterile; heavy tint reads muddy.
- A neutral ramp needs 10–12 steps; product UI uses 5–6 of them.
- Warm neutrals (hue 60–90) feel editorial and human; cool neutrals (hue 240–270) feel technical. Match the brief.

### Accent

- One accent ramp. Use 600-ish for light-mode solid fills, 400-ish for dark-mode text/icons on dark surfaces.
- Keep a soft tint (`accent-soft`) for selected rows, badges, and subtle backgrounds.
- Do not derive semantic colors from the accent hue; users must distinguish "brand" from "danger".

## Semantic roles (starting point)

| Role | Light | Dark | Use |
|---|---|---|---|
| canvas | `#f7f7f5` | `#0b0c0e` | Page background |
| surface | `#ffffff` | `#131417` | Cards, panels, inputs |
| surface-2 | `#f1f1ee` | `#1a1c20` | Hover, wells, secondary panels |
| text | `#16181d` | `#e9eaec` | Primary ink |
| text-muted | `#5b616e` | `#a3a8b2` | Secondary copy that must pass 4.5:1 |
| text-subtle | `#6b707a` | `#8a909b` | Non-essential metadata/large text only |
| border | `#e3e3df` | `#262930` | Hairlines, dividers |
| border-strong | `#8b8b84` | `#5c6370` | Input borders, focusable edges |
| accent | `#2f5fe0` | `#8aa4ff` | Primary action, links, selection |
| accent-hover | `#2450c7` | `#a3b8ff` | Hover/pressed accent |
| accent-soft | `#e8edfb` | `#182340` | Selected rows, subtle highlight |
| on-accent | `#ffffff` | `#0b0c0e` | Text/icons on accent fill |
| focus | `#2f5fe0` | `#8aa4ff` | Focus ring |
| success | `#157f3d` | `#5cc98a` | Success text/icons |
| warning | `#9a6400` | `#e0a33e` | Warning text/icons |
| danger | `#c0362c` | `#ff7b72` | Destructive, errors |

Verify with `scripts/contrast.mjs` before shipping. Adjust hue/chroma, not just lightness, when a pair fails.

## Contrast rules (WCAG 2.2 AA)

| Content | Minimum |
|---|---|
| Body text, placeholders, form values | 4.5:1 |
| Large text (≥24px, or ≥18.66px bold) | 3:1 |
| Icons, meaningful borders, chart lines | 3:1 |
| Focus indicators | 3:1 against adjacent colors |
| Disabled controls | Exempt, but must remain identifiable |
| Target size | 24×24px minimum; 44×44 recommended |

- `#999` on white is 2.85:1 — fail. `#767676` on white is 4.54:1 — pass.
- Placeholder text is text: 4.5:1. Do not let browsers render it at 40% gray.
- Do not rely on color alone. Pair state with icon, text, underline, or shape.
- On colored surfaces, tint secondary text from that surface's hue or from the foreground; never drop to neutral gray.

## Dark mode

Dark mode is a separate palette, not `filter: invert()`.

- Surfaces get **lighter** with elevation: canvas `#0b0c0e` → surface `#131417` → raised `#1a1c20`.
- Text: `#e9eaec`, not `#ffffff`. Pure white on near-black is glaring and flattens hierarchy.
- Borders: 8–14% white, or explicit dark grays. Black shadows do nothing on black.
- Accent: lighten and slightly desaturate. A saturated 600 blue on black vibrates; use 400–450.
- Solid accent buttons may flip to dark text (`on-accent: #0b0c0e`) when the accent is light.
- Images and illustrations: dim ~5–10% or add a subtle border so they do not glow.
- Provide system, light, and dark options; persist the choice; set `color-scheme` so form controls and scrollbars follow.
- Test both themes for every screen, not just the home page.

## Accent discipline

- Accent covers roughly 10% of the screen. Links, primary buttons, active nav, selected rows, focus.
- Hover/pressed states shift the accent; they do not introduce a second color.
- Semantic colors are for meaning only. No red decoration, no green accent buttons.
- Data series palette: blue `#3b6cf0`, orange `#e07a3f`, teal `#2a9d8f`, purple `#7c5cff`, gold `#c9a227`, magenta `#d64f9e`. Vary lightness too, label series directly, and never use red/green as the only distinction.

## Gradients and transparency

- Gradients: one hue family, low contrast, never behind text without a scrim. A gradient is not a hierarchy strategy.
- Scrim for text over imagery: `linear-gradient(180deg, transparent 0%, rgba(0,0,0,.55) 100%)` or a flat overlay; verify 4.5:1 at the worst pixel.
- Glass: translucent surface + `backdrop-filter: blur(16–24px)` + 1px light border + a solid fallback (`@supports not (backdrop-filter: blur(1px))`). Verify contrast against the lightest and darkest backdrop, not a screenshot average.
- Do not place translucent panels over busy imagery and assume blur fixes readability.

## Type roles

| Role | Size | Line height | Weight | Tracking |
|---|---|---|---|---|
| display-xl | 48px / 3rem | 1.05 | 600 | −0.03em |
| display-lg | 36px / 2.25rem | 1.1 | 600 | −0.02em |
| display-md | 30px / 1.875rem | 1.15 | 600 | −0.02em |
| title-lg | 24px / 1.5rem | 1.25 | 600 | −0.01em |
| title | 20px / 1.25rem | 1.3 | 600 | −0.01em |
| body-lg | 18px / 1.125rem | 1.6 | 400 | 0 |
| body | 16px / 1rem | 1.6 | 400 | 0 |
| body-sm | 13px / 0.8125rem | 1.5 | 400 | 0 |
| caption | 12px / 0.75rem | 1.4 | 500 | 0.01em |
| overline | 11px / 0.6875rem | 1.2 | 600 | 0.08em (caps) |
| mono | 13px / 0.8125rem | 1.5 | 400 | 0 |

- Desktop product UI shifts body to 13–14px and body-sm to 12px; headings shrink about 20%.
- Marketing may use a larger display (up to 6rem); never let display exceed 6rem.
- Four visible sizes per screen is the ceiling. Most screens need three.
- Fluid display type, fixed body:

```css
.display { font-size: clamp(2.5rem, 1.8rem + 3.5vw, 4.5rem); }
.h1      { font-size: clamp(2rem, 1.4rem + 2.4vw, 3.5rem); }
.h2      { font-size: clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem); }
```

## Font stacks

```css
--font-sans: "Inter", "SF Pro Text", -apple-system, "Segoe UI Variable Text",
  "Segoe UI", "PingFang SC", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif;
--font-serif: "Source Serif 4", "Iowan Old Style", Georgia,
  "Songti SC", "SimSun", serif;
--font-mono: "JetBrains Mono", "SF Mono", "Cascadia Code", Consolas,
  "Liberation Mono", monospace;
```

- Pairing: one family with weights is safest. If pairing, contrast must be obvious — serif display + sans body, or grotesk UI + mono labels. Max two families (three only if mono is used for code).
- Marketing pages benefit from a distinctive display face; source and self-host it. The closest installed font is not a brand voice.
- Product UI can stay on system sans; consistency and rendering speed matter more than character.

## Loading and rendering

- Self-host variable fonts; subset to Latin + needed CJK ranges. CJK fonts are megabytes — do not load full families for one label.
- `font-display: swap`; preload the one font used above the fold; provide metric-matched fallbacks (`size-adjust`, `ascent-override`) to avoid layout shift.
- Never load more than two families or four weights on first paint.
- CJK: line-height 1.7–1.8; avoid negative letter-spacing; avoid weights below 400; use true CJK weights, never faux bold; keep punctuation full-width in Chinese copy.
- Numbers: `font-variant-numeric: tabular-nums` for tables, metrics, timers. Use proportional figures in prose.
- Underline links with `text-underline-offset: 2–3px` and `text-decoration-thickness: 1px`; theme the selection color.

## Common type errors

- Too many sizes and weights; headings that differ by 2px.
- Line length beyond 90ch; body text centered over four lines.
- Tiny gray text used for essential labels.
- Weight 300 on dark backgrounds (thin strokes disappear).
- Faux italic/bold on CJK.
- All-caps sentences with no tracking.
- Code font used as a personality.
- Fonts loaded late with visible reflow and no fallback metrics.
