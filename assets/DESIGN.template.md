---
name: Project design system
description: Quiet, precise product UI — warm off-white canvas, one blue accent, hairline borders, comfortable density.
mode: operate
dials:
  expression: 2
  density: 3
  motion: 1
impact: 1
signature: "None on core screens; one command-palette reveal on the marketing shell."

colors:
  canvas: "#f7f7f5"
  surface: "#ffffff"
  surface-2: "#f1f1ee"
  text: "#16181d"
  text-muted: "#5b616e"
  text-subtle: "#6b707a"
  border: "#e3e3df"
  border-strong: "#8b8b84"
  accent: "#2f5fe0"
  accent-hover: "#2450c7"
  accent-soft: "#e8edfb"
  on-accent: "#ffffff"
  focus: "#2f5fe0"
  success: "#157f3d"
  warning: "#9a6400"
  danger: "#c0362c"

typography:
  display-xl:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: -0.03em
  display-lg:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.02em
  title-lg:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.01em
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  body-sm:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
  5xl: 128px

components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 {spacing.md}"
    height: 40px
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    borderColor: "{colors.border-strong}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 {spacing.md}"
    height: 40px
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0 {spacing.sm}"
    height: 36px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    borderColor: "{colors.border-strong}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: "0 {spacing.sm}"
    height: 40px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    borderColor: "{colors.border}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  nav-item:
    textColor: "{colors.text-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs} {spacing.sm}"
    height: 36px
  nav-item-active:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs} {spacing.sm}"
    height: 36px
  table-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body-sm}"
    height: 48px
  modal:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
    width: 560px
---

# Project design system

Replace the example values above with the project's real tokens; keep the section shape.

## Visual thesis

One sentence: the world, the temperature, the one idea a visitor should remember. If it could describe any product, rewrite it.

## Modes

- Primary mode: Operate.
- Dials: Expression 2 / Density 3 / Motion 1.
- Impact: 1 Refined.
- Secondary surfaces: auth is Persuade-lite; docs are Read.

## Impact

- Level: 1 Refined. Core screens stay quiet; the marketing shell may use level 2.
- Allowed expression: one accent, hairlines, precise states, one authored detail.
- Signature moment: one command-palette reveal on the marketing shell; none on task screens.
- Never: animated saves, effect stacks, HUD/neon, more than one signature moment.

## Layout

- Grid: 12 columns, 24px gutters, 32px page margins; content max 1200px.
- App shell: sidebar 264px, topbar 60px, content gutters 32px.
- Section spacing: 96px desktop / 48px mobile; card padding 24px.
- Breakpoints: 390 / 768 / 1024 / 1280.

## Components and states

- Buttons: 40px default; one primary per view; loading keeps width; disabled 45% opacity.
- Inputs: 40px, label above 8px, help/error below 6px, focus ring 2px.
- Rows: 48px, hover tint, selected uses accent-soft plus a checkmark.
- Overlays: modal 560px, drawer 420px, popover 8px offset; focus trapped.
- Every async region has loading, empty, and error states.

## Motion

- 120–200ms for UI; ease-out entrances; transform/opacity only.
- No signature moment on Operate surfaces; feedback only.
- Reduced motion removes transitions and reveals nothing that was hidden.

## Assets and copy

- Images: project-owned or CC0/CC BY, credited in one footer line.
- Icons: one open-license SVG family (Lucide ISC / Phosphor / Tabler / Heroicons MIT), 16/20/24px, self-hosted. License: <name>. Never emoji.
- Copy: sentence case, verb-first buttons, one UI language.

## Do not

- No eyebrow labels, nested cards, gradient text, emoji icons, mixed icon families, or decorative glass.
- No hard offset shadows or colored side borders.
- No second accent; no pure black/white large surfaces in dark mode.
- No effect stacks, HUD/neon, or more than one signature moment.
- No invented metrics, testimonials, or product data.
