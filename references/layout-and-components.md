# Layout and components

Specs for the surfaces and components that cover most work. Values are defaults; the `DESIGN.md` contract overrides them.

## Page archetypes

| Archetype | Mode | Structure | Must have | Avoid |
|---|---|---|---|---|
| Marketing landing | Persuade | nav → hero → 3–6 sections → closing CTA → footer | one promise, one primary CTA, real proof, one authored moment | equal card grids, stock collages, five CTAs |
| Pricing | Persuade | heading → billing toggle → 3 tiers → comparison → FAQ | one highlighted tier, annual/monthly clarity, feature table | more than 3 main tiers, hidden fees |
| Auth | Operate | centered card 380–440px or split 50/50 | one task per screen, SSO, visible errors, password recovery | marketing copy, social login soup |
| App shell | Operate | sidebar 240–280 + topbar 56–64 + content | persistent nav, active state, keyboard shortcuts, command palette | giant logo headers, decorative heroes |
| Dashboard | Operate | KPI row → primary chart → secondary data → table | one question per view, consistent scales, drill-down | card soup, equal weight across 12 panels |
| List / table | Operate | toolbar → filters → table → pagination | bulk actions, sort, empty state, column priorities | 15 visible columns, unlabeled icons |
| Detail | Operate | header (title + actions) → tabs/sections → metadata aside | clear back path, primary action, related data | everything above the fold, no hierarchy |
| Settings | Operate | section nav + grouped forms | save model (auto vs explicit), destructive zone separated | one long unstructured form |
| Onboarding | Persuade/Operate | 2–4 steps + progress | skip, value first, resume | walls of text, forced tours |
| Docs | Read | sidebar + article + on-page TOC | 65–75ch measure, search, code copy | dense walls, no TOC |
| Portfolio / gallery | Experience | full-bleed artifact → statement → index | artifact first, quiet chrome, fast images | decoration competing with work |

### Marketing landing

- Navigation 64–72px, content edges equal left and right, section padding 96–192px.
- Hero: one headline (2–3 lines max at 1440), one supporting paragraph (≤2 lines), one primary + at most one secondary CTA.
- Proof belongs near the claim: logos, numbers, screenshots, quotes — real ones. Never invent customers or metrics.
- Alternate section rhythm (text/image, light/dark band); do not repeat the same layout five times.
- One authored moment: a hero entrance plus one or two deliberate interactions, not a fade-up on every section.
- Image-led pages need at least four real images. If you have none, use typography and color instead of decorative abstractions.

### App shell

- Sidebar 240–280px, collapsible; topbar 56–64px; content max 1280–1440px with 24–32px gutters.
- Active navigation is unmistakable: accent text/icon plus a subtle tinted background, not just bold.
- Primary action lives in the page header, not floating unless it is a single global create action.
- Keep global search or command palette in the topbar; keyboard shortcuts displayed in menus.
- Breadcrumbs only when hierarchy is deeper than two levels.

### Dashboard

- Start from questions, not charts: what decision does this screen support?
- 3–5 KPIs maximum; each with label, value, unit, comparison, and period.
- One primary chart at least 2× the area of secondary charts.
- Consistent color mapping across charts; direct labels over legends.
- Tables below charts for detail; export and filter actions in the toolbar.
- Empty and loading states per panel, not one screen-level spinner.

## Component specs

### Buttons

| Size | Height | Horizontal padding | Font | Use |
|---|---|---|---|---|
| sm | 32px | 12px | 13–14px / 500 | dense toolbars, tables |
| md | 40px | 16px | 14–15px / 500 | default |
| lg | 44–48px | 20–24px | 15–16px / 500 | marketing, auth |

- Hierarchy: primary (accent fill), secondary (surface + border), ghost (text only), danger (danger fill or text). One primary per view.
- Icon gap 8px; icon-only square 36–40px with a tooltip and `aria-label`.
- Loading: keep the label and width, add an inline spinner; disable while pending.
- Disabled: 40–50% opacity, `cursor: not-allowed`, no hover effect. Explain non-obvious reasons.
- Focus: 2px ring with 2px offset. Never remove it.
- Pressed: 1px translate or darker fill, 80–120ms; no bounce.

### Inputs and forms

