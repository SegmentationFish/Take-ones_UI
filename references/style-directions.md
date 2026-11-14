# Style directions

Seven tested presets. Choose one, derive tokens, execute it completely. Never blend.

| Preset | Best for | Mode fit | Expression | Density | Motion |
|---|---|---|---|---|---|
| Quiet Minimal | SaaS, dev tools, desktop shells | Operate, Persuade | 2 | 3 | 1–2 |
| Warm Editorial | consumer, content, AI products | Persuade, Read | 3 | 2 | 2 |
| Swiss Editorial | portfolios, agencies, brand | Persuade, Experience, Read | 5 | 2 | 2 |
| Enterprise Calm | admin, B2B, data, desktop | Operate, Read | 1 | 4 | 1 |
| Glass Depth | creative tools, media, showcases | Experience, Persuade | 4 | 2 | 3 |
| Expressive Brutalist | creative brands, events, portfolios | Persuade, Experience | 5 | 3 | 2–3 |
| Precision Tech | dev tools, AI, hardware, technical SaaS | Operate, Persuade | 2 | 3 | 1–2 |

If a reference exists, it beats every preset. Extract from it: hue family, type genre (grotesk / humanist / serif / mono), radius range, border vs shadow, density, motion character. Then use the closest preset only as a starting token set.

## 1. Quiet Minimal

**Character:** calm, precise, expensive restraint. Linear/Raycast/Apple-adjacent. The interface recedes; the work leads.

| Token | Light | Dark |
|---|---|---|
| canvas | `#f7f7f5` | `#0b0c0e` |
| surface | `#ffffff` | `#131417` |
| surface-2 | `#f1f1ee` | `#1a1c20` |
| text | `#16181d` | `#e9eaec` |
| text-muted | `#5b616e` | `#a3a8b2` |
| border | `#e3e3df` | `#262930` |
| accent | `#2f5fe0` | `#8aa4ff` |
| accent-ink | `#2f5fe0` | `#8aa4ff` |
| on-accent | `#ffffff` | `#0b0c0e` |

- **Type:** Inter / Geist / system sans. 400 + 600. Display tracking −0.02 to −0.03em. Body 15–16px.
- **Shape:** radius 8 (controls), 12 (cards), 16 (modals). 1px hairline borders. Shadows only on overlays.
- **Density:** comfortable; 40px controls, 48px rows; section padding 96–128.
- **Signature:** one accent; precise hairlines; generous whitespace; one quiet gradient or none; keyboard-first details.
- **Avoid:** glass everywhere, colored cards, heavy shadows, decorative icons.

## 2. Warm Editorial

**Character:** human, literate, confident. Notion/Stripe/Claude-adjacent warmth with an editorial type voice.

| Token | Light | Dark |
|---|---|---|
| canvas | `#faf8f4` | `#171512` |
| surface | `#fffdf9` | `#201d19` |
| surface-2 | `#f3efe7` | `#2a2621` |
| text | `#1f1d1a` | `#f1ece4` |
| text-muted | `#6b655d` | `#b0a89c` |
| border | `#e8e2d8` | `#352f28` |
| accent | `#b4552f` | `#e08a68` |
| accent-ink | `#8f3f22` | `#e08a68` |
| on-accent | `#ffffff` | `#171512` |

- **Type:** Source Serif 4 or Fraunces for display, Inter for body. Serif only above ~24px. Body 16px, line-height 1.65.
- **Shape:** radius 10 (controls), 14 (cards), 20 (modals). Soft low-contrast shadow on raised only.
- **Density:** airy; 40–44px controls; section padding 96–160.
- **Signature:** serif headline + sans UI; warm tinted neutrals; real photography or illustration; terracotta accent used sparingly.
- **Avoid:** serif body at small sizes, glossy gradients, cold blue-gray neutrals.

## 3. Swiss Editorial

**Character:** typographic, opinionated, gallery-like. The grid and the type carry the design; decoration is noise.

| Token | Light | Dark |
|---|---|---|
| canvas | `#ffffff` | `#0f0f0f` |
| surface | `#f7f7f7` | `#181818` |
| text | `#111111` | `#f2f2f2` |
| text-muted | `#5f5f5f` | `#a3a3a3` |
| border | `#dedede` | `#2e2e2e` |
| accent | `#d7263d` | `#ff5a6e` |
| accent-ink | `#b01a2f` | `#ff5a6e` |
| on-accent | `#ffffff` | `#0f0f0f` |

- **Type:** Inter Tight / Space Grotesk / Neue Haas-like grotesk. Display 48–96px, tracking −0.03 to −0.04em, line-height 0.95–1.05. Body 16px.
- **Shape:** radius 0–4. No shadows. 1px rules, often full-width.
- **Density:** airy margins (48–96px), asymmetric 5/7 or 4/8 grids, oversized headings.
- **Signature:** asymmetry, visible grid logic, black rules, one red accent, image captions in small caps.
- **Avoid:** rounded cards, soft shadows, centered stacks, decorative icons, more than one accent.

## 4. Enterprise Calm

**Character:** efficient, trustworthy, dense. IBM Carbon/Fluent-adjacent. Precision is the brand.

