/*
 * zatty Design System v4 — automated checks (no extra packages).
 *
 * Run: npm run check
 *
 * This is a static guardrail, not a browser test. It checks the rules that
 * can be decided from source alone: component structure, FLOCSS naming,
 * token coverage, WCAG contrast of documented color pairs, Catalog
 * composition, reduced-motion coverage, a touch-target heuristic, and the
 * local JS/CSS conventions (no `var`, quoted data URIs), and the
 * cross-browser normalization layer (common.css).
 * Visual regression and axe-in-browser checks need new packages
 * (Playwright / @storybook/test-runner) and are intentionally not here.
 */

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { CATEGORIES, TYPES } from "../src/v4/catalog/types.js";
import { composeDesignMd } from "../src/v4/catalog/composeDesignMd.js";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(rootDir, "src", "v4");
const componentsDir = join(srcDir, "components");
const catalogDir = join(srcDir, "catalog");
const tokensPath = join(srcDir, "tokens.css");

const failures = new Map();
const summary = [];

function fail(group, message) {
  if (!failures.has(group)) failures.set(group, []);
  failures.get(group).push(message);
}

function rel(path) {
  return relative(rootDir, path);
}

function read(path) {
  return readFileSync(path, "utf8");
}

function walk(dir, predicate) {
  const found = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) {
      found.push(...walk(path, predicate));
    } else if (predicate(path)) {
      found.push(path);
    }
  }
  return found.sort();
}

function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

/* Leaf rules of a stylesheet: [{ selector, body }].
 * @media / @supports blocks are recursed into; @keyframes are skipped. */
function parseCssRules(css) {
  const rules = [];
  const text = stripCssComments(css);

  function scan(chunk) {
    let index = 0;
    while (index < chunk.length) {
      const open = chunk.indexOf("{", index);
      if (open === -1) break;
      const prelude = chunk.slice(index, open).trim();
      let depth = 1;
      let cursor = open + 1;
      while (cursor < chunk.length && depth > 0) {
        if (chunk[cursor] === "{") depth += 1;
        if (chunk[cursor] === "}") depth -= 1;
        cursor += 1;
      }
      const body = chunk.slice(open + 1, cursor - 1);
      if (/^@(media|supports|layer)\b/.test(prelude)) {
        scan(body);
      } else if (!prelude.startsWith("@")) {
        rules.push({ selector: prelude, body });
      }
      index = cursor;
    }
  }

  scan(text);
  return rules;
}

/* ------------------------------------------------------------------ */
/* 1. Component structure                                              */
/* ------------------------------------------------------------------ */

const componentNames = readdirSync(componentsDir)
  .filter((entry) => statSync(join(componentsDir, entry)).isDirectory())
  .sort();

for (const name of componentNames) {
  const dir = join(componentsDir, name);
  for (const file of [`${name}.jsx`, `${name}.module.css`, `${name}.stories.jsx`]) {
    if (!existsSync(join(dir, file))) {
      fail("1. Component structure", `${rel(join(dir, file))}: missing`);
    }
  }
  const storiesPath = join(dir, `${name}.stories.jsx`);
  if (existsSync(storiesPath)) {
    const stories = read(storiesPath);
    if (!/tags:\s*\[[^\]]*"autodocs"/.test(stories)) {
      fail("1. Component structure", `${rel(storiesPath)}: tags does not include "autodocs"`);
    }
    if (!/export const Default\b/.test(stories)) {
      fail("1. Component structure", `${rel(storiesPath)}: no Default story`);
    }
  }
}
summary.push(["components", componentNames.length]);

/* ------------------------------------------------------------------ */
/* Shared CSS inventory                                                */
/* ------------------------------------------------------------------ */

const cssFiles = [
  ...walk(componentsDir, (path) => path.endsWith(".module.css")),
  ...walk(catalogDir, (path) => path.endsWith(".module.css")),
];
const cssByFile = new Map(cssFiles.map((path) => [path, read(path)]));
const rulesByFile = new Map(
  cssFiles.map((path) => [path, parseCssRules(cssByFile.get(path))]),
);

/* ------------------------------------------------------------------ */
/* 2. FLOCSS class naming                                              */
/* ------------------------------------------------------------------ */

const flocssPattern =
  /^(?:c-[a-z0-9]+(?:-[a-z0-9]+)*(?:__[a-z0-9]+(?:-[a-z0-9]+)*)?(?:--[a-z0-9]+(?:-[a-z0-9]+)*)?|is-[a-z0-9]+(?:-[a-z0-9]+)*)$/;

let classTokens = 0;
for (const [path, rules] of rulesByFile) {
  for (const rule of rules) {
    const classes = rule.selector.match(/\.(-?[_a-zA-Z][_a-zA-Z0-9-]*)/g) ?? [];
    for (const token of classes) {
      classTokens += 1;
      const className = token.slice(1);
      if (!flocssPattern.test(className)) {
        fail(
          "2. FLOCSS",
          `${rel(path)}: .${className} is not c-block(__element)?(--modifier)? or is-state`,
        );
      }
    }
  }
}
summary.push(["FLOCSS class tokens", classTokens]);

/* ------------------------------------------------------------------ */
/* 3. Token coverage                                                   */
/* ------------------------------------------------------------------ */

const tokensCss = read(tokensPath);
const tokenValues = new Map();
for (const match of stripCssComments(tokensCss).matchAll(/(--[a-zA-Z0-9-]+)\s*:\s*([^;]+);/g)) {
  /* First definition wins: later blocks are dark / reduced-motion overrides. */
  if (!tokenValues.has(match[1])) tokenValues.set(match[1], match[2].trim());
}

