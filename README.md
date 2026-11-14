# takeones-ui

An agent skill for **interface design and implementation** — web and desktop. It doesn't generate images and it doesn't apply template skins. It turns "make this look like someone designed it, not assembled it" into a process with inputs, decision criteria and artifacts at every step, backed by a token contract, reference manuals, and two runnable checkers.

Covers HTML/CSS, React/Tailwind, Qt/QML and Win32/WPF. Landing pages, app shells, dashboards, settings, forms, tables, and single components.

---

## The problem it exists for

Default model output has a signature set of failures:

- Every section is a rounded card floating on `#f5f5f5` with the same 16px shadow
- Centered hero + three feature cards + gradient blob + colored icon squares
- Eight font sizes, six radii, five shadows, three accent colors
- Pure black text on pure white, `#999` for secondary
- 12px body with 8px padding to "fit more"
- Untouched shadcn/MUI defaults shipped as the design, copy still placeholder
- Everything animated, including layout properties, `prefers-reduced-motion` ignored

The skill's claim is that **taste is a process, not a mood.**

```
truth → mode → direction → DESIGN.md → structure → hierarchy → detail → verify
```

Skipping a step puts you back in the list above.

---

## Install

A skill is just a directory. Drop it into the user-level skills folder to make it global.

```bash
git clone https://github.com/<owner>/takeones-ui.git ~/.workbuddy/skills/takeones-ui
```

Or copy a local checkout:

```bash
cp -r skill/takeones-ui ~/.workbuddy/skills/takeones-ui
```

For Claude Code use `~/.claude/skills/takeones-ui`; for agents that read the Codex-style path, `~/.agents/skills/takeones-ui`.

To scope it to one project instead of the whole machine, put it in `<project>/.workbuddy/skills/takeones-ui`.

**Requires:** Node 18+. The two scripts are zero-dependency ESM; nothing is installed.

Verify:

```bash
ls ~/.workbuddy/skills/takeones-ui
node ~/.workbuddy/skills/takeones-ui/scripts/contrast.mjs "#777" "#fff"
```

---

## Layout

```
takeones-ui/
├── SKILL.md                          the protocol: steps 0–11, bans, definition of done
├── FOOL.md                           usability: make a screen obvious to someone who wasn't there
├── README.md                         this file
├── assets/
│   ├── DESIGN.template.md            the design contract; copy to project root as DESIGN.md
│   └── tokens.css                    starter token set; adjust hue, radius, density
├── references/
│   ├── design-principles.md          hierarchy, space, type, color, density, feedback
│   ├── color-and-type.md             palette construction, semantic roles, dark mapping, contrast
│   ├── layout-and-components.md      page archetypes, component specs, state matrix, desktop/Qt
│   ├── motion-and-interaction.md     timing table, easing tokens, choreography, micro-detail
│   ├── high-tech-expression.md       impact ladder, high-tech cues, signature moment menu
│   ├── style-directions.md           seven presets with exact palettes and type
│   ├── review-checklist.md           auditing existing UI; P0–P3, WCAG 2.2 AA
│   └── continuity-and-rhythm.md      taking an interface on a single continuous take
├── scripts/
│   ├── contrast.mjs                  WCAG contrast checker with passing-variant suggestions
│   └── palette.mjs                   accent + neutral ramps from one seed, OKLCH, gamut-clamped
└── examples/
    ├── atelier/                      Persuade mode — editorial studio site, Impact 2
    ├── sable/                        Persuade mode — developer tool landing page, Impact 1
    ├── fakeos/                       Operate mode — desktop shell, single continuous camera
    │   ├── DESIGN.md                 a filled-in contract, as the skill asks for
    │   ├── index.html                open directly; no build, no server, no dependencies
    │   ├── shots/                    nine screenshots from the verification run
    │   └── shoot.js                  the probe that produced them (headless Edge)
    └── motion/
        └── one-take.html             runnable demo of the rhythm and carry rules
```

Each example is self-contained and opens straight from the filesystem. `atelier`, `sable` and `one-take` are single-page inspections of one decision each; `fakeos` is the full workflow — contract first, build, then a headless probe that asserts contrast, breakpoints and error console before anything is claimed.

---

## Using it