- Height 40px default (32 compact, 48 large); radius from the scale; 12–14px horizontal padding.
- Label above, 6–8px gap, always visible. Placeholder is an example, never the label.
- Help text below the label or field; error text replaces help text and includes an icon.
- Border `border-strong`; on focus, accent border + focus ring. Invalid: danger border + message; never color alone.
- Validate on blur and on submit, not on every keystroke; preserve values on error.
- Single-column forms. Group related fields with headings; keep primary submit at the end, cancel secondary.
- Required fields marked once in the form header, not with a star on every label.
- Mobile: input font ≥16px to prevent iOS zoom; correct `type`, `inputmode`, and `autocomplete`.
- Checkbox/radio 18–20px; switch 36×20 with a 16px thumb; labels clickable.

### Tables

- Header height 40–44px, rows 44–52px (comfortable) or 32–40px (compact); never mix densities.
- Left-align text, right-align numbers, align decimals; tabular numerals.
- Hover tint; selected rows use `accent-soft` plus a checkmark or filled checkbox — never a colored side strip.
- Sort indicators visible on the active column; sticky header beyond ~15 rows.
- Bulk selection reveals a contextual action bar; clear selection control.
- Empty state inside the table area; loading uses skeleton rows matching column widths.
- Column priorities: identity → status → primary metric → actions. Hide the rest behind a detail view or overflow menu.
- Row actions: 1–2 visible, the rest in an overflow menu; row click and action click must not conflict.

### Cards

- Use a card when content is a self-contained, comparable unit (pricing tier, gallery item, metric). Do not use cards to structure a page.
- Padding 20–28px; radius from scale; border or shadow, not both.
- Nested cards are always wrong. Use inset panels, dividers, or tonal rows instead.
- A clickable card needs a clear affordance (hover, chevron, title underline) and a single action target.
- Same-size icon + heading + text cards must not be the default page structure.

### Modals and drawers

- Modal widths: 400 (confirm), 560 (form), 720 (complex). Drawer 360–480.
- Title 18–20px / 600; body 14–15px; footer actions right-aligned, primary rightmost, cancel left of it.
- Focus trap, Escape closes, backdrop click closes only for low-risk content, focus returns to trigger.
- Destructive confirm: name the object, state consequences, use danger button with a verb ("Delete project").
- Do not use a modal for tasks that need neither interruption nor protected focus.

### Toasts, tooltips, popovers

- Toasts: 4–6s, one action, max three stacked, bottom-right or top-center; not for critical errors (use inline or a dialog).
- Tooltips: 300–500ms delay, text ≤2 lines, never the only source of essential information; 12–13px.
- Popovers close on Escape and outside click; focus moves into them when they contain interactive content.
- Menus: 32–40px item height, 12–16px padding, shortcut hints right-aligned, destructive item separated and colored.

### Navigation

- Top-level items ≤5–7; overflow into a "More" menu rather than shrinking text.
- Active state: accent text/icon + subtle tint; hover on inactive items is quiet.
- Icon + label for core navigation; icon-only only for universal utilities, with tooltips.
- Badges are for counts/status, not decoration; cap at "99+".
- Tabs: 2–7 items, underline or pill with a clear selected state; overflow into a menu beyond that.

### Icons

- Never emoji or Unicode glyphs in UI. Use one open-license SVG family: Lucide (ISC), Phosphor/Tabler/Heroicons (MIT), Material Symbols (Apache-2.0), or authored SVGs.
- Self-host the SVGs or use a tree-shaken package; record the license in the repo. No hotlinking.
- One stroke width (1.5–2px at 24px) and sizes 16/20/24. Do not mix filled and outlined styles on one surface unless the system defines both roles.
- Use `currentColor` so icons inherit text color and states. Optimize with `viewBox`, no metadata, no embedded raster.
- Icon-only buttons need `aria-label` and a tooltip; icons never replace labels for core actions.
- Brand logos: Simple Icons (CC0) or official assets, following trademark guidelines. Do not recolor logos arbitrarily.

### Empty, loading, error

- Empty: icon or small illustration (optional), one sentence explaining what goes here, one primary action, secondary help link.
- Loading: skeletons that match the final layout; no spinner + skeleton together; inline spinner for actions under 2s.
- Error: what happened, why (if known), what to do next, and a retry action. Preserve user input.
- Partial failure: show what loaded, mark failed regions, never blank the whole page.

## State matrix

| Component | Hover | Active | Focus-visible | Disabled | Loading | Error | Selected |
|---|---|---|---|---|---|---|---|
| Button | fill shift | darker + 1px press | ring 2px | 40–50% | spinner, width kept | n/a | n/a |
| Input | border strong | n/a | accent border + ring | 40–50% | inline spinner | danger border + message | n/a |
| Row | tint | n/a | ring inset | 40–50% | skeleton | inline error icon | accent-soft + check |
| Nav item | tint | n/a | ring | 40–50% | n/a | n/a | accent + tint |
| Tab | tint | n/a | ring | 40–50% | n/a | n/a | underline/pill |