let tokenReferences = 0;
const referencedTokens = new Set();
for (const [path, css] of cssByFile) {
  const localDefinitions = new Set(
    [...stripCssComments(css).matchAll(/(--[a-zA-Z0-9-]+)\s*:/g)].map((m) => m[1]),
  );
  const reported = new Set();
  for (const match of stripCssComments(css).matchAll(/var\(\s*(--[a-zA-Z0-9-]+)/g)) {
    tokenReferences += 1;
    referencedTokens.add(match[1]);
    if (
      !tokenValues.has(match[1]) &&
      !localDefinitions.has(match[1]) &&
      !reported.has(match[1])
    ) {
      reported.add(match[1]);
      fail(
        "3. Token coverage",
        `${rel(path)}: var(${match[1]}) is defined neither in tokens.css nor in this file`,
      );
    }
  }
}
summary.push(["tokens defined", tokenValues.size]);
summary.push(["token references", `${tokenReferences} (${referencedTokens.size} unique)`]);

/* ------------------------------------------------------------------ */
/* 4. Contrast (WCAG relative luminance)                               */
/* ------------------------------------------------------------------ */

function resolveToken(name, seen = new Set()) {
  const value = tokenValues.get(name);
  if (value === undefined) return undefined;
  const reference = value.match(/^var\(\s*(--[a-zA-Z0-9-]+)\s*(?:,\s*([^)]+))?\)$/);
  if (!reference) return value;
  if (seen.has(name)) return undefined;
  seen.add(name);
  return resolveToken(reference[1], seen) ?? reference[2]?.trim();
}