No explicit invocation. Say what you want:

> "Redesign this landing page so it looks like a paid product."
> "This settings screen is ugly — fix it."
> "Are the contrast ratios in this palette actually okay?"
> "Port this web dashboard to a Qt interface."
> "This form looks amateur. What's wrong with it?"

`SKILL.md` routes by request type:

| Request | Path |
|---|---|
| Build a new screen or app | Full workflow, steps 0–11 |
| Make an existing UI better | Locate truth, audit with `review-checklist.md`, preserve identity, fix P0/P1 first |
| Replace the visual world | Locate truth, choose a new direction, replace wholesale, update `DESIGN.md` |
| Audit or critique only | Report only, no edits |
| Color, type or token work only | `palette.mjs` + `color-and-type.md`, write back to `DESIGN.md` |
| One component | Seven-line brief + component spec; skip full `DESIGN.md` |
| Make it look more high-tech | Set impact level, read `high-tech-expression.md`, keep the usability floor |
| Desktop port of a web UI | Platform-fit rules + density changes, reuse token roles |
| A sequence that has to hold together | `continuity-and-rhythm.md` — carry, beat sheet, one camera |
| A first-time user has to manage unaided | `FOOL.md` — one job per screen, outcome labels, visible state, the stranger test |

---

## Mechanisms

### 1. Mode — what kind of surface is this

A landing page and a settings screen inside the same product are not the same surface. Pick by **surface**, not by product:

| Mode | Visitor success | Surfaces | Ambition |
|---|---|---|---|
| **Persuade** | decides and acts | landing, marketing, pricing, campaign | High: distinctive, committed, memorable |
| **Operate** | completes a task | app, dashboard, editor, admin, settings | Precision and restraint; familiar patterns; speed over expression |
| **Read** | understands something | docs, articles, help, changelog | Structure for comprehension; comfortable measure; calm hierarchy |
| **Experience** | is inside the work | portfolio, gallery, showcase | The artifact leads; the interface recedes |

Then set three dials (1–5): **Expression** (quiet → expressive), **Density** (airy → compact), **Motion** (still → cinematic).

Defaults: Persuade 4/2/3, Operate 2/3/1, Read 2/2/1, Experience 5/2/4. Adjust to the brief, not to habit.

### 2. Impact level — where expression is allowed to be spent

The level is **per surface**, not per product. A landing page can be level 2 while its settings stay level 0.

| Level | Surfaces | Expression |
|---|---|---|
| 0 Quiet | settings, tables, forms, checkout, destructive flows | No signature. Precision, states and type only |
| 1 Refined | default product UI | One accent, hairlines, subtle depth, micro-detail |
| 2 Signature | marketing shell, auth, onboarding, empty/success/404, command palette, about | One signature moment + one supporting detail |
| 3 Showcase | portfolio, launch, event, experimental | One world, one concept, one moment; the floor still applies |

### 3. DESIGN.md — make the design a contract

For multi-screen work or a new visual world, copy `assets/DESIGN.template.md` to the project root as `DESIGN.md` before writing code.

`AGENTS.md` says how to build; `DESIGN.md` says how it looks. With it in place, the next change can't drift back to the defaults.

Minimum viable form, the seven-line brief:

```
Direction:   quiet minimal, light, single blue accent
Mode/dials:  Operate + Expression 2 / Density 3 / Motion 1
Impact:      1 refined
Reference:   <screens/products + what to borrow from each>
Palette:     bg / surface / text / muted / border / accent + hover
Type:        family + scale + two weights
Shape:       radius scale, border treatment, shadow level
Density:     control heights, row height, section spacing
Asset rule:  own photos / brand icons / data source
Signature:   <the one moment this surface is remembered by, or none>
```

### 4. Obvious versus good

`SKILL.md` decides whether an interface is designed well. `FOOL.md` decides whether a stranger can use it — onboarding, forms, settings, checkout, anything the user cannot be trained on.

The two are not the same axis. A screen can pass every taste check and still make people feel stupid, because the person who built it already knows where everything is. `FOOL.md` reduces the whole job to one sentence:

> Every screen must answer three questions without being asked: where am I, what can I do here, what happens if I do it.

Its four rules, in priority order:

1. **Name it in the user's words, not the system's.** "Remove 3 files", not "Confirm". `billing_addr` is "Billing address".
2. **Show, don't make them recall.** Anything needed to act is on screen at the moment of acting — not on the previous screen, in a tooltip, or in the docs.
3. **One screen, one job.** If you cannot name it in four words, it is two screens stacked.
4. **Never let the user guess what happened.** Every action has a visible result; every wait has visible status.

Backed by a usability floor (§7) and six tests that catch "confusing" in under a minute (§6): the two-second test, squint, grayscale, delete, the stranger test where you say only "do X" and count their questions, and the wrong-path test that presses the primary button with the form half-filled.

Rule of thumb: **if you had to explain it, it is not done.** The explanation belongs in the design, not in an onboarding modal.

### 5. Hard bans

Section 8 of `SKILL.md` lists what reads as machine-assembled unless the committed world explicitly earns it. The ones most often violated:

- Decorative eyebrow/kicker labels above headings
- Nested cards
- Same-size icon + heading + text card grids as the page structure
- The hero-metric template — big number, small label, supporting stats, accent — used as decoration
- Gradient text for emphasis; emphasis comes from weight or size
- More than one signature moment, or more than one decorative material family, on a surface
- Neon rings, scanlines, glitch, random hex, fake terminals, floating 3D orbs
- Decorative glass/blur, unless translucency is the committed world and contrast passes against the worst-case backdrop
- `01 / 02 / 03` section numbers unless the sequence carries information
- Monospace as a costume for "technical"
- Emoji or Unicode glyphs as an icon system
- A system display face (Impact, Arial Black, the platform UI font) as the brand voice on a marketing page
- Light/dark chosen by category instead of by use scene — who, where, under what ambient light

### 6. Verification protocol

Claiming a UI looks good without a screenshot is not allowed. Section 11 requires a real browser at 1440 / 1024 / 768 / 390, all checks in one pass, every FAIL fixed in one batch, three rounds maximum, then an honest report of what was verified and what wasn't.

Composition (headline fits 2–3 lines at 1440, equal left/right content edges, no gap taller than half a screen), type (max two families, full-ink body, nothing clipped at any breakpoint), color (run `contrast.mjs`), states (hover/active/focus-visible/disabled/loading/empty/error, full keyboard path), motion (exactly one signature moment, none on high-frequency paths, nothing hidden with reduced motion on), assets and copy, browser surfaces (selection, caret, scrollbars, focus rings, tabular numerals), console clean.

---

## Motion and interaction

The full manual is `references/motion-and-interaction.md`.

**Motion exists to orient, confirm, and explain change. If it only decorates, delete it.**

| Interaction | Duration | Easing |
|---|---|---|
| Hover / color shift | 80–120ms | ease-out |
| Press | 80–100ms | ease-out |
| Tooltip | 120–160ms | ease-out |
| Toggle, checkbox | 150–200ms | ease-out |
| Dropdown, popover, menu | 150–200ms | ease-out |
| Modal | 200–300ms | ease-out in, ease-in out |
| Drawer, sheet | 250–350ms | ease-out |
| Page / route transition | 250–400ms | ease-in-out |
| Skeleton shimmer | 1.2–1.6s | linear |
| List stagger | 20–40ms per item, max 8 | ease-out |

Over 400ms needs a reason. Under 80ms is imperceptible and wastes code.

```css
:root {
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);    /* entrances, hovers */
  --ease-in: cubic-bezier(0.4, 0, 1, 1);        /* exits */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);/* movement both ends */
  --duration-fast: 120ms;
  --duration-base: 200ms;
  --duration-slow: 320ms;
}
```

Entries ease out (fast start, soft landing), exits ease in (leave decisively), linear only for continuous progress. Animate `transform` and `opacity`; never per-frame `width`, `height`, `top`, `left`, `margin` — use FLIP. No cartoon bounce in product UI; subtle springs only for direct manipulation. Content must be visible without JavaScript: animate it *in*, never hide it by default. Reduced motion is a requirement, not a nicety — parallax, stagger and auto-movement go, short opacity changes stay, nothing may become hidden or unusable.

