# Inspiration and study list

Study mechanisms, not vibes. "Clean and modern" is not a mechanism; "one accent, 1px hairlines, 24px gutters, 48px rows" is.

## How to study

1. Name what you see in system terms: grid, type scale, spacing rhythm, color roles, border/shadow strategy, density, motion.
2. Steal systems, never assets, logos, copy, or distinctive brand marks. Cloning a trademark is a legal and craft failure.
3. Recreate one screen from memory, then compare with the original. The gaps are the lesson.
4. Keep three references maximum per project. More creates mush.
5. Ignore shots that cannot survive real content, states, and mobile. A Dribbble frame is not a product.

## Design systems

| System | What to learn |
|---|---|
| [Apple HIG](https://developer.apple.com/design/human-interface-guidelines) | Clarity/deference/depth; platform conventions; settings and navigation; accessibility. |
| [Material 3](https://m3.material.io) | Color roles and tonal palettes, state layers, dynamic type, motion guidance. |
| [Fluent 2](https://fluent2.microsoft.design) | Desktop density, acrylic/mica, focus rectangles, keyboard-first interaction. |
| [Carbon](https://carbondesignsystem.com) | Data-dense tables, spacing tokens, accessible enterprise components. |
| [Polaris](https://polaris.shopify.com) | Commerce forms, empty states, content guidelines, index tables. |
| [Atlassian Design System](https://atlassian.design) | Navigation, tokens, drag-and-drop, dense product UI. |
| [Primer](https://primer.style) | Developer-facing UI, monochrome precision, code and diff patterns. |
| [Radix](https://www.radix-ui.com) / [Base UI](https://base-ui.com) | Accessible primitives, focus management, composition over configuration. |
| [shadcn/ui](https://ui.shadcn.com) | Token-driven components and copy-in ownership; restyle or it looks like the demo. |
| [GOV.UK](https://design-system.service.gov.uk) / [USWDS](https://designsystem.digital.gov) | Plain language, one-thing-per-page forms, accessibility under constraint. |
| [Tailwind](https://tailwindcss.com) | Scale discipline; a utility layer is not a design direction. |

## Icon sets

Pick one family, self-host it, record the license. Never emoji, never hotlink, never mix families.

| Set | License | Character |
|---|---|---|
| [Lucide](https://lucide.dev) | ISC | Neutral 24px stroke; broad coverage; best default for product UI. |
| [Phosphor](https://phosphoricons.com) | MIT | Six weights; friendly and expressive; good for consumer products. |
| [Tabler Icons](https://tabler.io/icons) | MIT | Technical, dense, consistent stroke; fits dashboards. |
| [Heroicons](https://heroicons.com) | MIT | Outline/solid pairs; Tailwind-native. |
| [Material Symbols](https://fonts.google.com/icons) | Apache-2.0 | Very broad; variable font or SVG; Material/Android ecosystems. |
| [Bootstrap Icons](https://icons.getbootstrap.com) | MIT | Simple and broad; safe for utility UI. |
| [Iconoir](https://iconoir.com) | MIT | Rounded, approachable; smaller set. |
| [Simple Icons](https://simpleicons.org) | CC0 | Brand logos only; trademarks still apply. |

Rules: one family, one stroke width (1.5–2px at 24px), sizes 16/20/24, `currentColor`, `viewBox`, no embedded raster. Icon-only controls need `aria-label` and a tooltip.

## Products worth studying

| Product | Steal this |
|---|---|
| [Linear](https://linear.app) | Density, keyboard-first flows, command palette, quiet gradients, dark UI restraint. |
| [Stripe](https://stripe.com) | Docs typography, gradient restraint, table clarity, developer trust. |
| [Vercel](https://vercel.com) | Monochrome precision, Geist-style type pairing, hairline borders. |
| [Raycast](https://www.raycast.com) | Command palette, compact lists, dark chrome, shortcut hints. |
| [Notion](https://www.notion.com) | Calm content surfaces, empty states, hierarchy without boxes. |
| [Airbnb](https://www.airbnb.com) | Search UX, photography hierarchy, trust signals, card affordances. |
| [Figma](https://www.figma.com) | Tool chrome, panels, contextual actions, multiplayer status. |
| [JetBrains IDEs](https://www.jetbrains.com) | Dark tool surfaces, dense but precise layouts, keyboard shortcuts, mono metadata, syntax color discipline. |
| [Apple product pages](https://www.apple.com) | Scroll storytelling restraint; one idea per viewport. |

High-tech is a composition of precision, not a coat of neon. Study Apple for restraint, JetBrains for tool surfaces, Linear for density, and Raycast for command palettes. Take one world, not a collage. For showcase-level art direction, use Awwwards and Godly as studies of one mechanism (type, grid, image treatment) — never as templates to copy wholesale.

## Sources that shaped this skill

- [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) — the `DESIGN.md` concept: a plain-markdown design contract with token frontmatter (colors, typography, spacing, radii, components) plus visual rules, extracted from real sites. This skill adopts the format and the "read the contract first" workflow.
- [Taste Skill](https://www.tasteskill.dev) ([repo](https://github.com/Leonxlnx/taste-skill)) — direction dealing, one-system pages, real-asset sourcing and credits, one authored moment, banned patterns, and real-browser gates at 1440/1024/768/390. This skill adopts the gate mindset and asset honesty rules.
- [Impeccable](https://github.com/pbakaus/impeccable) — surface modes (Persuade/Operate/Read/Experience), the craft floor, hard bans, batched verification, refinement-vs-redesign discipline, cognitive-load and heuristic scoring. This skill adopts the modes, floor, and review posture.

These are independent ideas from their authors; this skill is a synthesis, not a copy. Follow each project's license if you reuse their files.

## Reading

- *Refactoring UI* — Wathan & Schoger. Tactical hierarchy, spacing, color, and depth rules.
- *The Design of Everyday Things* — Norman. Affordances, feedback, mapping, error prevention.
- *Grid Systems in Graphic Design* — Müller-Brockmann. The grid as a discipline, not a cage.
- *Practical Typography* — Butterick. [practicaltypography.com](https://practicaltypography.com)
- [Laws of UX](https://lawsofux.com) — Hick, Fitts, Miller, Jakob, and friends.
- [Nielsen Norman Group](https://www.nngroup.com) — evidence-based usability research.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) — the actual success criteria, not summaries.

## Tools

- [Figma](https://www.figma.com) — layout and token exploration.
- [Google Fonts](https://fonts.google.com) / [Fontshare](https://www.fontshare.com) — open typefaces; self-host in production.
- [OKLCH Color Picker](https://oklch.com) — perceptual palette work.
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) — quick pair checks; the local script is faster for batches.
- [Realtime Colors](https://realtimecolors.com) — see a palette on a real layout before committing.
- [Motion](https://motion.dev) — production-grade web animation; keep durations short.
- [Mobbin](https://mobbin.com) / [Godly](https://godly.website) / [Land-book](https://land-book.com) — real product screens, not only hero shots.
- [Awwwards](https://www.awwwards.com) — inspiration for Experience surfaces; judge usability separately.

## Reference hygiene

- Credit open-license imagery (title, creator, source) and keep the license file.
- Do not hotlink assets you do not control.
- Do not reproduce a living brand's layout, copy, and marks together. Take the mechanism, build your own world.
- Prefer a mediocre original system over a collage of five references. Coherence reads as quality.
