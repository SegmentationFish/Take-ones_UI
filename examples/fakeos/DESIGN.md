---
name: Obsidian OS
description: A fake operating system in the browser. Precision Tech direction, impact 2, one signature moment — a single continuous camera.
mode: operate
dials:
  expression: 2
  density: 3
  motion: 2
impact: 2
signature: "One camera. Opening an app, Mission Control, closing it, and minimising all happen on one continuous transform — no cuts, no crossfades."

colors:
  canvas: "#fbfbfd"
  wall-paper:
    light: "linear-gradient(168deg, #eef0f4 0%, #e6e8ee 42%, #dfe2e9 100%)"
    dark: "linear-gradient(168deg, #16171a 0%, #101113 46%, #0a0a0c 100%)"
  surface: "#ffffff"
  surface-2: "#f5f5f7"
  surface-3: "#ecedf0"
  text: "#16181d"
  text-muted: "#6e6e73"
  text-subtle: "#5f6470"
  border: "#e2e2e7"
  border-strong: "#76777d"
  accent: "#0068d1"
  accent-hover: "#0057ae"
  accent-soft: "#e8f0fd"
  on-accent: "#ffffff"
  focus: "#0068d1"
  success: "#0f7b45"
  warning: "#8a5a00"
  danger: "#c0342b"
  terminal:
    bg: "#0d0e11"
    text: "#d7dae0"
    muted: "#8b909a"
    prompt: "#7fb3ff"

typography:
  family-sans: "Inter, -apple-system, Segoe UI, PingFang SC, Microsoft YaHei, system-ui, sans-serif"
  family-mono: "ui-monospace, SF Mono, Cascadia Mono, Menlo, Consolas, monospace"
  display:
    fontSize: 30px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.03em
  title:
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.01em
  body:
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
  caption:
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.45
  mono:
    fontSize: 12.5px
    fontWeight: 400
    lineHeight: 1.65

rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  window: 12px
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

components:
  window:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.border}"
    rounded: "{rounded.window}"
    shadow: "0 1px 1px rgba(16,18,24,.04), 0 8px 24px -6px rgba(16,18,24,.10), 0 32px 64px -24px rgba(16,18,24,.18)"
    titlebar-height: 44px
  titlebar:
    backgroundColor: "{colors.surface-2}"
    borderBottom: "1px solid {colors.border}"
    textColor: "{colors.text}"
  dock:
    backgroundColor: "rgba(255,255,255,.72)"
    backdrop: "blur(24px) saturate(180%)"
    borderColor: "rgba(255,255,255,.7)"
    rounded: "{rounded.xl}"
    item: 44px
  menubar:
    height: 28px
    fontSize: 12.5px
    textColor: "{colors.text}"
    activeBackground: "{colors.accent}"
    activeTextColor: "{colors.on-accent}"
  menubar-panel:
    backgroundColor: "rgba(255,255,255,.86)"
    backdrop: "blur(28px) saturate(180%)"
    borderColor: "{colors.border}"
    rounded: "{rounded.lg}"
    rowHeight: 28px
  spotlight:
    width: 660px
    backgroundColor: "rgba(255,255,255,.82)"
    backdrop: "blur(32px) saturate(180%)"
    rounded: "{rounded.xl}"
    rowHeight: 40px
  toast:
    backgroundColor: "rgba(22,24,29,.92)"
    textColor: "#f5f5f7"
    rounded: "{rounded.md}"
  terminal:
    backgroundColor: "{colors.terminal.bg}"
    textColor: "{colors.terminal.text}"
    rounded: "{rounded.window}"
---

# Obsidian OS — design contract

## Visual thesis

A precision instrument that happens to be a desktop: warm-white chrome at hairline precision, one electric blue, and a single dark technical surface (the terminal) as the one place the world shows its depth. Nothing glows, nothing floats without purpose, and the whole system is held together by **one camera**.

## Modes

- Primary mode: **Operate**. Every screen answers "can I finish the task".
- Dials: Expression 2 / Density 3 / Motion 2.
- Impact: **2 Signature** — one moment, one supporting detail, nothing else.
- Secondary surfaces: the welcome pane reads as Read; nothing here is Persuade.

## Impact

- **Signature moment:** the single camera. `openApp`, `missionControl`, `closeApp` and `minimise` are all expressions of one transform. The user never sees a cut.
- **Supporting detail:** the mono status readout in the menu bar (time, battery, network), used as a quiet high-tech cue rather than a decorative HUD.
- **Never:** neon, scanlines, glow rings, particle fields, fake hex, second accent, second signature moment, animation on the Dock or menu bar hover.

## Layout

- Desktop: wall paper, 28px menu bar, Dock centred at the bottom (44px items, 24px panel padding).
- Windows: free-floating, min 420×320, default 900×600, centred with a 12px cascade offset when opening a second window.
- Grid: 24px gutters, card padding 20–24px, window body padding 20px.
- Mission Control: windows scale to 42% and land on a 3-column spread; the desktop recedes but never disappears (opacity 0.35).
- Breakpoints: < 900px → single column, Dock un-magnified, Spotlight full width minus 32px. < 640px → windows full-bleed, titlebar becomes a back row.

## Components and states

- **Window:** titlebar 44px (traffic lights + centred title + right actions), body scrolls independently, resize handle at the bottom-right corner only.
- **Traffic lights:** 12px, 20px hit area (44px effective via padding), colour only on window hover/focus; the group reveals glyphs on group hover.
- **Dock:** item 44px, gap 8px, active indicator is a 4px dot below, not a badge. Labels appear on hover only, 120ms, no bounce.
- **Menu bar:** menus open on click and on hover after a first click; active menu holds the accent fill. Rows 28px, shortcuts right-aligned in mono.
- **Spotlight:** 660px, 16px inner padding, result rows 40px, keyboard-first (↑↓ Enter Esc), real filtering over a real app list.
- **Toast:** bottom-centre above the Dock, 4s, one at a time, `aria-live="polite"`, never for critical errors.
- **Terminal:** one dark surface, 13px mono, real command parser for a small command set; help on `help`.
- **Empty states:** every pane that can be empty says what goes here and offers the next action.

## Motion

- UI feedback 120–200ms. Window and camera 320–480ms with `cubic-bezier(.22,.61,.36,1)`.
- One camera: `--cam-x/y/scale` on a single `#world` element; windows are positioned in world space and never animate their own transform for camera moves.
- Reduced motion: the camera becomes an instant state change, windows appear without scale, the Dock stops magnifying, nothing is hidden.
- No parallax, no scroll-jacking, no idle animation except the clock.

## Assets and copy

- Icons: authored inline SVG, single `currentColor`, 1.5px stroke, sizes 16/20/24. No emoji, no second family.
- Images: the wall paper and the file preview are CSS/SVG generated; no external files, no network fetch.
- Copy: one language (Simplified Chinese UI with English command names in the terminal), sentence case, verb-first buttons, no invented metrics.

## Do not

- No nested cards, no eyebrow labels above headings, no gradient text.
- No coloured side borders; no hard offset shadows.
- No emoji icons; no mixed icon families.
- No second accent; no pure-black surfaces in light mode or pure-white surfaces in dark mode.
- No fake data presented as real (the system monitor is explicitly a demo readout).
- No effect stack: the glass is one material (Dock, menu panel, Spotlight), used only where a real backdrop exists behind it.
