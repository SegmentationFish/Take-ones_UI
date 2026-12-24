# Method — how to use this guide and how to design

Load this first for any design task. It defines how to read the guide, how to resolve conflicts, and the working sequence that everything else supports.

## How to use this guide

- **Reason from principles.** Every rule answers one question: what makes this work for this user, this message, and this medium? Apply the reasoning, not the wording.
- **Authority order.** The explicit user brief overrides an existing brand or reference, which overrides this guide's defaults. A user example is evidence of intent, not the ceiling of the work.
- **Finish the system.** When the brief names one element, deliver the coherent system around it: sibling components, states, themes, sizes, formats, and failure cases. See `core/extrapolation.md`.
- **Break rules deliberately.** A deviation is valid when it serves comprehension, expression, or the brief, is applied consistently, and does not break the accessibility floor.
- **Verify, don't assume.** Inspect the rendered result, the contrast, the keyboard path, and the narrowest and largest formats before calling it done.
- **Respect the floor.** Accessibility, readability, contrast, target size, and honest content are non-negotiable. Style never overrides them.

## Design sequence

Work in this order: understand → frame → choose a system → compose → build → state → verify.

- **Understand the job.** Identify the audience, the single primary job or message, where and how the result is consumed, the medium and sizes, and what success looks like. A landing page persuades; a dashboard operates; an article reads; a poster stops and communicates at distance; an image prompt produces a precise visual.
- **One primary thing.** Every deliverable has one dominant idea, task, or focal point. If two things need equal priority, split them into two screens, sections, pieces, or variants.
- **Respect authority.** Existing brand, reference screenshots, design systems, behavior, copy, and constraints stay unless the task includes changing them. Refine preserves identity; redesign replaces the visual world while keeping product truth.
- **Choose one direction.** Commit to one visual idea, one accent, one type voice, and one mood derived from the subject. Do not blend directions or decorate a weak concept with several effects.
- **Write the contract before making.** Record the direction, medium, palette roles, type roles, spacing scale, radius or edge language, density, motion character, the single signature element if any, and what is banned on this project.
- **Structure before surface.** For an interface, list regions and each region's single job. For a poster, fix message order, reading distance, and focal composition. For an image, fix subject, composition, and use of negative space before style adjectives.
- **Build with real content.** Use realistic headlines, longest labels, real data, real product states. Placeholder text, invented metrics, fake logos, and stock clichés hide layout failures.
- **Finish states before polish.** Default, hover, active, focus-visible, disabled, loading, selected, empty, error, success, short content, long content, light and dark, narrow and wide.
- **Critique, then batch fixes.** Look at the rendered whole, compare against the brief and references, list the three biggest gaps, fix them together, and re-check.
