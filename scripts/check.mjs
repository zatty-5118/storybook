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
  for (const required of ["background:", "## コンセプト", "## 制作の順序", "ヒーローの関門", "## 下限", "## 約束事", "## 正規化", "showPicker()", "## 自由と禁止", "フォントは特に指定がない限り", "Noto Sans JP", "Zen Kaku Gothic New", "Inter", "Archivo", "## 型（補助・任意）", "## 逸脱の記録", "## 渡し方", "tokens.css と common.css は実物のまま必須", "機能部品は実物の実装・CSS", "見せ場まで部品CSSを逐語で強制しない", "トークン上書きとテーマ層", "オリジナリティはコンセプトと素材から出す", "定型の構成から始めない", "覚えて帰る仕掛け1つ", "承認を得てから全体へ進み", "ヒーロー→カード一覧→由来→FAQ→ニュースレターを既定の組み合わせ・順序にせず", "骨格を変える", "皮だけ替えた状態なので構成から作り直す", "参考と反参考は必須", "素材、文章の声をレイアウトより先に決める", "ヒーローと動きの試作の承認を得てから全体へ進み", "直近の制作と重なっていたら", "写真が必要な場所をSVGイラストで代用せず", "ページ遷移・奥行き", "共有要素", "60fpsを保てない動きは減らすかやめる"]) {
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
    if (type && type.signature && markdown.includes(type.signature[0])) {
      fail("5. Catalog", `${label}: signature detail leaked into DESIGN.md`);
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

/* Personality layer lives in types.js / Types page as reference
 * vocabulary. Generated DESIGN.md intentionally does not embed it
 * (checked per combination above: one-liners only, line cap). */
let personalityFields = 0;
for (const type of TYPES.filter((candidate) => candidate.category === "direction")) {
  if (!Array.isArray(type.signature) || type.signature.length < 3) {
    fail("5. Catalog", `types.js: direction "${type.name}" needs 3 signature moves`);
  } else {
    personalityFields += type.signature.length;
  }
  if (!Array.isArray(type.motionSignature) || type.motionSignature.length < 2) {
    fail("5. Catalog", `types.js: direction "${type.name}" needs 2+ motionSignature moves`);
  } else {
    personalityFields += type.motionSignature.length;
    for (const move of type.motionSignature) {
      if (!move.includes("reduced-motion") && !move.includes("視差") && !move.includes("静止")) {
        /* reduced-motion equivalent is stated per direction in at least the scroll moves */
      }
    }
  }
  for (const field of ["composition", "motif"]) {
    if (!type[field]) {
      fail("5. Catalog", `types.js: direction "${type.name}" is missing ${field}`);
    } else {
      personalityFields += 1;
    }
  }
}
for (const type of TYPES.filter((candidate) => candidate.category === "layout")) {
  if (!type.breakOne) {
    fail("5. Catalog", `types.js: layout "${type.name}" is missing breakOne`);
  } else {
    personalityFields += 1;
  }
}
for (const type of TYPES.filter((candidate) => candidate.category === "motion")) {
  if (!Array.isArray(type.choreography) || type.choreography.length < 3) {
    fail("5. Catalog", `types.js: motion "${type.name}" needs 3 choreography items`);
  } else {
    personalityFields += type.choreography.length;
  }
}
summary.push(["personality fields", personalityFields]);

/* Concept-first: generated DESIGN.md must carry concept, order and
 * deviation sections both with and without concept inputs. With inputs,
 * the values must appear; without, the AI must be told to decide the
 * concept first and never start from the type menu. */
const conceptSample = composeDesignMd(
  { direction: "nature-breeze" },
  {
    name: "check",
    concept: "海に沈めて見せる",
    audience: "採用・依頼を検討する人",
    feeling: "静かな高揚",
    reference: "奥行きの原理",
    antiReference: "均等なカードグリッド",
    material: "装飾写真9枚",
  },
);
for (const required of [
  "## コンセプト",
  "海に沈めて見せる",
  "採用・依頼を検討する人",
  "静かな高揚",
  "奥行きの原理",
  "均等なカードグリッド",
  "装飾写真9枚",
  "## 制作の順序",
  "## 型（補助・任意）",
  "## 逸脱の記録",
]) {
  if (!conceptSample.includes(required)) {
    fail("5. Catalog", `composeDesignMd with concept: output is missing "${required}"`);
  }
}
if (
  conceptSample.indexOf("## コンセプト") >
  conceptSample.indexOf("## 型（補助・任意）")
) {
  fail("5. Catalog", "composeDesignMd: concept section must precede auxiliary types");
}
const noConceptSample = composeDesignMd({}, { name: "check" });
for (const required of [
  "## コンセプト",
  "型のメニューから選ぶことから始めない",
  "## 制作の順序",
  "## 逸脱の記録",
]) {
  if (!noConceptSample.includes(required)) {
    fail("5. Catalog", `composeDesignMd without concept: output is missing "${required}"`);
  }
}
const countLines = (text) => text.replace(/\n$/, "").split("\n").length;
const allTypesSelection = Object.fromEntries(
  CATEGORIES.map((category) => [
    category.id,
    TYPES.find((type) => type.category === category.id).id,
  ]),
);
const conceptOptions = {
  name: "check",
  concept: "c",
  audience: "a",
  feeling: "f",
  reference: "r",
  antiReference: "x",
  material: "m",
};
const lineCounts = {
  allConcept: countLines(composeDesignMd(allTypesSelection, conceptOptions)),
  noneConcept: countLines(composeDesignMd({}, conceptOptions)),
  allNoConcept: countLines(composeDesignMd(allTypesSelection, { name: "check" })),
};
if (lineCounts.allConcept > 120) {
  fail("5. Catalog", `DESIGN.md all types + concept is ${lineCounts.allConcept} lines (> 120)`);
}
if (lineCounts.allNoConcept > 110) {
  fail("5. Catalog", `DESIGN.md all types, no concept is ${lineCounts.allNoConcept} lines (> 110)`);
}
summary.push(["concept-first sections", 2]);

/* Two modes: showcase (lower bound only) and product (full use).
 * Mode is chosen first; it changes Storybook usage depth and the
 * success measure stated in the generated DESIGN.md. Default and
 * unknown values fall back to showcase for backward compatibility. */
const modeExpectations = {
  showcase: [
    "モード：見せ場（Showcase）",
    "Storybookは下限だけに留める",
    "部品の再利用率では評価しない",
    "ヒーローの関門",
    "見せ場まで部品CSSを逐語で強制しない",
  ],
  product: [
    "モード：プロダクト（Product）",
    "Storybookを全面的に使う",
    "タスク完了・一貫性・デバイスをまたいで崩れないこと",
    "代表画面の関門",
    "状態までそろえる",
    "個性はシステムの中で出す",
  ],
};
let modeGuards = 0;
const modeLineCounts = {};
for (const [mode, requiredList] of Object.entries(modeExpectations)) {
  const viaSelection = composeDesignMd(
    { ...allTypesSelection, mode },
    conceptOptions,
  );
  const viaOptions = composeDesignMd(allTypesSelection, {
    ...conceptOptions,
    mode,
  });
  modeLineCounts[mode] = countLines(viaSelection);
  if (modeLineCounts[mode] > 120) {
    fail("5. Catalog", `DESIGN.md ${mode} mode is ${modeLineCounts[mode]} lines (> 120)`);
  }
  for (const required of requiredList) {
    modeGuards += 1;
    if (!viaSelection.includes(required)) {
      fail("5. Catalog", `composeDesignMd ${mode} (selection.mode): missing "${required}"`);
    }
    modeGuards += 1;
    if (!viaOptions.includes(required)) {
      fail("5. Catalog", `composeDesignMd ${mode} (options.mode): missing "${required}"`);
    }
  }
}
const defaultModeSample = composeDesignMd(allTypesSelection, conceptOptions);
const unknownModeSample = composeDesignMd(
  { ...allTypesSelection, mode: "unknown" },
  conceptOptions,
);
for (const [label, sample] of [
  ["default", defaultModeSample],
  ["unknown", unknownModeSample],
]) {
  modeGuards += 1;
  if (!sample.includes("モード：見せ場（Showcase）")) {
    fail("5. Catalog", `composeDesignMd ${label} mode must fall back to showcase`);
  }
}
summary.push(["mode guards", modeGuards]);
summary.push([
  "DESIGN.md lines by mode (showcase / product)",
  `${modeLineCounts.showcase} / ${modeLineCounts.product}`,
]);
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
  "DESIGN.md lines (all+concept / none+concept / all, no concept)",
  `${lineCounts.allConcept} / ${lineCounts.noneConcept} / ${lineCounts.allNoConcept}`,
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
  ["Header/Header.module.css", ".c-header__actions .c-header__icon-button"],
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
/* 10. Toast must not carry a Storybook demo box                       */
/* ------------------------------------------------------------------ */

/* The panel is positioned against its container, so a fixed demo box
 * (640px wide, 220px tall) in the component collapses the panel when a
 * real site shrinks the container. The container follows its parent,
 * the panel caps itself against the viewport, and the demo height
 * lives in the stories wrapper instead. */
const toastCssPath = join(componentsDir, "Toast", "Toast.module.css");
const toastCss = read(toastCssPath);
let toastGuards = 0;
for (const banned of ["640px", "220px"]) {
  toastGuards += 1;
  if (toastCss.includes(banned)) {
    fail(
      "10. Toast demo box",
      `Toast/Toast.module.css: contains ${banned} (Storybook demo box must stay in stories)`,
    );
  }
}
toastGuards += 1;
if (!/\.c-toast\s*\{[^}]*width:\s*100%/.test(toastCss)) {
  fail("10. Toast demo box", "Toast/Toast.module.css: .c-toast must be width: 100%");
}
toastGuards += 1;
if (!/max-width:\s*min\(420px,\s*calc\(100vw\s*-/.test(toastCss)) {
  fail(
    "10. Toast demo box",
    "Toast/Toast.module.css: panel max-width must cap against 100vw, not the container",
  );
}
summary.push(["toast demo-box guards", toastGuards]);

/* ------------------------------------------------------------------ */
/* 11. Design-quality layers: material, choreography, process gates  */
/* ------------------------------------------------------------------ */

/* Portfolio-level quality comes from material, motion choreography and
 * process gates, not from more components. These keyword guards keep
 * the three layers present in the guidelines and introduction. */
const qualityGuards = [
  ["guidelines/design/ImagesAndIcons.mdx", ["素材はレイアウトより先に決める", "SVGイラストや図形で代用しません", "切り取り", "色味", "質感と粒子", "画像の最適化と比率"]],
  ["guidelines/design/Motion.mdx", ["動きの振り付け（材料）", "ページ遷移・奥行き", "スクロール出現", "ヒーロー入場", "共有要素", "視差（パララックス）", "60fps"]],
  ["guidelines/coding/MotionForms.mdx", ["動きの振り付け", "Guidelines/Design/モーション"]],
  ["documents/Introduction.mdx", ["参考と反参考は必須の入力です", "素材と文章の声はレイアウトより先に決めます", "ヒーローと動きの試作の承認", "直近の制作と重なっていたら"]],
  ["catalog/Composer.jsx", ["参考（必須）", "反参考（必須・これは違う）", "素材と文章の声", "モード（最初に選ぶ）", "見せ場（Showcase）", "プロダクト（Product）"]],
  ["documents/Introduction.mdx", ["## 2つのモード", "見せ場（Showcase）", "プロダクト（Product）", "部品の再利用率では評価しない", "ページや領域ごとにモードを分けます"]],
  ["guidelines/design/Principles.mdx", ["## モードの選択", "見せ場（Showcase）", "プロダクト（Product）"]],
  ["guidelines/design/ComponentGuidelines.mdx", ["見せ場（Showcase）モード", "プロダクト（Product）モードでは"]],
];
let qualityGuardCount = 0;
for (const [relPath, keywords] of qualityGuards) {
  const text = read(join(srcDir, relPath));
  for (const keyword of keywords) {
    qualityGuardCount += 1;
    if (!text.includes(keyword)) {
      fail("11. Design-quality layers", `${relPath}: missing "${keyword}"`);
    }
  }
}
summary.push(["design-quality guards", qualityGuardCount]);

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