| Token | Light | Dark |
|---|---|---|
| canvas | `#f4f6f8` | `#161616` |
| surface | `#ffffff` | `#262626` |
| surface-2 | `#eef1f4` | `#333333` |
| text | `#161616` | `#f4f4f4` |
| text-muted | `#525252` | `#c6c6c6` |
| border | `#d0d7de` | `#393939` |
| accent | `#0f62fe` | `#4589ff` |
| accent-ink | `#0b57d0` | `#78a9ff` |
| on-accent | `#ffffff` | `#161616` |

- **Type:** IBM Plex Sans or Inter. 13–14px body, 12px labels, 400 + 600. Minimal tracking.
- **Shape:** radius 2–6. Borders over shadows. Flat surfaces.
- **Density:** compact; 32–36px controls, 36–40px rows; section padding 32–64.
- **Signature:** table-first layouts, visible labels, keyboard shortcuts, blue accent only for action/selection, no decoration.
- **Avoid:** large marketing type, glass, playful illustrations, big radii.

## 5. Glass Depth

**Character:** spatial, cinematic, premium. Apple visionOS/macOS-adjacent; depth and translucency are the world, not a garnish.

| Token | Light | Dark |
|---|---|---|
| canvas | image/gradient | `#08090c` + color blobs |
| surface | `rgba(255,255,255,.62)` | `rgba(24,26,32,.58)` |
| text | `#101114` | `#f2f3f5` |
| text-muted | `#4a4f5a` | `#b0b6c2` |
| border | `rgba(255,255,255,.65)` | `rgba(255,255,255,.14)` |
| accent | `#0071e3` | `#7aa7ff` |
| accent-ink | `#0062c4` | `#7aa7ff` |
| on-accent | `#ffffff` | `#081018` |

- **Type:** SF Pro / Inter. Display 48–72px, tight tracking, medium weights. Body 16–17px.
- **Shape:** radius 20–28 for panels, full for pills. 1px light borders. Large soft shadows for floating layers.
- **Density:** airy; 44px controls; generous panel padding 24–32.
- **Signature:** translucent nav, floating panels, layered depth, one background scene, restrained motion (parallax ≤8px, blur transitions).
- **Avoid:** glass on dense data, blur without contrast checks, multiple competing background effects. Always provide a solid fallback.

## 6. Expressive Brutalist

**Character:** loud, typographic, deliberate. A committed costume — never an accident.

| Token | Light | Dark |
|---|---|---|
| canvas | `#f2efe6` | `#111111` |
| surface | `#ffffff` | `#1a1a1a` |
| text | `#0a0a0a` | `#f5f1e8` |
| text-muted | `#4a4a4a` | `#b0aba0` |
| border | `#0a0a0a` | `#f5f1e8` |
| accent | `#ff4d00` | `#ff6a2b` |
| accent-ink | `#b32d00` | `#ff8a5c` |
| on-accent | `#0a0a0a` | `#0a0a0a` |

- **Type:** Space Grotesk / Archivo + a mono for labels. Display 64–128px, tracking −0.04em, line-height 0.9–1.0. All-caps labels with +0.08em.
- **Shape:** radius 0. 2px black borders. Hard offset shadows `4px 4px 0`.
- **Density:** medium; large blocks, visible grid, asymmetry, few but loud elements.
- **Signature:** oversized type, hard shadows, flat color blocks, mono metadata, deliberate misalignment.
- **Avoid:** using it for enterprise tools, mixing with soft shadows, adding it to an existing quiet brand.

## 7. Precision Tech

**Character:** Apple/JetBrains precision. Calm, exact, quietly technical. A light shell around one dark tool surface; one electric accent; nothing decorative that does not carry information.

| Token | Light | Dark |
|---|---|---|
| canvas | `#fbfbfd` | `#0b0b0d` |
| surface | `#ffffff` | `#1e1f22` |
| surface-2 | `#f5f5f7` | `#2b2d30` |
| text | `#1d1d1f` | `#f5f5f7` |
| text-muted | `#6e6e73` | `#a1a1a6` |
| border | `#d2d2d7` | `#3a3d41` |
| accent | `#0071e3` | `#4da3ff` |
| accent-ink | `#0071e3` | `#4da3ff` |
| on-accent | `#ffffff` | `#0b0b0d` |

- **Type:** system sans (SF Pro / Segoe UI) for UI; mono for paths, shortcuts, status bars, and code. Display 48–100px, tracking −0.03 to −0.05em; body 15–17px.
- **Shape:** radius 6–8 for controls, 10–18 for app windows and cards; 1px hairlines; soft large shadows only on floating panels.
- **Density:** comfortable; 40–44px controls, 44–48px rows; marketing section spacing 96–160.
- **Signature:** one dark IDE/data/command surface inside a light page; keycaps; real UI as imagery; one electric accent; one authored moment.
- **Motion:** 120–240ms; one signature moment; no bounce; high-frequency actions stay instant.
- **Avoid:** neon/HUD, purple gradients, glass everywhere, fake terminals, glow on everything, more than one accent or moment.
- **Best for:** developer tools, AI products, hardware, technical SaaS.

## Desktop adaptation

- Reduce display sizes by ~25–35%; a 96px hero belongs on marketing, not in an app window.
- Prefer the system UI font for Operate surfaces; brand display only for splash/auth/marketing inside the app.
- Tighten density: 32–36px controls, 32–40px rows, 16–24px padding.
- Glass requires a real compositor blur (QML `MultiEffect`, Win11 Mica); otherwise use tonal surfaces.
- Brutalist/Glass are rarely appropriate for data-heavy desktop tools. Commit only if the brief is explicit.
