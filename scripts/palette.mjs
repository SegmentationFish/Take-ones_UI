#!/usr/bin/env node
/**
 * Generate an accent ramp and a tinted neutral ramp from one seed color.
 * Uses OKLCH with per-step gamut clamping, so every output is valid sRGB.
 *
 * Usage:
 *   node palette.mjs "#2f5fe0"
 *   node palette.mjs "#0f766e" --css --name brand
 *   node palette.mjs "#d97757" --json
 *
 * Options:
 *   --css           print paste-ready custom properties
 *   --json          machine-readable output
 *   --name <prefix> CSS variable prefix (default: accent)
 */

const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const L_TARGETS = [0.97, 0.94, 0.89, 0.82, 0.73, 0.64, 0.55, 0.47, 0.40, 0.33, 0.26];
const C_FACTORS = [0.10, 0.18, 0.32, 0.50, 0.70, 0.86, 1.0, 0.98, 0.90, 0.80, 0.68];
const INK_DARK = [22, 24, 29]; // #16181d
const INK_LIGHT = [255, 255, 255];

function parseHex(input) {
  const raw = String(input ?? "").trim();
  const s = raw.replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(s)) {
    return [...s].map((ch) => parseInt(ch + ch, 16));
  }
  if (/^[0-9a-f]{6}$/i.test(s)) {
    return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16));
  }
  throw new Error(`invalid hex color "${raw}" (use #rgb or #rrggbb)`);
}

function toHex(rgb) {
  return (
    "#" +
    rgb
      .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0"))
      .join("")
  );
}

function srgbToLinear(c) {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}

function linearToSrgb(c) {
  return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
}

