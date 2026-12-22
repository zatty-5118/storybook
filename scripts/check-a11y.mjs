// Accessibility checks for zatty Design System.
//   1. Contrast: semantic text color pairs must reach 4.5:1 (WCAG AA)
//      in every resolvable context (base light/dark, portfolio accents, blog).
//   2. Static SCSS hints: font-size below 10px, interactive sizes below the
//      44px touch target, and pointer-cursor files without :focus-visible.
// Contrast failures exit non-zero; SCSS findings are warnings only.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { loadTokenLayers, mergeBlocks, resolveValue } from "./tokenCss.mjs";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const CONTRAST_MIN = 4.5;
const TOUCH_MIN = 44;
const FONT_MIN = 10;

const TEXT_PAIRS = [
  ["--zds-color-text-primary", "--zds-color-bg"],
  ["--zds-color-text-secondary", "--zds-color-bg"],
  ["--zds-color-text-primary", "--zds-color-surface"],
  ["--zds-color-on-action-primary", "--zds-color-action-primary"],
  ["--zds-color-danger", "--zds-color-danger-soft"],
  ["--zds-color-success", "--zds-color-success-soft"],
  ["--zds-color-warning", "--zds-color-warning-soft"],
  ["--zds-color-info", "--zds-color-info-soft"],
];

function parseColor(value) {
  if (!value) return null;
  const hex = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    const digits = hex[1].length === 3 ? [...hex[1]].map((c) => c + c).join("") : hex[1];
    return [0, 2, 4].map((i) => parseInt(digits.slice(i, i + 2), 16));
  }
  const rgb = value.match(/^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i);
  if (rgb) return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  return null;
}

function luminance([r, g, b]) {
  const linear = [r, g, b].map((channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(fg, bg) {
  const [hi, lo] = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
}

function checkContrast() {
  const layers = loadTokenLayers();
  const primitive = mergeBlocks(layers.primitive, [":root"]);
  const semanticLight = mergeBlocks(layers.semantic, [":root"]);
  const semanticDark = mergeBlocks(layers.semantic, [":root", ':root[data-mode="dark"]']);

  const contexts = [
    ["base / light", { ...primitive, ...semanticLight }],
    ["base / dark", { ...primitive, ...semanticDark }],
  ];
  for (const block of layers.themes) {
    const isDark = block.selector.includes('[data-mode="dark"]');
    const base = isDark ? semanticDark : semanticLight;
    // Theme blocks layer over the semantic base of the same mode. Portfolio
    // accent blocks assume the portfolio theme block is also applied.
    const portfolioBase = block.selector.includes('[data-accent=')
      ? mergeBlocks(layers.themes, [':root[data-theme="portfolio"]'])
      : {};
    contexts.push([
      block.selector.replace(":root", "").trim() || "theme",
      { ...primitive, ...base, ...portfolioBase, ...block.vars },
    ]);
  }

  let failures = 0;
  let checked = 0;
  console.log(`Contrast (text pairs, minimum ${CONTRAST_MIN}:1)`);
  for (const [label, vars] of contexts) {
    console.log(`\n  [${label}]`);
    for (const [fgName, bgName] of TEXT_PAIRS) {
      const fgValue = resolveValue(vars[fgName], vars);
      const bgValue = resolveValue(vars[bgName], vars);
      const fg = parseColor(fgValue);
      const bg = parseColor(bgValue);
      const pairLabel = `${fgName.replace("--zds-color-", "")} on ${bgName.replace("--zds-color-", "")}`;
      if (!fg || !bg) {
        console.log(`    SKIP  ${pairLabel} (unresolvable: ${fgValue ?? "?"} / ${bgValue ?? "?"})`);
        continue;
      }
      const ratio = contrastRatio(fg, bg);
      checked += 1;
      const pass = ratio >= CONTRAST_MIN;
      if (!pass) failures += 1;
      console.log(
        `    ${pass ? "PASS" : "FAIL"}  ${pairLabel}: ${ratio.toFixed(2)}:1 (${fgValue} on ${bgValue})`,
      );
    }
  }
  console.log(`\n  ${checked - failures}/${checked} pairs pass.`);
  return failures;
}

function listScssFiles(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) files.push(...listScssFiles(path));
    else if (entry.endsWith(".scss")) files.push(path);
  }
  return files;
}

const INTERACTIVE_SELECTOR =
  /(button|btn|item|tab|chip|link|close|clear|toggle|input|select|textarea|checkbox|radio|switch|trigger|handle|thumb|page|nav|menu|card)/i;

function checkScss() {
  const warnings = [];
  const files = [
    ...listScssFiles(join(rootDir, "src/components")),
    ...listScssFiles(join(rootDir, "src/patterns")),
  ];
  for (const file of files) {
    const rel = relative(rootDir, file);
    const scss = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

    for (const match of scss.matchAll(/font-size\s*:\s*([\d.]+)px/g)) {
      if (Number(match[1]) < FONT_MIN) {
        warnings.push(`${rel}: font-size ${match[1]}px is below the ${FONT_MIN}px minimum`);
      }
    }

    // Line scan with a selector stack so nested SCSS rules are attributed
    // to their full selector path (e.g. ".sm .icon svg" stays non-interactive
    // only when no ancestor looks interactive).
    const stack = [];
    for (const rawLine of scss.split("\n")) {
      const line = rawLine.trim();
      if (line.endsWith("{")) {
        stack.push(line.slice(0, -1).trim());
        continue;
      }
      if (line.startsWith("}")) {
        stack.pop();
        continue;
      }
      const selector = stack.join(" ");
      const isSizeVariant = /(^|\s)\.(sm|md|lg)\b/.test(selector) && /cursor\s*:\s*pointer/.test(scss);
      if (!selector || (!INTERACTIVE_SELECTOR.test(selector) && !isSizeVariant)) continue;
      if (/svg|icon/.test(stack[stack.length - 1] ?? "")) continue;
      const size = line.match(/^(min-height|min-width|height|width)\s*:\s*([\d.]+)px/);
      if (size && Number(size[2]) < TOUCH_MIN) {
        warnings.push(
          `${rel}: "${selector}" ${size[1]} ${size[2]}px is below the ${TOUCH_MIN}px touch target (check padding/label hit area)`,
        );
      }
    }

    if (/cursor\s*:\s*pointer/.test(scss) && !scss.includes(":focus-visible")) {
      warnings.push(`${rel}: has cursor:pointer but no :focus-visible style`);
    }
  }

  console.log(`\nStatic SCSS hints (${files.length} files, warnings only)`);
  if (warnings.length === 0) {
    console.log("  No warnings.");
  } else {
    for (const warning of [...new Set(warnings)]) console.log(`  WARN  ${warning}`);
    console.log(`  ${new Set(warnings).size} warning(s). Small visual sizes are fine when the hit area (padding/label) reaches ${TOUCH_MIN}px.`);
  }
  return warnings.length;
}

const contrastFailures = checkContrast();
checkScss();
if (contrastFailures > 0) {
  console.error(`\ncheck:a11y FAILED: ${contrastFailures} contrast pair(s) below ${CONTRAST_MIN}:1.`);
  process.exit(1);
}
console.log("\ncheck:a11y OK (contrast). SCSS warnings above need a human look, not a build failure.");
