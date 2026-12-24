---
name: takeones-ui
description: A self-contained, multi-directory design field guide for interfaces, posters, editorial, photography, painting, motion, and image prompts. Use for designing, styling, planning, or reviewing any visual deliverable. Read core/ for method, extrapolation, and hierarchy, then load the relevant directories: foundations/ for layout, whitespace, typography, color and contrast, visual systems, and imagery; interaction/ for targets, states, motion, accessibility, UX, copy, and destructive confirmations; posters/ for poster composition, editorial and art typography, and print output; photography/ for shoot direction, posing, lighting, color, post-production, and genres; painting/ for drawing, color, materials, composition, process, and style; media/ for illustration, image prompts, and platforms; quality/ for hard bans and verification. Teaches principles, judgment, and extrapolation rather than templates.
---

# Takeone's Design Guide

A field guide to judgement, not a catalogue of templates. It spans interfaces, posters, editorial work, photography, painting, motion, and image direction, and is organized into capability directories. Each directory holds the sections and rules for one domain; load the ones the task needs.

## Standing rules

- **Reason from principles.** Every rule answers one question: what makes this work for this user, this message, and this medium? Apply the reasoning, not the wording.
- **Authority order.** The explicit user brief overrides an existing brand or reference, which overrides this guide's defaults. A user example is evidence of intent, not the ceiling of the work.
- **Generalize from every example.** A sample implies a system: complete its siblings, states, themes, sizes, formats, and edge cases. See `core/extrapolation.md`.
- **Rank and focus.** Rank content by importance, put the one most important thing in the most prominent position, keep one focal point, and never repeat the same element within one screen or piece.
- **Split before squeezing.** Leave generous whitespace; when content does not fit, add menus, sections, or screens instead of shrinking type, spacing, or targets.
- **Contrast and type carry hierarchy.** Keep one accent, build value structure first, meet the contrast floor, and keep typography disciplined: at most two families, three weights, four visible sizes.
- **Motion and interaction serve a job.** Every state exists; targets are generous; motion orients, confirms, explains, or expresses — otherwise remove it.
- **Accessibility is the floor.** Semantic controls, keyboard path, visible focus, contrast, reduced motion, and zoom resilience are never optional.
- **Verify, don't assume.** Inspect rendered output, contrast, keyboard flow, print proofs, photographic frames, and final formats before calling anything done.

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
| `posters/` | `concept-and-composition.md` | Poster concept, distance hierarchy, focal composition, series system |
| | `typography-and-art-direction.md` | Headline type as form, image language, color, material, brand fit |
| | `print-and-output.md` | Bleed, trim, resolution, color management, proofing, screen ratios |
| | `editorial-and-art-typography.md` | Grids, spreads, covers, sequence rhythm, editorial typographic craft |
| `photography/` | `direction-and-planning.md` | Shoot purpose, visual concept, styling, location, shot list, consent, deliverables |
| | `composition-and-posing.md` | Framing, lenses, light-friendly angles, posture, gesture, expression, groups |
| | `lighting-and-color.md` | Natural and artificial light, exposure intent, white balance, grading |
| | `post-production.md` | Selection, non-destructive workflow, retouching ethics, delivery, photo books |
| | `genres-and-visual-stories.md` | Portrait, fashion, commercial, documentary, landscape, cross-genre stories |
| `painting/` | `drawing-foundations.md` | Observation, line, proportion, perspective, value structure, edge, studies |
| | `color-and-materials.md` | Color relationships, temperature, mediums, brushwork, digital painting |
| | `composition-and-process.md` | Format, shape design, focal hierarchy, block-in, critique, stopping |
| | `genre-style-and-series.md` | Visual voice, genre priorities, series planning, capture and presentation |
| `media/` | `illustration-and-prompts.md` | Art direction, prompt architecture, image composition, illustration systems |
| | `platforms.md` | Web, desktop, mobile, print, motion formats, cross-medium tokens |
| `quality/` | `hard-bans.md` | Prohibited patterns across all domains |
| | `verification.md` | Definition of done and pre-delivery checks |

## Reading routes

- **Any task:** read `core/method.md`, `core/extrapolation.md`, and `core/hierarchy.md` first.
- **Web, desktop, or mobile UI:** add `foundations/layout.md`, `foundations/whitespace.md`, `foundations/typography.md`, `foundations/color-and-contrast.md`, `foundations/visual-system.md`, `foundations/surfaces-and-imagery.md`, and the `interaction/` files that match the surface. Always include `interaction/accessibility.md` and `interaction/destructive-actions.md` when deletion or irreversible actions exist.
- **Poster, cover, editorial, or brand graphics:** add `foundations/layout.md`, `foundations/whitespace.md`, `foundations/typography.md`, `foundations/color-and-contrast.md`, `foundations/visual-system.md`, and all files in `posters/`; load `media/platforms.md` for output specs.
- **Photo shoot or portrait series (写真):** add `photography/` all files, plus `foundations/color-and-contrast.md`, `foundations/layout.md`, `posters/editorial-and-art-typography.md` for albums, and `media/platforms.md` for delivery.
- **Painting, drawing, or illustration artwork:** add `painting/` all files, plus `foundations/color-and-contrast.md`, `foundations/layout.md`, and `media/illustration-and-prompts.md` when generating or directing imagery.
- **Image generation or illustration prompts:** add `foundations/layout.md`, `foundations/color-and-contrast.md`, `foundations/visual-system.md`, `media/illustration-and-prompts.md`, `media/platforms.md`, and the relevant files in `posters/`, `photography/`, or `painting/` for medium-specific craft.
- **Motion, video, or micro-interaction work:** add `interaction/motion.md`, `interaction/interaction.md`, `interaction/accessibility.md`, and `media/platforms.md`.
- **Audit or review:** read the relevant capability files plus `quality/hard-bans.md` and `quality/verification.md`.

Every file is self-contained inside this skill directory. The guide applies to itself: one hierarchy, clear sections, generous spacing, consistent terms, no decoration, no repetition.
