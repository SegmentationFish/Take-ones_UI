---
name: takeones-ui
description: A self-contained, multi-directory design field guide for interfaces, posters, editorial layout, art direction, motion, and image-generation prompts. Use for designing, redesigning, styling, or reviewing any visual or interactive deliverable. Read core/ for method, extrapolation, and hierarchy, then load the relevant capability directories: foundations/ for layout, whitespace, typography, color and contrast, visual systems, and imagery; interaction/ for targets, states, motion, accessibility, UX and copy, and destructive confirmations; media/ for posters, editorial, illustration and prompts, and platform adaptation; quality/ for hard bans and verification. Teaches principles, judgment, and generalization rather than templates.
---

# Takeone's Design Guide

A field guide to judgement, not a catalogue of templates. It spans interfaces, graphic design, editorial work, motion, and image direction, and is organized into capability directories. Each directory holds the sections and rules for one domain; load the ones the task needs.

## Standing rules

- **Reason from principles.** Every rule answers one question: what makes this work for this user, this message, and this medium? Apply the reasoning, not the wording.
- **Authority order.** The explicit user brief overrides an existing brand or reference, which overrides this guide's defaults. A user example is evidence of intent, not the ceiling of the work.
- **Generalize from every example.** A sample implies a system: complete its siblings, states, themes, sizes, formats, and edge cases. See `core/extrapolation.md`.
- **Rank and focus.** Rank content by importance, put the one most important thing in the most prominent position, keep one focal point, and never repeat the same element within one screen or piece.
- **Split before squeezing.** Leave generous whitespace; when content does not fit, add menus, sections, or screens instead of shrinking type, spacing, or targets.
- **Contrast and type carry hierarchy.** Keep one accent, build value structure first, meet the contrast floor, and keep typography disciplined: at most two families, three weights, four visible sizes.
- **Motion and interaction serve a job.** Every state exists; targets are generous; motion orients, confirms, explains, or expresses — otherwise remove it.
- **Accessibility is the floor.** Semantic controls, keyboard path, visible focus, contrast, reduced motion, and zoom resilience are never optional.
- **Verify, don't assume.** Inspect rendered output, contrast, keyboard flow, and final formats before calling anything done.

## Directory map

| Directory | File | Capability |
|---|---|---|
| `core/` | `method.md` | How to use the guide, resolve authority, and run the design sequence |
| | `extrapolation.md` | Turning any example or single instruction into a complete system |
| | `hierarchy.md` | Priority, focal point, prominence, and uniqueness |
| `foundations/` | `layout.md` | Grid, alignment, balance, reading path, composition, responsive layout |
| | `whitespace.md` | Active whitespace, density modes, chunking, information architecture |
| | `typography.md` | Typeface choice, scale, size, leading, tracking, CJK, punctuation |
| | `color-and-contrast.md` | Palette construction, color roles, dark mode, contrast and value structure |
| | `visual-system.md` | Tokens, cohesion, identity across sections and media |
| | `surfaces-and-imagery.md` | Elevation, materials, icons, imagery, data graphics, stability |
| `interaction/` | `interaction.md` | Click targets, affordances, states, focus, loading, native behavior |
| | `motion.md` | Motion purpose, timing, easing, choreography, performance, reduced motion |
| | `accessibility.md` | Semantics, keyboard, forms, live feedback, zoom, media alternatives |
| | `ux-and-copy.md` | Labels, errors, empty states, copy, content resilience, honesty |
| | `destructive-actions.md` | Undo, confirmations, escalation, "don't ask again" |
| `media/` | `posters-and-editorial.md` | Poster composition, art typography, editorial rhythm, print production |
| | `illustration-and-prompts.md` | Art direction, prompt architecture, image composition, illustration systems |
| | `platforms.md` | Web, desktop, mobile, print, motion formats, cross-medium tokens |
| `quality/` | `hard-bans.md` | Prohibited patterns across all domains |
| | `verification.md` | Definition of done and pre-delivery checks |

## Reading routes

- **Any task:** read `core/method.md`, `core/extrapolation.md`, and `core/hierarchy.md` first.
- **Web, desktop, or mobile UI:** add `foundations/layout.md`, `foundations/whitespace.md`, `foundations/typography.md`, `foundations/color-and-contrast.md`, `foundations/visual-system.md`, `foundations/surfaces-and-imagery.md`, and the `interaction/` files that match the surface. Always include `interaction/accessibility.md` and `interaction/destructive-actions.md` when deletion or irreversible actions exist.
- **Poster, cover, editorial, or brand graphics:** add `foundations/layout.md`, `foundations/whitespace.md`, `foundations/typography.md`, `foundations/color-and-contrast.md`, `foundations/visual-system.md`, and `media/posters-and-editorial.md`; load `media/platforms.md` for print specs.
- **Illustration, art series, or image prompts:** add `foundations/layout.md`, `foundations/color-and-contrast.md`, `foundations/visual-system.md`, `media/illustration-and-prompts.md`, and `media/platforms.md`.
- **Motion, video, or micro-interaction work:** add `interaction/motion.md`, `interaction/interaction.md`, `interaction/accessibility.md`, and `media/platforms.md`.
- **Audit or review:** read the relevant capability files plus `quality/hard-bans.md` and `quality/verification.md`.

Every file is self-contained inside this skill directory. The guide applies to itself: one hierarchy, clear sections, generous spacing, consistent terms, no decoration, no repetition.