Every state must be reachable and visibly distinct. Hover alone is never a state for touch or keyboard.

## Responsive rules

- Breakpoints: 390, 768, 1024, 1280, 1536. Design 390 and 1440 first.
- Reflow: multi-column → single column at 768; sidebar → drawer or bottom nav; tables → cards or contained horizontal scroll with sticky first column.
- Hero headlines: reduce by one scale step per breakpoint; never overflow or clip.
- Touch: targets ≥44px, spacing ≥8px; hover-revealed actions become always visible or move to a menu.
- Typography: keep body ≥15px; fluid display via `clamp()`, body fixed.
- Forms: full-width inputs, labels above, buttons full-width on mobile when primary.
- Test 320px for overflow; test 200% zoom for overlap.

## Desktop

Desktop is not "web in a window". Follow the platform before the brand.

- Density: body 13–14px; control heights 28–36px; table rows 32–40px; padding tighter than web.
- Window chrome: native title bar, menus, resize behavior, snap, multi-window. Do not fake macOS traffic lights on Windows or vice versa.
- Keyboard: every primary action has a shortcut; menus show them; Tab order follows visual order; Escape cancels; Enter confirms.
- Context menus for secondary actions; drag-and-drop with a visible drop target; multi-select with Shift/Ctrl.
- System theme and accent: respect light/dark, high contrast, and reduced motion. Do not force a brand accent over a user's system accent unless the brief demands it.
- High DPI: use logical units; never hardcode bitmap sizes; test 125%, 150%, 200%.
- Accessibility: expose names/roles to the platform accessibility API; QWidget/QML controls do this if you use real controls.

### Qt Widgets

- QSS is a CSS subset: colors, borders, radius, padding, fonts. No `box-shadow`, no transitions. Use `QGraphicsDropShadowEffect` sparingly, or QML for modern surfaces.
- Prefer layouts + spacing over fixed geometry; 8px margins, 12–16px gaps, 32px control height.
- Use `QPalette` and `QStyle` for native controls where possible; style only what needs branding.
- Icons as SVG via `QIcon`; provide 16/20/24px variants; never scale a bitmap up.
- Enable high-DPI scaling; use `QFontMetrics` for measuring, not assumptions.
- Provide a light/dark palette and a way to follow the system theme.

### Qt QML

```qml
// Theme.qml — register in qmldir: singleton Theme 1.0 Theme.qml
pragma Singleton
import QtQuick

QtObject {
    readonly property color canvas: "#f7f7f5"
    readonly property color surface: "#ffffff"
    readonly property color text: "#16181d"
    readonly property color textMuted: "#5b616e"
    readonly property color border: "#e3e3df"
    readonly property color accent: "#2f5fe0"
    readonly property color onAccent: "#ffffff"
    readonly property int radius: 8
    readonly property int controlHeight: 36
    readonly property int durationFast: 120
}
```

- Use `SystemPalette` or a theme service to follow OS light/dark; do not hardcode `#ffffff` windows.
- Prefer `QtQuick.Controls` with a customized style over hand-drawn controls; you inherit focus, keyboard, and accessibility behavior.
- Animations via `Behavior`/`NumberAnimation`, 120–200ms; `easing.type: Easing.OutCubic`; respect reduced motion.
- Use `dp`/logical pixels; test 125–200% scaling.
- QML `MultiEffect` can provide blur/shadow; keep effects off dense lists and low-end GPUs.

### Win32 / WPF

- Use standard controls and Fluent/Mica where the OS supports it; do not reimplement scrollbars or menus.
- Respect system accent, dark mode, high contrast, and animation settings.
- Provide keyboard access and accelerators everywhere; verify with Narrator or Accessibility Insights.

## Browser surfaces

These ship with browser defaults that belong to no design system. Theme them or they will read as unfinished:

```css
::selection { background: var(--color-accent-soft); color: var(--color-text); }
html { scrollbar-color: var(--color-border-strong) transparent; caret-color: var(--color-accent); }
a { text-underline-offset: 3px; text-decoration-thickness: 1px; }
:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
table { font-variant-numeric: tabular-nums; }
```

Also set `color-scheme` per theme so native scrollbars, form controls, and autofill match.
