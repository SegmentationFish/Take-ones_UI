#!/usr/bin/env node
/**
 * WCAG 2.x contrast checker with optional passing-variant suggestions.
 *
 * Usage:
 *   node contrast.mjs "#777777" "#ffffff"
 *   node contrast.mjs --pairs "#777/#fff,#2f5fe0/#f7f7f5"
 *   node contrast.mjs --stdin < pairs.txt        (lines: fg bg | fg/bg | fg,bg)
 *   node contrast.mjs "#777" "#fff" --suggest
 *
 * Options:
 *   --json      machine-readable output
 *   --suggest   suggest a passing foreground variant for failing AA text pairs
 *   --fail      exit 1 when any pair fails AA normal text (4.5:1)
 *
 * Thresholds: AA text 4.5, AA large 3, AAA text 7, UI 3.
 */

import fs from "node:fs";

const AA_TEXT = 4.5;
const AA_LARGE = 3;
const AAA_TEXT = 7;
const UI = 3;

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

function channel(c) {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}

function luminance([r, g, b]) {
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

function rgbToHsl([r, g, b]) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === rn) h = (gn - bn) / d + (gn < bn ? 6 : 0);
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
  }
  return [h, s, l];
}

function hslToRgb([h, s, l]) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hp = ((h % 360) + 360) % 360 / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let rgb;
  if (hp < 1) rgb = [c, x, 0];
  else if (hp < 2) rgb = [x, c, 0];
  else if (hp < 3) rgb = [0, c, x];
  else if (hp < 4) rgb = [0, x, c];
  else if (hp < 5) rgb = [x, 0, c];
  else rgb = [c, 0, x];
  const m = l - c / 2;
  return rgb.map((v) => (v + m) * 255);
}

function suggestVariant(fg, bg, target = AA_TEXT) {
  const [h, s, l] = rgbToHsl(fg);
  const candidates = [];
  for (const dir of [-1, 1]) {
    for (let step = 1; step <= 100; step += 1) {
      const nextL = Math.min(1, Math.max(0, l + (dir * step) / 100));
      const rgb = hslToRgb([h, s, nextL]);
      const ratio = contrast(rgb, bg);
      if (ratio >= target) {
        candidates.push({ rgb, ratio, delta: step });
        break;
      }
      if (nextL === 0 || nextL === 1) break;
    }
  }
  candidates.sort((a, b) => a.delta - b.delta);
  return candidates[0] ?? null;
}

function parsePairsSource(source) {
  const pairs = [];
  for (const line of source.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("//") || trimmed.startsWith("# ")) continue;
    const parts = trimmed.split(/[\s,/]+/).filter(Boolean);
    if (parts.length !== 2) {
      throw new Error(`cannot parse pair "${trimmed}" (expected "fg bg" or "fg/bg")`);
    }
    pairs.push(parts);
  }
  return pairs;
}

function usage() {
  return [
    "Usage:",
    '  node contrast.mjs "#777777" "#ffffff" [more fg bg pairs]',
    '  node contrast.mjs --pairs "#777/#fff,#2f5fe0/#f7f7f5"',
    "  node contrast.mjs --stdin < pairs.txt",
    "Options: --json  --suggest  --fail",
  ].join("\n");
}

function main() {
  const argv = process.argv.slice(2);
  const options = { json: false, suggest: false, fail: false, stdin: false };
  const positional = [];
  const inlinePairs = [];

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--json") options.json = true;
    else if (arg === "--suggest") options.suggest = true;
    else if (arg === "--fail") options.fail = true;
    else if (arg === "--stdin") options.stdin = true;
    else if (arg === "--pairs") {
      const value = argv[i + 1];
      if (!value) throw new Error("--pairs requires a value");
      i += 1;
      for (const item of value.split(",")) {
        const parts = item.split("/").map((v) => v.trim()).filter(Boolean);
        if (parts.length !== 2) throw new Error(`cannot parse pair "${item}" (expected fg/bg)`);
        inlinePairs.push(parts);
      }
    } else if (arg === "--help" || arg === "-h") {
      console.log(usage());
      return 0;
    } else if (arg.startsWith("--")) {
      throw new Error(`unknown option "${arg}"\n${usage()}`);
    } else {
      positional.push(arg);
    }
  }

  const pairs = [...inlinePairs];
  if (options.stdin) pairs.push(...parsePairsSource(fs.readFileSync(0, "utf8")));
  if (positional.length) {
    if (positional.length % 2 !== 0) {
      throw new Error("positional colors must come in fg/bg pairs\n" + usage());
    }
    for (let i = 0; i < positional.length; i += 2) {
      pairs.push([positional[i], positional[i + 1]]);
    }
  }
  if (pairs.length === 0) throw new Error("no color pairs given\n" + usage());

  const results = pairs.map(([fgInput, bgInput]) => {
    const fg = parseHex(fgInput);
    const bg = parseHex(bgInput);
    const ratio = contrast(fg, bg);
    const result = {
      fg: toHex(fg),
      bg: toHex(bg),
      ratio: Number(ratio.toFixed(2)),
      passes: {
        aaText: ratio >= AA_TEXT,
        aaLarge: ratio >= AA_LARGE,
        aaaText: ratio >= AAA_TEXT,
        ui: ratio >= UI,
      },
    };
    if (options.suggest && !result.passes.aaText) {
      const variant = suggestVariant(fg, bg, AA_TEXT);
      if (variant) {
        result.suggestion = {
          hex: toHex(variant.rgb),
          ratio: Number(variant.ratio.toFixed(2)),
        };
      }
    }
    return result;
  });

  if (options.json) {
    console.log(JSON.stringify(results, null, 2));
  } else {
    const header = ["FG", "BG", "Ratio", "AA-text", "AA-large", "AAA-text", "UI"];
    const rows = results.map((r) => [
      r.fg,
      r.bg,
      `${r.ratio.toFixed(2)}:1`,
      r.passes.aaText ? "PASS" : "FAIL",
      r.passes.aaLarge ? "PASS" : "FAIL",
      r.passes.aaaText ? "PASS" : "FAIL",
      r.passes.ui ? "PASS" : "FAIL",
    ]);
    const widths = header.map((h, i) =>
      Math.max(h.length, ...rows.map((row) => row[i].length)),
    );
    const printRow = (row) =>
      row.map((cell, i) => cell.padEnd(widths[i])).join("  ").trimEnd();
    console.log(printRow(header));
    console.log(widths.map((w) => "-".repeat(w)).join("  "));
    for (const row of rows) console.log(printRow(row));
    if (options.suggest) {
      for (const r of results) {
        if (r.suggestion) {
          console.log(
            `\nAA text fix for ${r.fg} on ${r.bg}: ${r.suggestion.hex} (${r.suggestion.ratio.toFixed(2)}:1)`,
          );
        }
      }
    }
  }

  if (options.fail && results.some((r) => !r.passes.aaText)) return 1;
  return 0;
}

try {
  process.exitCode = main();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 2;
}