function rgbToOklch(rgb) {
  const [r, g, b] = rgb.map(srgbToLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.hypot(A, B);
  let h = C < 1e-5 ? 0 : (Math.atan2(B, A) * 180) / Math.PI;
  if (h < 0) h += 360;
  return { L, C, h };
}

function oklchToLinear(L, C, h) {
  const A = C * Math.cos((h * Math.PI) / 180);
  const B = C * Math.sin((h * Math.PI) / 180);
  const l_ = L + 0.3963377774 * A + 0.2158037573 * B;
  const m_ = L - 0.1055613458 * A - 0.0638541728 * B;
  const s_ = L - 0.0894841775 * A - 1.291485548 * B;
  const l = l_ ** 3;
  const m = m_ ** 3;
  const s = s_ ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

function inGamut(linear) {
  return linear.every((v) => v >= -1e-6 && v <= 1 + 1e-6);
}

function clampChroma(L, C, h) {
  if (C <= 0) return 0;
  if (inGamut(oklchToLinear(L, C, h))) return C;
  let lo = 0;
  let hi = C;
  for (let i = 0; i < 24; i += 1) {
    const mid = (lo + hi) / 2;
    if (inGamut(oklchToLinear(L, mid, h))) lo = mid;
    else hi = mid;
  }
  return lo;
}

function oklchToRgb(L, C, h) {
  const chroma = clampChroma(L, C, h);
  const linear = oklchToLinear(L, chroma, h);
  const srgb = linear.map((v) => Math.min(1, Math.max(0, linearToSrgb(v))) * 255);
  return { rgb: srgb, hex: toHex(srgb), chroma };
}

function luminance(rgb) {
  const [r, g, b] = rgb.map(srgbToLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function inkFor(rgb) {
  const dark = contrast(rgb, INK_DARK);
  const light = contrast(rgb, INK_LIGHT);
  return dark >= light
    ? { hex: toHex(INK_DARK), ratio: dark }
    : { hex: toHex(INK_LIGHT), ratio: light };
}

function buildRamp(seed, kind) {
  return STEPS.map((step, i) => {
    const L = L_TARGETS[i];
    const C = kind === "accent" ? seed.C * C_FACTORS[i] : Math.min(0.008, seed.C * 0.04);
    const result = oklchToRgb(L, C, seed.h);
    return {
      step,
      hex: result.hex,
      oklch: { L, C: result.chroma, h: seed.h },
      ink: inkFor(result.rgb),
    };
  });
}

function usage() {
  return [
    "Usage:",
    '  node palette.mjs "#2f5fe0" [--css] [--json] [--name accent]',
    "Options: --css  --json  --name <prefix>",
  ].join("\n");
}

function main() {
  const argv = process.argv.slice(2);
  let seedInput = null;
  let css = false;
  let json = false;
  let name = "accent";

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--css") css = true;
    else if (arg === "--json") json = true;
    else if (arg === "--name") {
      const value = argv[i + 1];
      if (!value || !/^[a-z][a-z0-9-]*$/i.test(value)) {
        throw new Error("--name requires a simple identifier");
      }
      name = value;
      i += 1;
    } else if (arg === "--help" || arg === "-h") {
      console.log(usage());
      return 0;
    } else if (arg.startsWith("--")) {
      throw new Error(`unknown option "${arg}"\n${usage()}`);
    } else if (seedInput === null) {
      seedInput = arg;
    } else {
      throw new Error(`unexpected argument "${arg}"\n${usage()}`);
    }
  }

  if (seedInput === null) seedInput = "#2f5fe0";
  const seedRgb = parseHex(seedInput);
  const seed = rgbToOklch(seedRgb);
  const accent = buildRamp(seed, "accent");
  const neutral = buildRamp(seed, "neutral");

  if (json) {
    console.log(
      JSON.stringify(
        {
          seed: {
            hex: toHex(seedRgb),
            oklch: { L: Number(seed.L.toFixed(3)), C: Number(seed.C.toFixed(3)), h: Number(seed.h.toFixed(1)) },
          },
          [name]: accent.map((r) => ({
            step: r.step,
            hex: r.hex,
            oklch: {
              L: Number(r.oklch.L.toFixed(3)),
              C: Number(r.oklch.C.toFixed(3)),
              h: Number(r.oklch.h.toFixed(1)),
            },
            ink: { hex: r.ink.hex, ratio: Number(r.ink.ratio.toFixed(2)) },
          })),
          neutral: neutral.map((r) => ({
            step: r.step,
            hex: r.hex,
            oklch: {
              L: Number(r.oklch.L.toFixed(3)),
              C: Number(r.oklch.C.toFixed(3)),
              h: Number(r.oklch.h.toFixed(1)),
            },
            ink: { hex: r.ink.hex, ratio: Number(r.ink.ratio.toFixed(2)) },
          })),
        },
        null,
        2,
      ),
    );
    return 0;
  }

  console.log(
    `Seed ${toHex(seedRgb)} -> oklch(${seed.L.toFixed(3)} ${seed.C.toFixed(3)} ${seed.h.toFixed(1)})`,
  );

  const render = (title, ramp) => {
    console.log(`\n${title}`);
    const header = ["Step", "Hex", "OKLCH", "Ink (best)"];
    const rows = ramp.map((r) => [
      String(r.step),
      r.hex,
      `oklch(${r.oklch.L.toFixed(3)} ${r.oklch.C.toFixed(3)} ${r.oklch.h.toFixed(1)})`,
      `${r.ink.hex} (${r.ink.ratio.toFixed(2)}:1)`,
    ]);
    const widths = header.map((h, i) => Math.max(h.length, ...rows.map((row) => row[i].length)));
    const printRow = (row) => row.map((cell, i) => cell.padEnd(widths[i])).join("  ").trimEnd();
    console.log(printRow(header));
    console.log(widths.map((w) => "-".repeat(w)).join("  "));
    for (const row of rows) console.log(printRow(row));
  };

  render(`${name} ramp`, accent);
  render("neutral ramp", neutral);

  if (css) {
    console.log("\n:root {");
    for (const r of accent) console.log(`  --${name}-${r.step}: ${r.hex};`);
    console.log("");
    for (const r of neutral) console.log(`  --neutral-${r.step}: ${r.hex};`);
    console.log("}");
  } else {
    console.log(
      '\nUse 600-700 for text/icons on light, 300-400 for text/icons on dark. Verify pairs with: node contrast.mjs "#hex" "#hex"',
    );
  }
  return 0;
}

try {
  process.exitCode = main();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 2;
}