function parseHex(color) {
  const match = String(color).trim().match(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
  if (!match) return undefined;
  let hex = match[1];
  if (hex.length === 3) hex = [...hex].map((digit) => digit + digit).join("");
  return [0, 2, 4].map((offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255);
}

function luminance(color) {
  const rgb = parseHex(color);
  if (!rgb) return undefined;
  const linear = rgb.map((channel) =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(foreground, background) {
  const a = luminance(foreground);
  const b = luminance(background);
  if (a === undefined || b === undefined) return undefined;
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

let contrastPairs = 0;
function checkContrast(label, foreground, background, minimum = 4.5) {
  contrastPairs += 1;
  const ratio = contrastRatio(foreground, background);
  if (ratio === undefined) {
    fail("4. Contrast", `${label}: cannot parse ${foreground} on ${background}`);
  } else if (ratio < minimum) {
    fail(
      "4. Contrast",
      `${label}: ${foreground} on ${background} is ${ratio.toFixed(2)}:1 (< ${minimum}:1)`,
    );
  }
}

const token = (name) => resolveToken(name);
const white = "#ffffff";

/* Documented semantic pairs. Text and solid fills use the darker step
 * (success-hover / error-hover / info-hover); success-default is a
 * border/icon color, so it is held to the 3:1 UI-component floor. */
checkContrast("text-primary on white", token("--cl-text-primary"), white);
checkContrast("text-secondary on white", token("--cl-text-secondary"), white);
for (const step of ["--cl-primary", "--cl-primary-hover", "--cl-primary-active"]) {
  checkContrast(`on-primary on ${step}`, token("--cl-on-primary"), token(step));
}
checkContrast("success-hover text on white", token("--cl-success-hover"), white);
checkContrast("white on success-hover", white, token("--cl-success-hover"));
checkContrast("success-default UI on white", token("--cl-success-default"), white, 3);
checkContrast("error-default text on white", token("--cl-error-default"), white);
checkContrast("white on error-hover", white, token("--cl-error-hover"));
checkContrast("warning-default text on white", token("--cl-warning-default"), white);
checkContrast("white on warning-default", white, token("--cl-warning-default"));
checkContrast("info-default text on white", token("--cl-info-default"), white);
checkContrast("white on info-hover", white, token("--cl-info-hover"));
checkContrast("link-default on white", token("--cl-link-default"), white);
checkContrast("link-hover on white", token("--cl-link-hover"), white);
checkContrast("link-visited on white", token("--cl-link-visited"), white);
checkContrast("focus-ring UI on white", token("--cl-focus-ring"), white, 3);

const colorTypes = TYPES.filter((type) => type.category === "color");
for (const type of colorTypes) {
  const label = `Catalog color "${type.name}"`;
  checkContrast(`${label} textPrimary/background`, type.surface.textPrimary, type.surface.background);
  checkContrast(`${label} textPrimary/surface`, type.surface.textPrimary, type.surface.surface);
  checkContrast(`${label} textSecondary/background`, type.surface.textSecondary, type.surface.background);
  checkContrast(`${label} textSecondary/surface`, type.surface.textSecondary, type.surface.surface);
  checkContrast(`${label} onPrimary/primary`, type.primary.onPrimary, type.primary.primary);
  checkContrast(`${label} onPrimary/hover`, type.primary.onPrimary, type.primary.hover);
  checkContrast(`${label} onPrimary/active`, type.primary.onPrimary, type.primary.active);
  checkContrast(`${label} accent/background`, type.surface.accent, type.surface.background);
}
summary.push(["contrast pairs", contrastPairs]);

/* ------------------------------------------------------------------ */
/* 5. Catalog composition                                              */
/* ------------------------------------------------------------------ */

const typesByCategory = CATEGORIES.map((category) =>
  TYPES.filter((type) => type.category === category.id),
);
let combinations = 0;

function checkCombination(selection, index) {
  combinations += 1;
  const label = Object.values(selection).join(" x ");
  let markdown;
  try {
    markdown = composeDesignMd(selection, {
      name: "check",
      description: "automated check",
    });
  } catch (error) {
    fail("5. Catalog", `${label}: composeDesignMd threw ${error.message}`);
    return;
  }
  const lines = markdown.split("\n");
  const delimiters = lines.filter((line) => line === "---").length;
  if (!markdown.startsWith("---\n") || delimiters < 2) {
    fail("5. Catalog", `${label}: YAML frontmatter delimiters missing`);
  }
  for (const required of ["background:", "## 目的と利用者", "対象は操作画面・プロダクトUIである", "成功はタスク完了・一貫性・デバイスをまたいで崩れないことで測る", "## 制作の順序", "代表画面の関門", "## 下限", "横スクロール禁止", "ページ全体が横スクロールする状態はNG", "## 約束事", "## 正規化", "overflow-x: clip", "showPicker()", "## 状態と密度", "状態を網羅する", "密度は画面種別で固定する", "フォントは特に指定がない限り", "Noto Sans JP", "Zen Kaku Gothic New", "Inter", "Archivo", "## 型（補助・任意）", "## 逸脱の記録", "## 渡し方", "tokens.css と common.css と一緒に渡し", "部品は実物の実装・CSS", "状態までそろえる", "トークン上書きとテーマ層", "同じ役割は同じ見た目と振る舞いにそろえる", "承認を得てから全体へ進み"]) {
    if (!markdown.includes(required)) {
      fail("5. Catalog", `${label}: output is missing "${required}"`);
    }
  }
  /* Generated DESIGN.md stays compact (~100 lines) so the maker spends
   * effort on design, not compliance. Detail lives in Storybook. */
  const lineCount = markdown.replace(/\n$/, "").split("\n").length;
  if (lineCount > 120) {
    fail("5. Catalog", `${label}: DESIGN.md is ${lineCount} lines (> 120 cap)`);
  }
  /* Selected types appear as one line each (name + direction sentence);
   * signature lists / skeletons / prohibition lists stay in Types page. */
  for (const category of CATEGORIES) {
    const type = TYPES.find((candidate) => candidate.id === selection[category.id]);
    if (type && !markdown.includes(`「${type.name}」：${type.direction}`)) {
      fail("5. Catalog", `${label}: type "${type.name}" one-liner missing`);
    }
    if (type && type.statePoints && markdown.includes(type.statePoints[0])) {
      fail("5. Catalog", `${label}: state detail leaked into DESIGN.md`);
    }
  }
  void index;
}

function visitCombinations(categoryIndex, selection) {
  if (categoryIndex === CATEGORIES.length) {
    checkCombination(selection, combinations);
    return;
  }
  for (const type of typesByCategory[categoryIndex]) {
    selection[CATEGORIES[categoryIndex].id] = type.id;
    visitCombinations(categoryIndex + 1, selection);
  }
  delete selection[CATEGORIES[categoryIndex].id];
}
visitCombinations(0, {});

/* Tone / screen-kind / state-motion fields live in types.js and the
 * Types page as reference vocabulary. Generated DESIGN.md intentionally
 * does not embed them (checked per combination above). */
let toneFields = 0;
for (const type of TYPES.filter((candidate) => candidate.category === "direction")) {
  if (!Array.isArray(type.statePoints) || type.statePoints.length < 3) {
    fail("5. Catalog", `types.js: direction "${type.name}" needs 3 statePoints`);
  } else {
    toneFields += type.statePoints.length;
  }
  if (!type.density) {
    fail("5. Catalog", `types.js: direction "${type.name}" is missing density`);
  } else {
    toneFields += 1;
  }
}
for (const type of TYPES.filter((candidate) => candidate.category === "layout")) {
  if (!Array.isArray(type.skeleton) || type.skeleton.length < 4) {
    fail("5. Catalog", `types.js: layout "${type.name}" needs a skeleton`);
  } else {
    toneFields += type.skeleton.length;
  }
  if (!type.responsiveRule || !type.responsiveRule.includes("横スクロールを禁止")) {
    fail("5. Catalog", `types.js: layout "${type.name}" responsiveRule must ban page horizontal scroll`);
  } else {
    toneFields += 1;
  }
}
for (const type of TYPES.filter((candidate) => candidate.category === "motion")) {
  if (!Array.isArray(type.stateMotion) || type.stateMotion.length < 3) {
    fail("5. Catalog", `types.js: motion "${type.name}" needs 3 stateMotion items`);
  } else {
    toneFields += type.stateMotion.length;
  }
}
summary.push(["tone/state fields", toneFields]);

/* Purpose-first: generated DESIGN.md must carry purpose, order and
 * deviation sections both with and without purpose inputs. With inputs,
 * the values must appear; without, the maker must be told to decide the
 * purpose first and never start from the type menu. */
const purposeSample = composeDesignMd(
  { direction: "calm-precise", layout: "admin-list" },
  {
    name: "check",
    purpose: "予約の確認と変更を終えられる",
    users: "受付スタッフ",
    tasks: "検索する、絞り込む、保存する",
    states: "空・エラー・完了",
    constraints: "権限は受付のみ",
  },
);
for (const required of [
  "## 目的と利用者",
  "予約の確認と変更を終えられる",
  "受付スタッフ",
  "検索する、絞り込む、保存する",
  "空・エラー・完了",
  "権限は受付のみ",
  "## 制作の順序",
  "## 型（補助・任意）",
  "## 逸脱の記録",
]) {
  if (!purposeSample.includes(required)) {
    fail("5. Catalog", `composeDesignMd with purpose: output is missing "${required}"`);
  }
}
if (
  purposeSample.indexOf("## 目的と利用者") >
  purposeSample.indexOf("## 型（補助・任意）")
) {
  fail("5. Catalog", "composeDesignMd: purpose section must precede auxiliary types");
}
const noPurposeSample = composeDesignMd({}, { name: "check" });
for (const required of [
  "## 目的と利用者",
  "型のメニューから選ぶことから始めない",
  "## 制作の順序",
  "## 逸脱の記録",
]) {
  if (!noPurposeSample.includes(required)) {
    fail("5. Catalog", `composeDesignMd without purpose: output is missing "${required}"`);
  }
}
const countLines = (text) => text.replace(/\n$/, "").split("\n").length;
const allTypesSelection = Object.fromEntries(
  CATEGORIES.map((category) => [
    category.id,
    TYPES.find((type) => type.category === category.id).id,
  ]),
);
const purposeOptions = {
  name: "check",
  purpose: "p",
  users: "u",
  tasks: "t",
  states: "s",
  constraints: "c",
};
const lineCounts = {
  allPurpose: countLines(composeDesignMd(allTypesSelection, purposeOptions)),
  nonePurpose: countLines(composeDesignMd({}, purposeOptions)),
  allNoPurpose: countLines(composeDesignMd(allTypesSelection, { name: "check" })),
};
if (lineCounts.allPurpose > 120) {
  fail("5. Catalog", `DESIGN.md all types + purpose is ${lineCounts.allPurpose} lines (> 120)`);
}
if (lineCounts.allNoPurpose > 120) {
  fail("5. Catalog", `DESIGN.md all types, no purpose is ${lineCounts.allNoPurpose} lines (> 120)`);
}
summary.push(["purpose-first sections", 2]);

/* Product-only direction: the old two-mode vocabulary must not return,
 * and the generated DESIGN.md must state the operation-screen purpose,
 * representative-screen gate, state coverage and horizontal-scroll ban. */
const bannedWords = [
  "プロダクト" + "モード",
  "見せ場" + "モード",
  "Show" + "case",
  "Product" + " mode",
];
let bannedGuards = 0;
const scanFiles = [
  ...walk(srcDir, (path) => /\.(mdx|js|jsx|css)$/.test(path)),
  join(rootDir, "scripts", "check.mjs"),
];
for (const path of scanFiles) {
  const text = read(path);
  for (const word of bannedWords) {
    bannedGuards += 1;
    if (text.includes(word)) {
      fail("5. Catalog", `${rel(path)}: banned word "${word}" must be removed`);
    }
  }
}
const productSample = composeDesignMd(allTypesSelection, purposeOptions);
for (const required of [
  "対象は操作画面・プロダクトUIである",
  "成功はタスク完了・一貫性・デバイスをまたいで崩れないことで測る",
  "代表画面の関門",
  "状態を網羅する",
  "密度は画面種別で固定する",
  "ページ全体が横スクロールする状態はNG",
  "overflow-x: clip",
]) {
  bannedGuards += 1;
  if (!productSample.includes(required)) {
    fail("5. Catalog", `composeDesignMd product direction: missing "${required}"`);
  }
}
summary.push(["banned-word / product guards", bannedGuards]);
summary.push(["DESIGN.md lines (all types + purpose)", lineCounts.allPurpose]);
/* Font rules: Japanese fixed to Noto Sans JP / Zen Kaku Gothic New,
 * latin fixed to Inter (body/UI) and Archivo (display/headings),
 * unless explicitly specified (mincho only on explicit concept). */
const tokensCssForFont = read(tokensPath);
if (!tokensCssForFont.includes('--ty-family-sans: "Inter", "Noto Sans JP", "Zen Kaku Gothic New"')) {
  fail("5. Catalog", "tokens.css: --ty-family-sans must start with Inter, Noto Sans JP, Zen Kaku Gothic New");
}
if (!tokensCssForFont.includes('--ty-family-display: "Archivo", "Inter", "Noto Sans JP", "Zen Kaku Gothic New"')) {
  fail("5. Catalog", "tokens.css: --ty-family-display must start with Archivo, Inter, Noto Sans JP, Zen Kaku Gothic New");
}
if (!tokensCssForFont.includes("--ty-font-display: var(--ty-family-display)")) {
  fail("5. Catalog", "tokens.css: --ty-font-display alias missing");
}
summary.push(["font rules", "Inter/Archivo + Noto Sans JP / Zen Kaku Gothic New"]);
summary.push([
  "DESIGN.md lines (all+purpose / none+purpose / all, no purpose)",
  `${lineCounts.allPurpose} / ${lineCounts.nonePurpose} / ${lineCounts.allNoPurpose}`,
]);

let suggestedReferences = 0;
for (const type of TYPES) {
  for (const component of type.suggestedComponents ?? []) {
    suggestedReferences += 1;
    if (!componentNames.includes(component)) {
      fail(
        "5. Catalog",
        `types.js: "${type.name}" suggests unknown component "${component}"`,
      );
    }
  }
}
summary.push(["catalog types", TYPES.length]);
summary.push(["catalog combinations", combinations]);
summary.push(["suggested component refs", suggestedReferences]);

/* ------------------------------------------------------------------ */
/* 6. Motion safety                                                    */
/* ------------------------------------------------------------------ */

/* Files that animate only through a parent component's CSS would be
 * listed here with a reason. Currently there are none: every file with
 * a transition/animation carries its own reduced-motion block. */
const motionExceptions = new Map();

let motionFiles = 0;
for (const [path, css] of cssByFile) {
  const animates = /(?:^|[;{])\s*(?:transition|animation)\s*:/m.test(stripCssComments(css));
  if (!animates) continue;
  motionFiles += 1;
  if (!css.includes("prefers-reduced-motion") && !motionExceptions.has(rel(path))) {
    fail(
      "6. Motion safety",
      `${rel(path)}: has transition/animation but no prefers-reduced-motion block`,
    );
  }
}
summary.push(["files with motion", motionFiles]);

/* ------------------------------------------------------------------ */
/* 7. Touch targets (static heuristic)                                 */
/* ------------------------------------------------------------------ */

/* Known small elements. Each entry is a deliberate exception: the
 * interactive row around it is 44px, or the element is a compact chip /
 * decorative part. Anything new below 44px must be fixed or justified
 * here. */
const touchAllowlist = [
  ["Tag/Tag.module.css", ".c-tag", "compact classification chip (36px); known exception"],
  ["Tag/Tag.module.css", ".c-tag--sm", "compact classification chip (28px); known exception"],
  ["Tag/Tag.module.css", ".c-tag--md", "compact classification chip (36px); known exception"],
  ["Tag/Tag.module.css", ".c-tag__remove", "remove button nested in the chip (24px); known exception"],
  ["InputCheckbox/InputCheckbox.module.css", ".c-input-checkbox__input", "visual box inside a 44px label row"],
  ["InputRadio/InputRadio.module.css", ".c-input-radio__control-wrap", "visual control inside a 44px label row"],
  ["InputRadio/InputRadio.module.css", ".c-input-radio__control", "visual control inside a 44px label row"],
  ["InputRadio/InputRadio.module.css", ".c-input-radio__control:checked::after", "inner dot of the visual control"],
  ["InputSwitch/InputSwitch.module.css", ".c-input-switch__control", "visual track (32px) inside a 44px label row"],
  ["InputSwitch/InputSwitch.module.css", ".c-input-switch__control::after", "thumb of the visual track"],
  ["InputFile/InputFile.module.css", ".c-input-file__input", "visually hidden native input; the label button is 44px"],
  ["Composer.module.css", ".c-catalog__option-head", "inner row of a 44px option label"],
  ["InputRange/InputRange.module.css", ".c-input-range__control::-webkit-slider-runnable-track", "visual track inside a 44px range control"],
  ["InputRange/InputRange.module.css", ".c-input-range__control::-webkit-slider-thumb", "visual thumb inside a 44px range control"],
  ["InputRange/InputRange.module.css", ".c-input-range__control::-moz-range-track", "visual track inside a 44px range control"],
  ["InputRange/InputRange.module.css", ".c-input-range__control::-moz-range-progress", "visual progress inside a 44px range control"],
  ["InputRange/InputRange.module.css", ".c-input-range__control::-moz-range-thumb", "visual thumb inside a 44px range control"],
  ["Header/Header.module.css", ".c-header__segment .c-header__segment-button", "compact segment toggle beside the logo (32px); known exception"],
  ["Header/Header.module.css", ".c-header.c-header--mobile .c-header__segment .c-header__segment-button", "compact segment toggle beside the logo (30px); known exception"],
  ["Header/Header.module.css", ".c-header__utility .c-header__utility-link, .c-header__utility .c-header__utility-search", "small utility text links in the PC header row (32px); known exception"],
];

const buttonLikePattern =
  /(?:^|[-_])(button|link|trigger|close|remove|tab|option|control|input|switch|checkbox|radio|select|tag|chip|action)(?:$|[-_])/;

let touchCandidates = 0;
let touchAllowlisted = 0;
const usedAllowlistEntries = new Set();
for (const [path, rules] of rulesByFile) {
  for (const rule of rules) {
    const selector = rule.selector.replace(/\s+/g, " ").trim();
    const classes = (selector.match(/\.(-?[_a-zA-Z][_a-zA-Z0-9-]*)/g) ?? []).map((t) =>
      t.slice(1),
    );
    /* Judge by the element part (after __), so decorative children of
     * input-like blocks (icons, dots, swatches) are not candidates. */
    const elementParts = classes.map((className) => {
      const element = className.includes("__")
        ? className.split("__").at(-1)
        : className.replace(/^c-/, "");
      return element.replace(/--.*$/, "");
    });
    const buttonLike =
      elementParts.some(
        (part) =>
          buttonLikePattern.test(part) &&
          !/(?:^|[-_])(icon|dot|mark|swatch|spinner|sr-only)(?:$|[-_])/.test(part),
      ) ||
      /(?:^|[\s>+~,])(?:button|a|input|select|textarea)(?:[\s.:#[]|$)/.test(selector);
    if (!buttonLike) continue;
    for (const match of rule.body.matchAll(
      /(?<![-\w])(min-height|height)\s*:\s*([0-9]+(?:\.[0-9]+)?)px/g,
    )) {
      const value = Number(match[2]);
      if (value >= 44) continue;
      touchCandidates += 1;
      const allowedIndex = touchAllowlist.findIndex(
        ([fileSuffix, allowedSelector]) =>
          rel(path).endsWith(fileSuffix) && selector === allowedSelector,
      );
      if (allowedIndex !== -1) {
        touchAllowlisted += 1;
        usedAllowlistEntries.add(allowedIndex);
      } else {
        fail(
          "7. Touch targets",
          `${rel(path)}: ${selector} has ${match[1]} ${value}px (< 44px)`,
        );
      }
    }
  }
}
touchAllowlist.forEach(([fileSuffix, selector], index) => {
  if (!usedAllowlistEntries.has(index)) {
    fail("7. Touch targets", `allowlist entry is unused: ${fileSuffix} ${selector}`);
  }
});
summary.push(["touch candidates <44px", `${touchCandidates} (${touchAllowlisted} allowlisted)`]);

/* ------------------------------------------------------------------ */
/* 8. Local conventions: no var keyword, quoted data URIs              */
/* ------------------------------------------------------------------ */

const scriptFiles = walk(srcDir, (path) => /\.(js|jsx)$/.test(path));
for (const path of scriptFiles) {
  const lines = read(path).split("\n");
  lines.forEach((line, index) => {
    /* Declaration position only, so var(--token) and prose stay legal. */
    if (/(?:^|[;{}])\s*var\s+[A-Za-z_$]/.test(line)) {
      fail("8. Conventions", `${rel(path)}:${index + 1}: var declaration (use const/let)`);
    }
  });
}
summary.push(["JS/JSX files scanned", scriptFiles.length]);

const urlFiles = walk(srcDir, (path) => /\.(css|js|jsx)$/.test(path));
let dataUris = 0;
for (const path of urlFiles) {
  const text = read(path);
  for (const match of text.matchAll(/url\(\s*(["']?)data:/g)) {
    dataUris += 1;
    if (!match[1]) {
      fail("8. Conventions", `${rel(path)}: unquoted data URI in url()`);
    }
  }
}
summary.push(["data URIs", dataUris]);

/* ------------------------------------------------------------------ */
/* 9. Cross-browser normalization (common.css)                         */
/* ------------------------------------------------------------------ */

const commonPath = join(srcDir, "common.css");
const previewPath = join(rootDir, ".storybook", "preview.js");
let normalizationRules = 0;

if (!existsSync(commonPath)) {
  fail("9. Normalization", "src/v4/common.css: missing");
} else {
  const commonCss = read(commonPath);
  const requiredSnippets = [
    "box-sizing: border-box",
    "-webkit-text-size-adjust: 100%",
    "font: inherit",
    "min-width: 0",
    "appearance: none",
    "::-webkit-datetime-edit",
    "::-webkit-calendar-picker-indicator",
    "text-align: left",
    "::-webkit-color-swatch",
    "::-moz-color-swatch",
    "-webkit-text-fill-color: currentColor",
    "overflow-x: clip",
  ];
  for (const snippet of requiredSnippets) {
    normalizationRules += 1;
    if (!commonCss.includes(snippet)) {
      fail("9. Normalization", `src/v4/common.css: missing "${snippet}"`);
    }
  }
}

const previewJs = read(previewPath);
const tokensImport = previewJs.indexOf('import "../src/v4/tokens.css"');
const commonImport = previewJs.indexOf('import "../src/v4/common.css"');
normalizationRules += 1;
if (commonImport === -1) {
  fail("9. Normalization", ".storybook/preview.js: does not import src/v4/common.css");
} else if (tokensImport === -1 || commonImport < tokensImport) {
  fail(
    "9. Normalization",
    ".storybook/preview.js: common.css must be imported after tokens.css",
  );
}

/* Native controls styled by components must normalize themselves too,
 * so a component used without common.css does not break per-browser. */
const normalizedControls = [
  ["Button/Button.module.css", ".c-button"],
  ["Tabs/Tabs.module.css", ".c-tabs__tab"],
  ["Accordion/Accordion.module.css", ".c-accordion__button"],
  ["Tag/Tag.module.css", ".c-tag__remove"],
  ["Table/Table.module.css", ".c-table__sort-button"],
  ["Header/Header.module.css", ".c-header__menu-button-wrap .c-header__menu-button"],
  ["InputText/InputText.module.css", ".c-input-text__control"],
  ["InputSelect/InputSelect.module.css", ".c-input-select__control"],
  ["InputTextarea/InputTextarea.module.css", ".c-input-textarea__control"],
  ["InputDate/InputDate.module.css", ".c-input-date__control"],
  ["InputDate/InputDate.module.css", ".c-input-date__icon-button"],
  ["InputCheckbox/InputCheckbox.module.css", ".c-input-checkbox__input"],
  ["InputRadio/InputRadio.module.css", ".c-input-radio__control"],
  ["InputSwitch/InputSwitch.module.css", ".c-input-switch__control"],
  ["InputRange/InputRange.module.css", ".c-input-range__control"],
  ["InputColor/InputColor.module.css", ".c-input-color__control"],
];

for (const [fileSuffix, selector] of normalizedControls) {
  normalizationRules += 1;
  const entry = [...rulesByFile].find(([path]) => rel(path).endsWith(fileSuffix));
  const rule = entry?.[1].find(
    (candidate) => candidate.selector.replace(/\s+/g, " ").trim() === selector,
  );
  if (!rule) {
    fail("9. Normalization", `${fileSuffix}: ${selector} rule not found`);
  } else if (!/appearance:\s*none/.test(rule.body)) {
    fail(
      "9. Normalization",
      `${fileSuffix}: ${selector} must set appearance: none (native rendering differs per browser)`,
    );
  }
}

/* Date/time controls need the iOS Safari datetime-edit fix in-module. */
const dateCssPath = join(componentsDir, "InputDate", "InputDate.module.css");
normalizationRules += 1;
if (!read(dateCssPath).includes("::-webkit-datetime-edit")) {
  fail(
    "9. Normalization",
    "InputDate/InputDate.module.css: missing ::-webkit-datetime-edit rule (iOS Safari centering)",
  );
}

/* Input font-size below 16px makes iOS Safari zoom on focus. */
let inputFontSizes = 0;
for (const [path, rules] of rulesByFile) {
  for (const rule of rules) {
    const selector = rule.selector.replace(/\s+/g, " ").trim();
    if (!/__(control|input)\b/.test(selector)) continue;
    for (const match of rule.body.matchAll(/font-size:\s*([0-9]+(?:\.[0-9]+)?)px/g)) {
      inputFontSizes += 1;
      if (Number(match[1]) < 16) {
        fail(
          "9. Normalization",
          `${rel(path)}: ${selector} font-size ${match[1]}px (< 16px, iOS Safari zooms on focus)`,
        );
      }
    }
  }
}
summary.push(["normalization rules", normalizationRules]);
summary.push(["input font sizes checked", inputFontSizes]);

/* ------------------------------------------------------------------ */
/* 10. Toast is the top-edge notification banner                       */
/* ------------------------------------------------------------------ */

/* The Toast is a top-edge notification banner: fixed to the top,
 * centred with left: 50% and translate, width 100% up to 1000px,
 * frosted glass (blur 12px, saturate 160%) over a dark 20%
 * translucent fill with inverse text, rounded bottom corners only
 * (12px), soft shadow, a 28px round status icon, a 2px variant
 * border with no top border, title 16px and body 12px, and the
 * notification-in keyframes stretched by duration. No demo box, no
 * corner placement, no close button. Comments are stripped before
 * checking so a commented-out alternative cannot satisfy a guard. */
const toastCssPath = join(componentsDir, "Toast", "Toast.module.css");
const toastCss = read(toastCssPath).replace(/\/\*[\s\S]*?\*\//g, "");
let toastGuards = 0;
for (const banned of [
  "640px",
  "220px",
  "bottom-right",
  "420px",
  "left: 0",
  "right: 0",
  "background: color-mix(in srgb, var(--cl-white-50, #ffffff) 60%, transparent)",
  "background: color-mix(in srgb, var(--cl-gray-900, #111111) 60%, transparent)",
]) {
  toastGuards += 1;
  if (toastCss.includes(banned)) {
    fail(
      "10. Toast banner",
      `Toast/Toast.module.css: contains ${banned} (banner form only, no demo box or corner panel)`,
    );
  }
}
const toastRequired = [
  "position: fixed",
  "top: 0",
  "left: 50%",
  "translate: -50% 0",
  "width: 100%",
  "max-width: 1000px",
  "z-index: var(--z-toast, 500)",
  "backdrop-filter: blur(12px) saturate(160%)",
  "-webkit-backdrop-filter: blur(12px) saturate(160%)",
  "background: color-mix(in srgb, var(--cl-gray-900, #111111) 20%, transparent)",
  "color: var(--cl-text-inverse, #ffffff)",
  ".c-toast__panel strong",
  "font-size: var(--ty-size-16)",
  ".c-toast__panel p",
  "font-size: var(--ty-size-12)",
  "border-radius: 0 0 12px 12px",
  "box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15)",
  "border-top: none",
  "pointer-events: none",
  "padding: calc(env(safe-area-inset-top, 0px) + 14px) calc(env(safe-area-inset-right, 0px) + 18px) 14px calc(env(safe-area-inset-left, 0px) + 18px)",
  "font-size: 14px",
  "line-height: 1.6",
  "width: 28px",
  "height: 28px",
  "border-radius: 50%",
  "color: #ffffff",
  "font-weight: 700",
  "#2e9e5b",
  "#d64545",
  "animation-name: c-toast-notification-in",
  "--toast-duration: 3000ms",
  "animation-duration: var(--toast-duration)",
  "animation-timing-function: ease-in-out",
  "animation-fill-mode: forwards",
  "0% { opacity: 0; transform: translateY(-12px); }",
  "10% { opacity: 1; transform: translateY(0); }",
  "80% { opacity: 1; transform: translateY(0); }",
  "100% { opacity: 0; transform: translateY(-12px); }",
];
for (const required of toastRequired) {
  toastGuards += 1;
  if (!toastCss.includes(required)) {
    fail("10. Toast banner", `Toast/Toast.module.css: missing "${required}"`);
  }
}
/* No Storybook containment: stories must not wrap the toast in a
 * transformed frame (which would make position: fixed relative to
 * the preview frame instead of the device viewport), and the CSS
 * must stay portable with no Storybook-specific selectors. */
const toastStories = read(join(componentsDir, "Toast", "Toast.stories.jsx"));
for (const banned of ["translateZ", "demoStyle", "DemoToast", "transform: \""]) {
  toastGuards += 1;
  if (toastStories.includes(banned)) {
    fail(
      "10. Toast banner",
      `Toast/Toast.stories.jsx: contains ${banned} (no preview-frame containment; fixed is against the device viewport)`,
    );
  }
}
for (const banned of ["storybook", "sb-", "#storybook"]) {
  toastGuards += 1;
  if (toastCss.toLowerCase().includes(banned)) {
    fail(
      "10. Toast banner",
      `Toast/Toast.module.css: contains ${banned} (portable CSS only, no Storybook-specific selectors)`,
    );
  }
}
/* The banner must portal to the topmost same-origin document so it
 * sits at the device screen top even inside a Docs iframe, clone
 * the existing stylesheet nodes into that document once (styles
 * themselves live only in CSS), and fall back to this
 * document's body outside an iframe. */
const toastJsx = read(join(componentsDir, "Toast", "Toast.jsx"));
for (const required of [
  "createPortal",
  "window.top",
  "data-toast-banner-style",
  "data-toast-banner-host",
  "setPortalTarget(document.body)",
  'host.className = "c-toast-host"',
  "cloneNode(true)",
]) {
  toastGuards += 1;
  if (!toastJsx.includes(required)) {
    fail(
      "10. Toast banner",
      `Toast/Toast.jsx: missing "${required}" (portal to top document, device screen top)`,
    );
  }
}
summary.push(["toast banner guards", toastGuards]);

/* ------------------------------------------------------------------ */
/* 11. Operation-screen direction and horizontal-scroll ban            */
/* ------------------------------------------------------------------ */

/* The system targets operation screens only: representative-screen
 * gate, state coverage, density, and the page-level horizontal-scroll
 * ban (NG) must stay present across introduction and guidelines. */
const qualityGuards = [
  ["documents/Introduction.mdx", ["AIに操作画面・プロダクトUIを作らせるためのデザインシステム", "代表画面と主要フローの試作の承認", "状態は網羅します", "密度は画面種別で固定します", "ページ全体が横スクロールする状態はNG"]],
  ["guidelines/design/Layout.mdx", ["代表画面と主要フローの試作", "状態は網羅します", "ページ全体が横スクロールする状態はNG", "min-width: 0"]],
  ["guidelines/coding/Responsive.mdx", ["横スクロールの回避（NG事項）", "overflow-x: clip", "stickyを壊さない", "内部だけを横スクロール"]],
  ["guidelines/design/Motion.mdx", ["状態変化の動き", "装飾のための常時アニメーション", "60fps"]],
  ["guidelines/coding/MotionForms.mdx", ["状態変化の動き", "Guidelines/Design/モーション"]],
  ["guidelines/design/ImagesAndIcons.mdx", ["画像の役割", "情報を持つ場所だけ", "切り取り", "色味", "画像の最適化と比率"]],
  ["catalog/Composer.jsx", ["画面の目的（一文）", "利用者", "主要タスク", "状態と例外", "制約", "密度と文章の声", "ページ全体が横スクロールする状態はNG"]],
  ["guidelines/design/Principles.mdx", ["対象と成功の物差し", "タスク完了・一貫性", "横スクロールする状態はNG"]],
  ["guidelines/design/ComponentGuidelines.mdx", ["部品・トークン・パターン・状態を全面的に使い", "横スクロールする状態はNG"]],
  ["common.css", ["overflow-x: clip", "ページ全体の横スクロールは禁止（NG）"]],
  ["components/Table/Table.module.css", ["overflow-x: auto", "min-width: 0", "width: 100%"]],
  ["components/Header/Header.module.css", ["white-space: nowrap", "flex-wrap: nowrap", "min-width: 0", "max-width: 1120px"]],
  ["components/Footer/Footer.module.css", ["white-space: nowrap", "min-width: 0"]],
  ["components/Navigation/Navigation.module.css", ["white-space: nowrap", "overflow-x: auto", "flex-wrap: nowrap"]],
  ["components/Breadcrumb/Breadcrumb.module.css", ["white-space: nowrap", "overflow-x: auto", "flex-wrap: nowrap"]],
  ["components/Tabs/Tabs.module.css", ["white-space: nowrap", "overflow-x: auto"]],
];
let qualityGuardCount = 0;
for (const [relPath, keywords] of qualityGuards) {
  const text = read(join(srcDir, relPath));
  for (const keyword of keywords) {
    qualityGuardCount += 1;
    if (!text.includes(keyword)) {
      fail("11. Operation-screen direction", `${relPath}: missing "${keyword}"`);
    }
  }
}
summary.push(["operation-screen guards", qualityGuardCount]);


/* ------------------------------------------------------------------ */
/* 12. Components follow parent width (no display fixed widths)       */
/* ------------------------------------------------------------------ */

/* Component roots must follow their parent: viewport-relative widths
 * ignore container padding and clip on mobile, and fixed display
 * widths belong in stories wrappers. Only overlay panels
 * (Modal/Drawer/Toast) may cap against the viewport. */
let widthGuards = 0;
for (const name of componentNames) {
  const css = read(join(componentsDir, name, `${name}.module.css`));
  widthGuards += 1;
  if (!["Modal", "Drawer", "Toast"].includes(name) && /\d(?:\.\d+)?vw/.test(css)) {
    fail("12. Parent-following widths", `${name}: vw-based width in component CSS (use width: 100%)`);
  }
  for (const match of css.matchAll(/(?:^|[;{]\s*)width:\s*(\d+)px/g)) {
    widthGuards += 1;
    if (Number(match[1]) > 360) {
      fail("12. Parent-following widths", `${name}: fixed width ${match[1]}px > 360px`);
    }
  }
}
summary.push(["parent-following width guards", widthGuards]);


/* ------------------------------------------------------------------ */
/* 12. Class-only jsx: no style descriptions, no old CSS references   */
/* ------------------------------------------------------------------ */
let classOnlyGuards = 0;
for (const jsxPath of walk(componentsDir, (path) => path.endsWith(".jsx"))) {
  const jsx = read(jsxPath);
  const name = jsxPath.split("/").at(-2);
  for (const banned of ["style=", ".style.", "cssText", ".animate(", "backdropFilter", "buildFallbackCss"]) {
    classOnlyGuards += 1;
    if (jsx.includes(banned)) {
      fail("12. Class-only jsx", `${rel(jsxPath)}: contains ${banned} (styles belong in CSS; jsx uses class names only)`);
    }
  }
  for (const match of jsx.matchAll(/from\s+"([^"]+\.css[^"]*)"/g)) {
    classOnlyGuards += 1;
    const allowed = [`./${name}.module.css`, `./${name}.module.css?raw`];
    if (!allowed.includes(match[1])) {
      fail("12. Class-only jsx", `${rel(jsxPath)}: imports ${match[1]} (only own module.css / ?raw allowed)`);
    }
  }
}
const managerHead = read(join(rootDir, ".storybook", "manager-head.html"));
for (const required of [".c-toast-host", ".c-modal-host", ".c-drawer-host", "body.is-scroll-locked"]) {
  classOnlyGuards += 1;
  if (!managerHead.includes(required)) {
    fail("12. Class-only jsx", `.storybook/manager-head.html: missing ${required} (portal host styles, CSS-side)`);
  }
}
summary.push(["class-only jsx guards", classOnlyGuards]);

/* ------------------------------------------------------------------ */
/* 13. Component descriptions: definition, scene, design             */
/* ------------------------------------------------------------------ */

/* The opening description of every component is limited to three
 * paragraphs in this order: what the component is, the scene it is
 * used in, and how it is designed.
 * Implementation detail (prop names, aria wiring, naming and token
 * boilerplate) does not belong in the opening description. */
let descriptionGuards = 0;
for (const name of componentNames) {
  const stories = read(join(componentsDir, name, `${name}.stories.jsx`));
  const match = stories.match(
    /const componentDescription = \[([\s\S]*?)\]\.join\("\\n"\);/,
  );
  descriptionGuards += 1;
  if (!match) {
    fail("13. Component descriptions", `${name}: componentDescription not found`);
    continue;
  }
  const lines = [...match[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((entry) =>
    JSON.parse(`"${entry[1]}"`),
  );
  const paragraphs = lines.join("\n").split("\n\n");
  descriptionGuards += 1;
  if (paragraphs.length !== 3 || paragraphs.some((paragraph) => !paragraph)) {
    fail(
      "13. Component descriptions",
      `${name}: description must be 3 paragraphs (definition, scene, design), got ${paragraphs.length}`,
    );
  }
  for (const banned of [
    "FLOCSS",
    "Foundations",
    "aria-",
    "variant",
    "placement",
    "items",
    "fields",
    "disabled",
    "allowMultiple",
    "closeOnBackdrop",
    "totalPages",
    "トークン",
  ]) {
    descriptionGuards += 1;
    if (lines.some((line) => line.includes(banned))) {
      fail(
        "13. Component descriptions",
        `${name}: description contains "${banned}" (opening text is definition, scene, design only)`,
      );
    }
  }
}
summary.push(["component description guards", descriptionGuards]);

/* ------------------------------------------------------------------ */
/* 14. Header: full width, 1120px inner, logo left, drawer on mobile */
/* ------------------------------------------------------------------ */

/* The header itself is width: 100%, its inner is capped at 1120px
 * with margin: 0 auto, the logo image is the portfolio footer logo,
 * PC puts the logo left and the menu right, and below 768px the
 * hamburger at the right end opens a drawer. */
let headerGuards = 0;
const headerCss = read(join(componentsDir, "Header", "Header.module.css"));
const headerJsx = read(join(componentsDir, "Header", "Header.jsx"));
for (const required of [
  "width: 100%",
  "max-width: 1120px",
  "margin: 0 auto",
  "@media (max-width: 767px)",
  ".c-header--mobile",
  ".c-header__menu-button-wrap",
  ".c-header__drawer",
  ".c-header__logo-image",
  ".c-header__segment",
  ".c-header__corner",
  "background: #004098",
  "background: #ffd900",
]) {
  headerGuards += 1;
  if (!headerCss.includes(required)) {
    fail("14. Header layout", `Header/Header.module.css: missing "${required}"`);
  }
}
for (const required of [
  "https://zatty-5118.github.io/portfolio/images/footer/footer_sb_logo.svg",
  'ariaLabel="メニューを開く"',
  "aria-expanded={open}",
  "aria-controls={drawerId}",
  'role="dialog"',
  "createPortal",
]) {
  headerGuards += 1;
  if (!headerJsx.includes(required)) {
    fail("14. Header layout", `Header/Header.jsx: missing "${required}"`);
  }
}
summary.push(["header layout guards", headerGuards]);

/* Footer: SNS band, light blue-grey body, contact card, dark blue
 * copyright band, inner capped at 1120px. */
let footerGuards = 0;
const footerCss = read(join(componentsDir, "Footer", "Footer.module.css"));
const footerJsx = read(join(componentsDir, "Footer", "Footer.jsx"));
for (const required of [
  "width: 100%",
  "max-width: 1120px",
  "margin: 0 auto",
  ".c-footer__sns",
  ".c-footer__contact-card",
  ".c-footer__copyright-band",
  "background: #e3edf6",
  "background: #004098",
  "@media (max-width: 767px)",
]) {
  footerGuards += 1;
  if (!footerCss.includes(required)) {
    fail("14. Footer layout", `Footer/Footer.module.css: missing "${required}"`);
  }
}
for (const required of [
  "https://zatty-5118.github.io/portfolio/images/footer/footer_sb_logo.svg",
  "公式SNS",
  "お問い合わせ",
  'aria-label="ページトップへ"',
]) {
  footerGuards += 1;
  if (!footerJsx.includes(required)) {
    fail("14. Footer layout", `Footer/Footer.jsx: missing "${required}"`);
  }
}
summary.push(["footer layout guards", footerGuards]);

/* ------------------------------------------------------------------ */
/* Report                                                              */
/* ------------------------------------------------------------------ */

const failureCount = [...failures.values()].reduce((sum, list) => sum + list.length, 0);

if (failureCount > 0) {
  console.error(`check: ${failureCount} failure(s)\n`);
  for (const [group, messages] of failures) {
    console.error(`## ${group} (${messages.length})`);
    for (const message of messages) console.error(`  - ${message}`);
    console.error("");
  }
  process.exit(1);
}

console.log("check: all checks passed");
for (const [label, value] of summary) {
  console.log(`  ${label}: ${value}`);
}