Choreography in practice: a modal is backdrop 160ms plus panel 220ms with 8px rise and scale 0.98 → 1, under 300ms total. A menu is scale 0.96 → 1 with 4px rise at 150ms, `transform-origin` at the trigger. Stagger only on first reveal, capped at 8 items. Never tighten letter-spacing on hover. No confetti for routine saves.

### Taking a sequence on one continuous take

Most product motion — launch sequences, feature tours, a long onboarding — fails for one reason: **each beat can look fine while the whole reads as a slideshow, because scenes replace each other.** `references/continuity-and-rhythm.md` is the answer, adapted from [onetake](https://github.com/feitangyuan/onetake)'s method for one-take films.

Four rules carry it:

**1. Something survives every boundary.** At each handoff, one thing on screen is visibly *carried* into the next beat, not replaced. A bar opens into a window; a window reflows into a phone; a line shoots across and becomes the first grid line of the next section; the camera pushes through a card until it *is* the next scene.

**2. One camera.** Not "one camera per scene, cut together" — one continuous viewpoint that follows the subject a beat ahead, whips toward where the next thing will land, then holds dead still. Rests are what make the moves land. A camera that reframes on every beat becomes a metronome.

**3. Shot lengths vary by at least 4×.** Uniform cadence is the clearest single tell of machine assembly. Write a beat sheet that names, for every boundary, both the duration and what survives it.

**4. Continuity is measured, not hoped for.** Count what crossed each boundary and score it. A sequence whose beats replace each other scores 0.00 no matter how good each beat looks alone. Reference numbers from onetake's own cases: a film with perfect rhythm but no carry scored 0.00 and was rejected; the same concept at 0.40 was still rejected; at 0.75 every beat grew out of the last and passed.

Three concepts before pixels. Each concept is one sentence about the *picture* — "one dot becomes everything", "one zoom through scale" — not the same three cards told three ways. Then compose, then verify, then show a human. `examples/motion/one-take.html` is a runnable 20-second demo of the rhythm and carry rules with no dependencies: open it, watch the sequence, then read the annotated beat sheet in the source.

Apply this at **impact 2–3 only**. On an Operate surface continuity is a liability — users want instant, interruptible feedback, not a performance.

---

## Scripts

Two zero-dependency ESM scripts. Pure computation, no network, no file writes.

### contrast.mjs — WCAG contrast

```bash
# one pair
node scripts/contrast.mjs "#777777" "#ffffff"

# batch
node scripts/contrast.mjs --pairs "#777/#fff,#2f5fe0/#f7f7f5"

# from stdin, one pair per line (fg bg | fg/bg | fg,bg)
node scripts/contrast.mjs --stdin < pairs.txt

# suggest passing variants, and fail a build on any AA body failure
node scripts/contrast.mjs "#777" "#fff" --suggest --fail
```

```
FG       BG       Ratio   AA-text  AA-large  AAA-text  UI
-------  -------  ------  -------  --------  --------  ----
#777777  #ffffff  4.48:1  FAIL     PASS      FAIL      PASS

AA text fix for #777777 on #ffffff: #747474 (4.64:1)
```

Thresholds: AA body 4.5, AA large 3, AAA body 7, UI elements 3. `--json` for machine-readable output, `--fail` exits 1 if any body pair fails.

### palette.mjs — two ramps from one seed

```bash
node scripts/palette.mjs "#2f5fe0"                      # inspect
node scripts/palette.mjs "#0f766e" --css --name brand   # paste-ready custom properties
node scripts/palette.mjs "#d97757" --json               # machine-readable
```

Uses OKLCH with per-step gamut clamping, so every output is valid sRGB. Produces an accent ramp and a neutral ramp tinted toward the same hue — exactly what `color-and-type.md` asks for (neutrals carry 2–6% of the brand hue). Each step is annotated with its best ink color and that pair's ratio.

```css
:root {
  --brand-50: #f0f5ff;
  --brand-600: #3465e6;
  /* ... */
  --neutral-50: #fafbfc;
}
```

Rule of thumb: 600–700 for text and icons on light, 300–400 on dark, then re-check with `contrast.mjs`.

---

## Style directions

`style-directions.md` gives seven tested presets. **Choose one, execute it completely, never blend.**

| Preset | Character |
|---|---|
| **Quiet Minimal** | Calm, precise, expensive restraint. The interface recedes; the work leads |
| **Warm Editorial** | Human, literate, confident. Serif display over sans UI, warm tinted neutrals |
| **Swiss Editorial** | Typographic and opinionated. Grid and type carry the design; decoration is noise |
| **Enterprise Calm** | Efficient, trustworthy, dense. Table-first, borders over shadows, one blue |
| **Glass Depth** | Spatial, cinematic, premium. Translucency and depth are the world, not a garnish |
| **Expressive Brutalist** | Loud, typographic, deliberate. A committed costume — never an accident |
| **Precision Tech** | Calm, exact, quietly technical. Light shell around one dark tool surface, one electric accent |

When a reference exists, it beats every preset. Extract hue family, type genre, radius range, border-vs-shadow, density and motion character from it, then use the closest preset only as a starting token set.

---

## Platform notes

**Web marketing** — display type may run 36–72px, one accent, real imagery or none, generous section rhythm, one authored moment. No stock-photo collages and feature-card grids as the default.

**Web app** — density and speed win. Keyboard-first, a command palette for power users, persistent navigation, tables with clear alignment, optimistic updates.

**Desktop (Qt/QML, Win32/WPF, macOS)** — follow OS conventions before aesthetics: native window chrome, menus, shortcuts, context menus, system accent and theme, high-DPI. Body 13–14px, controls 28–36px, table rows 32–40px, no 60px web hero. Reduce display sizes 25–35% versus the web. QSS supports only a CSS subset — no shadows, no transitions — so use QML effects or a theme singleton, and let the compositor handle window resize. Follow the OS "reduce motion" setting.

---

## What was verified

- All skill files were read and audited before install: two scripts (color math and terminal output only — no network, no file writes, no `eval`, no external process), nine reference docs, `SKILL.md`, two assets, four examples.
- Both scripts were executed. `contrast.mjs --suggest` behaves correctly (`#777777` on `#ffffff` → 4.48:1, suggests `#747474` at 4.64:1). `palette.mjs` produces a full 11-step accent ramp plus a tinted neutral ramp in OKLCH.
- The full protocol **was** run end to end on `examples/fakeos`, which is why it ships with a filled-in `DESIGN.md` and a probe. `shoot.js` drives headless Edge and asserts: zero page errors and zero failed requests; contrast on title, metadata and buttons in both themes (17.76 / 5.07 / 5.07 light, 13.68 / 6.9 / 6.9 dark, all passing); spotlight opens and filters; terminal parses commands; mission control opens both its class and its layer; seven windows coexist; and no horizontal overflow at 1440 / 1024 / 768 / 390. Nine screenshots in `examples/fakeos/shots/` are the output of that run.

## What was not verified

- Browser coverage is Edge only. `backdrop-filter` and `aspect-ratio` behaviour in Safari and Firefox was not tested.
- Drag and resize were checked by reading the handlers, not by a real pointer drag.
- `atelier` and `sable` were opened and screenshotted after the move, but their keyboard paths and reduced-motion behaviour were not re-tested.
- The carry scores cited from [onetake](https://github.com/feitangyuan/onetake) (rejected 0.00 / 0.40, accepted 0.75 / 0.83) come from that project's published case notes. They define carry scoring inside its own pipeline; this skill borrows the rules and reasoning, not its probe tooling.

---

## Credits and licence

Skill content authored in this repository. `references/inspiration.md` lists design systems, icon sets, products and tools as study references only; no resources from them are bundled.

The continuity and rhythm method is an adaptation of [onetake](https://github.com/feitangyuan/onetake) by feitangyuan, whose one-take film protocol — carry at every boundary, one camera, shot lengths varying by 4× or more, continuity scored by an oracle — is the source of `references/continuity-and-rhythm.md`. onetake is distributed under the PolyForm Noncommercial License; no onetake code, scripts or case source is included here, and none of that project's commercial terms apply to this repository.

If you use the icon families named in the skill: Lucide (ISC), Phosphor / Tabler / Heroicons (MIT), Material Symbols (Apache-2.0). Self-host, record the licence, keep one `currentColor` and one stroke width, sizes 16/20/24 only.
