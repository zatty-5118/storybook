/*
 * zatty Design System v5 — automated checks (no extra packages).
 *
 * Run: npm run check
 *
 * This is a static guardrail, not a browser test. It checks the rules that
 * can be decided from source alone: component structure, FLOCSS naming,
 * token coverage, WCAG contrast of documented color pairs, document
 * titles and the operation-screen direction, relative import resolution,
 * reduced-motion coverage, a touch-target heuristic, the local JS/CSS
 * conventions (no `var`, quoted data URIs), the v5 style layer
 * (vendor reset / storybook-only / tokens), the Toast banner form,
 * parent-following widths, class-only jsx, and the three-paragraph
 * component descriptions.
 *
 * v5 layout: src/{catalog,components,documents,foundations,guidelines,
 * styles}. The catalog is still a placeholder (src/catalog/null.mdx), so
 * there is no catalog composition check yet; when catalog code returns,
 * add its checks here instead of reviving the v4 ones wholesale.
 * Visual regression and axe-in-browser checks need new packages
 * (Playwright / @storybook/test-runner) and are intentionally not here.
 */

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(rootDir, "src");
const componentsDir = join(srcDir, "components");
const stylesDir = join(srcDir, "styles");
const tokensPath = join(stylesDir, "tokens.css");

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
  if (!existsSync(dir)) return [];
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

const componentNames = existsSync(componentsDir)
  ? readdirSync(componentsDir)
      .filter((entry) => statSync(join(componentsDir, entry)).isDirectory())
      .sort()
  : [];

if (componentNames.length === 0) {
  fail("1. Component structure", "src/components: no components found");
}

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
    const inputComponents = ["Text", "Textarea", "Select", "Checkbox", "Radio", "Switch", "Date", "File", "Range", "Color"];
    const expectedTitle = inputComponents.includes(name)
      ? `Components/Input/${name}`
      : name === "HamburgerMenu"
        ? "Components/Hamburger Menu"
        : name === "EmptyState"
          ? "Components/Empty State"
        : `Components/${name}`;
    if (!stories.includes(`title: "${expectedTitle}"`)) {
      fail(
        "1. Component structure",
        `${rel(storiesPath)}: title is not "${expectedTitle}"`,
      );
    }
    if (!/tags:\s*\[[^\]]*"autodocs"/.test(stories)) {
      fail("1. Component structure", `${rel(storiesPath)}: tags does not include "autodocs"`);
    }
    if (!/export const Default\b/.test(stories)) {
      fail("1. Component structure", `${rel(storiesPath)}: no Default story`);
    }
  }
}
summary.push(["components", componentNames.join(", ") || "none"]);

/* ------------------------------------------------------------------ */
/* Shared CSS inventory                                                */
/* ------------------------------------------------------------------ */

const patternsDir = join(srcDir, "patterns");
const cssFiles = [
  ...walk(componentsDir, (path) => path.endsWith(".module.css")),
  ...walk(patternsDir, (path) => path.endsWith(".module.css")),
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

if (!existsSync(tokensPath)) {
  fail("3. Token coverage", "src/styles/tokens.css: missing");
}
const tokensCss = existsSync(tokensPath) ? read(tokensPath) : "";
const tokenValues = new Map();
for (const match of stripCssComments(tokensCss).matchAll(/(--[a-zA-Z0-9-]+)\s*:\s*([^;]+);/g)) {
  /* First definition wins: later blocks are dark / reduced-motion overrides. */
  if (!tokenValues.has(match[1])) tokenValues.set(match[1], match[2].trim());
}

/* Component CSS plus the v5 style layer itself (tokens referencing
 * tokens, storybook-only rules) must resolve every var() they use. */
const tokenScanFiles = [
  ...cssFiles,
  tokensPath,
  join(stylesDir, "storybook-only.css"),
].filter((path) => existsSync(path));

let tokenReferences = 0;
const referencedTokens = new Set();
for (const path of tokenScanFiles) {
  const css = path === tokensPath ? tokensCss : read(path);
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
summary.push(["contrast pairs", contrastPairs]);

/* ------------------------------------------------------------------ */
/* 5. Documents, direction, and relative imports                       */
/* ------------------------------------------------------------------ */

/* Every MDX page carries a unique Meta title. The catalog placeholder
 * is the one explicit exception while the catalog is being remade;
 * remove it from this list when the real catalog page lands. */
const placeholderMdx = new Set(["src/catalog/null.mdx"]);
const mdxFiles = walk(srcDir, (path) => path.endsWith(".mdx"));
const mdxTitles = new Map();
let placeholderCount = 0;
for (const path of mdxFiles) {
  if (placeholderMdx.has(rel(path))) {
    placeholderCount += 1;
    continue;
  }
  const match = read(path).match(/<Meta\s+title="([^"]+)"/);
  if (!match) {
    fail("5. Documents", `${rel(path)}: missing <Meta title="...">`);
  } else if (mdxTitles.has(match[1])) {
    fail(
      "5. Documents",
      `${rel(path)}: Meta title "${match[1]}" also used by ${mdxTitles.get(match[1])}`,
    );
  } else {
    mdxTitles.set(match[1], rel(path));
  }
}
summary.push(["MDX pages", `${mdxFiles.length} (${placeholderCount} placeholder)`]);
summary.push(["MDX titles", mdxTitles.size]);

/* The system targets operation screens only: representative-screen
 * gate, state coverage, density, and the page-level horizontal-scroll
 * ban (NG) must stay present across introduction and guidelines.
 * Guards for components that do not exist in v5 yet (Table, Header,
 * Footer, ...) return together with those components. */
const qualityGuards = [
  ["documents/Introduction.mdx", ["AIに操作画面・プロダクトUIを作らせるためのデザインシステム", "代表画面と主要フローの試作の承認", "状態は網羅します", "密度は画面種別で固定します", "ページ全体が横スクロールする状態はNG"]],
  ["guidelines/design/Layout.mdx", ["代表画面と主要フローの試作", "状態は網羅します", "ページ全体が横スクロールする状態はNG", "min-width: 0"]],
  ["guidelines/coding/Responsive.mdx", ["横スクロールの回避（NG事項）", "overflow-x: clip", "stickyを壊さない", "内部だけを横スクロール"]],
  ["guidelines/coding/Css.mdx", ["overflow-x: clip"]],
  ["guidelines/design/Motion.mdx", ["状態変化の動き", "装飾のための常時アニメーション", "60fps"]],
  ["guidelines/coding/MotionForms.mdx", ["状態変化の動き", "Guidelines/Design/モーション"]],
  ["guidelines/design/ImagesAndIcons.mdx", ["画像の役割", "情報を持つ場所だけ", "切り取り", "色味", "画像の最適化と比率"]],
  ["guidelines/design/Principles.mdx", ["対象と成功の物差し", "タスク完了・一貫性", "横スクロールする状態はNG"]],
  ["guidelines/design/ComponentGuidelines.mdx", ["部品・トークン・パターン・状態を全面的に使い", "横スクロールする状態はNG"]],
];
let qualityGuardCount = 0;
for (const [relPath, keywords] of qualityGuards) {
  const path = join(srcDir, relPath);
  if (!existsSync(path)) {
    fail("5. Documents", `${relPath}: missing`);
    continue;
  }
  const text = read(path);
  for (const keyword of keywords) {
    qualityGuardCount += 1;
    if (!text.includes(keyword)) {
      fail("5. Documents", `${relPath}: missing "${keyword}"`);
    }
  }
}
summary.push(["operation-screen guards", qualityGuardCount]);

/* The old two-mode vocabulary must not return. */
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
      fail("5. Documents", `${rel(path)}: banned word "${word}" must be removed`);
    }
  }
}
summary.push(["banned-word guards", bannedGuards]);

/* Font rules: Japanese fixed to Noto Sans JP / Zen Kaku Gothic New,
 * latin fixed to Inter (body/UI) and Archivo (display/headings),
 * unless explicitly specified (mincho only on explicit concept). */
if (!tokensCss.includes('--ty-family-sans: "Inter", "Noto Sans JP", "Zen Kaku Gothic New"')) {
  fail("5. Documents", "tokens.css: --ty-family-sans must start with Inter, Noto Sans JP, Zen Kaku Gothic New");
}
if (!tokensCss.includes('--ty-family-display: "Archivo", "Inter", "Noto Sans JP", "Zen Kaku Gothic New"')) {
  fail("5. Documents", "tokens.css: --ty-family-display must start with Archivo, Inter, Noto Sans JP, Zen Kaku Gothic New");
}
if (!tokensCss.includes("--ty-font-display: var(--ty-family-display)")) {
  fail("5. Documents", "tokens.css: --ty-font-display alias missing");
}
summary.push(["font rules", "Inter/Archivo + Noto Sans JP / Zen Kaku Gothic New"]);

/* Relative imports must resolve to a real file, so a remade or moved
 * module cannot leave a broken import behind (the v4 check died on
 * exactly this). Package imports are left to lint/build. */
const importScanFiles = [
  ...walk(srcDir, (path) => /\.(js|jsx)$/.test(path)),
  ...walk(join(rootDir, ".storybook"), (path) => /\.(js|jsx)$/.test(path)),
];
let relativeImports = 0;
for (const path of importScanFiles) {
  const text = read(path);
  const specifiers = [
    ...text.matchAll(/(?:from|import)\s+"(\.[^"]+)"/g),
  ].map((match) => match[1]);
  for (const specifier of specifiers) {
    relativeImports += 1;
    const target = resolve(dirname(path), specifier.split("?")[0]);
    const candidates = [
      target,
      `${target}.js`,
      `${target}.jsx`,
      `${target}.css`,
      `${target}.mdx`,
      join(target, "index.js"),
      join(target, "index.jsx"),
    ];
    if (!candidates.some((candidate) => existsSync(candidate))) {
      fail("5. Documents", `${rel(path)}: relative import "${specifier}" does not resolve`);
    }
  }
}
summary.push(["relative imports resolved", relativeImports]);

/* ------------------------------------------------------------------ */
/* 6. Motion safety                                                    */
/* ------------------------------------------------------------------ */

/* Files that animate only through a parent component's CSS would be
 * listed here with a reason. Currently there are none: every file with
 * a transition/animation carries its own reduced-motion block. The
 * vendor reset is excluded; it gates its motion behind
 * prefers-reduced-motion: no-preference itself. */
const motionExceptions = new Map();
const motionScanFiles = [
  ...cssFiles,
  join(stylesDir, "storybook-only.css"),
  tokensPath,
].filter((path) => existsSync(path));

let motionFiles = 0;
for (const path of motionScanFiles) {
  const css = read(path);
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

/* Known small elements, each a deliberate exception with its reason:
 * [file suffix, selector, reason]. Anything new below 44px must be
 * fixed or justified here. Empty in v5 so far; unused entries fail,
 * so stale exceptions cannot pile up. */
const touchAllowlist = [
  [
    "Checkbox/Checkbox.module.css",
    ".c-checkbox__input",
    "the 24px box sits in a 44px label row that is the tap target",
  ],
  [
    "Radio/Radio.module.css",
    ".c-radio__input",
    "the 24px circle sits in a 44px label row that is the tap target",
  ],
  [
    "Switch/Switch.module.css",
    ".c-switch__input",
    "the 32px track sits in a 44px label row that is the tap target",
  ],
  [
    "Switch/Switch.module.css",
    ".c-switch__input::after",
    "the knob is decorative inside the 44px label row tap target",
  ],
  [
    "File/File.module.css",
    ".c-file__input",
    "the native input is visually hidden; the 44px choose button is the tap target",
  ],
  [
    "Range/Range.module.css",
    ".c-range__input::-webkit-slider-thumb",
    "the 24px thumb sits in the 44px tall range input hit area",
  ],
  [
    "Tag/Tag.module.css",
    ".c-tag",
    "the 36px chip is a dense classification label; selectable tags sit in a row with spacing",
  ],
  [
    "Tag/Tag.module.css",
    ".c-tag__remove",
    "the 28px remove button sits inside the 36px chip with the label beside it",
  ],
  [
    "Range/Range.module.css",
    ".c-range__input::-moz-range-thumb",
    "the 20px thumb sits in the 44px tall range input hit area",
  ],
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

const scriptFiles = [
  ...walk(srcDir, (path) => /\.(js|jsx)$/.test(path)),
  ...walk(join(rootDir, ".storybook"), (path) => /\.(js|jsx)$/.test(path)),
];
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
/* 9. Style layer and normalization (v5)                               */
/* ------------------------------------------------------------------ */

/* v5 has no common.css. The style layer is the vendor reset, then
 * storybook-only rules, then tokens, imported in that order by the
 * preview so tokens win over the reset. */
const previewPath = join(rootDir, ".storybook", "preview.js");
const previewJs = existsSync(previewPath) ? read(previewPath) : "";
let styleGuards = 0;
const styleImports = [
  'import "../src/styles/vendor/reset.css"',
  'import "../src/styles/storybook-only.css"',
  'import "../src/styles/tokens.css"',
];
let lastImportIndex = -1;
for (const styleImport of styleImports) {
  styleGuards += 1;
  const index = previewJs.indexOf(styleImport);
  if (index === -1) {
    fail("9. Style layer", `.storybook/preview.js: missing ${styleImport}`);
  } else if (index < lastImportIndex) {
    fail(
      "9. Style layer",
      ".storybook/preview.js: style imports must be reset, storybook-only, tokens in that order",
    );
  } else {
    lastImportIndex = index;
  }
}

const resetPath = join(stylesDir, "vendor", "reset.css");
if (!existsSync(resetPath)) {
  fail("9. Style layer", "src/styles/vendor/reset.css: missing");
} else {
  const resetCss = read(resetPath);
  for (const snippet of [
    "box-sizing: border-box",
    "-webkit-text-size-adjust",
    "font: inherit",
    "appearance: none",
  ]) {
    styleGuards += 1;
    if (!resetCss.includes(snippet)) {
      fail("9. Style layer", `src/styles/vendor/reset.css: missing "${snippet}"`);
    }
  }
}

/* Storybook-only classes keep the sb- prefix so they can never be
 * mistaken for component classes. */
const storybookOnlyPath = join(stylesDir, "storybook-only.css");
if (!existsSync(storybookOnlyPath)) {
  fail("9. Style layer", "src/styles/storybook-only.css: missing");
} else {
  for (const rule of parseCssRules(read(storybookOnlyPath))) {
    const classes = rule.selector.match(/\.(-?[_a-zA-Z][_a-zA-Z0-9-]*)/g) ?? [];
    for (const token of classes) {
      styleGuards += 1;
      if (!token.slice(1).startsWith("sb-")) {
        fail(
          "9. Style layer",
          `src/styles/storybook-only.css: .${token.slice(1)} must use the sb- prefix`,
        );
      }
    }
  }
}

/* Native controls styled by components must normalize themselves too,
 * so a component used without the reset does not break per-browser.
 * Extend this list as input-like components return in v5. */
const normalizedControls = [["Button/Button.module.css", ".c-button"]];

for (const [fileSuffix, selector] of normalizedControls) {
  styleGuards += 1;
  const entry = [...rulesByFile].find(([path]) => rel(path).endsWith(fileSuffix));
  const rule = entry?.[1].find(
    (candidate) => candidate.selector.replace(/\s+/g, " ").trim() === selector,
  );
  if (!rule) {
    fail("9. Style layer", `${fileSuffix}: ${selector} rule not found`);
  } else if (!/appearance:\s*none/.test(rule.body)) {
    fail(
      "9. Style layer",
      `${fileSuffix}: ${selector} must set appearance: none (native rendering differs per browser)`,
    );
  }
}

/* Lucide icons draw via fill="none" / stroke="currentColor"
 * presentation attributes, which a host reset rule such as
 * :where(svg) { stroke: none; fill: currentColor } overrides,
 * making every icon vanish. The Icon component must state fill and
 * stroke in its own CSS so it displays with or without that reset. */
styleGuards += 1;
const iconEntry = [...rulesByFile].find(([path]) =>
  rel(path).endsWith("Icon/Icon.module.css"),
);
const iconRule = iconEntry?.[1].find(
  (candidate) => candidate.selector.replace(/\s+/g, " ").trim() === ".c-icon",
);
if (!iconRule) {
  fail("9. Style layer", "Icon/Icon.module.css: .c-icon rule not found");
} else {
  for (const declaration of ["fill: none", "stroke: currentColor"]) {
    styleGuards += 1;
    if (!iconRule.body.includes(declaration)) {
      fail(
        "9. Style layer",
        `Icon/Icon.module.css: .c-icon must set ${declaration} (host resets override Lucide presentation attributes and icons vanish)`,
      );
    }
  }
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
          "9. Style layer",
          `${rel(path)}: ${selector} font-size ${match[1]}px (< 16px, iOS Safari zooms on focus)`,
        );
      }
    }
  }
}
summary.push(["style layer guards", styleGuards]);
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
let toastGuards = 0;
if (!existsSync(toastCssPath)) {
  fail("10. Toast banner", "src/components/Toast/Toast.module.css: missing");
} else {
  const toastCss = stripCssComments(read(toastCssPath));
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
    "z-index: var(--z-toast)",
    "backdrop-filter: blur(12px) saturate(160%)",
    "-webkit-backdrop-filter: blur(12px) saturate(160%)",
    "background: color-mix(in srgb, var(--cl-gray-900) 20%, transparent)",
    "color: var(--cl-text-inverse)",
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
  const toastStoriesPath = join(componentsDir, "Toast", "Toast.stories.jsx");
  const toastStories = existsSync(toastStoriesPath) ? read(toastStoriesPath) : "";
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
  const toastJsxPath = join(componentsDir, "Toast", "Toast.jsx");
  const toastJsx = existsSync(toastJsxPath) ? read(toastJsxPath) : "";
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
}
summary.push(["toast banner guards", toastGuards]);

/* ------------------------------------------------------------------ */
/* 11. Components follow parent width (no display fixed widths)        */
/* ------------------------------------------------------------------ */

/* Component roots must follow their parent: viewport-relative widths
 * ignore container padding and clip on mobile, and fixed display
 * widths belong in stories wrappers. Only overlay panels
 * (Modal/Drawer/Toast) may cap against the viewport. Comments are
 * stripped so a commented-out width cannot trip or satisfy this. */
let widthGuards = 0;
for (const name of componentNames) {
  const cssPath = join(componentsDir, name, `${name}.module.css`);
  if (!existsSync(cssPath)) continue;
  const css = stripCssComments(read(cssPath));
  widthGuards += 1;
  if (!["Modal", "Drawer", "Toast"].includes(name) && /\d(?:\.\d+)?vw/.test(css)) {
    fail("11. Parent-following widths", `${name}: vw-based width in component CSS (use width: 100%)`);
  }
  for (const match of css.matchAll(/(?:^|[;{]\s*)width:\s*(\d+)px/g)) {
    widthGuards += 1;
    if (Number(match[1]) > 360) {
      fail("11. Parent-following widths", `${name}: fixed width ${match[1]}px > 360px`);
    }
  }
}
summary.push(["parent-following width guards", widthGuards]);

/* ------------------------------------------------------------------ */
/* 12. Class-only jsx: no style descriptions, no old CSS references    */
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
const managerHeadPath = join(rootDir, ".storybook", "manager-head.html");
const managerHead = existsSync(managerHeadPath) ? read(managerHeadPath) : "";
for (const required of [".c-toast-host", ".c-modal-host", ".c-drawer-host", "body.is-scroll-locked"]) {
  classOnlyGuards += 1;
  if (!managerHead.includes(required)) {
    fail("12. Class-only jsx", `.storybook/manager-head.html: missing ${required} (portal host styles, CSS-side)`);
  }
}
summary.push(["class-only jsx guards", classOnlyGuards]);

/* ------------------------------------------------------------------ */
/* 13. Component descriptions: definition, scene, design               */
/* ------------------------------------------------------------------ */

/* The opening description of every component is limited to three
 * paragraphs in this order: what the component is, the scene it is
 * used in, and how it is designed.
 * Implementation detail (prop names, aria wiring, naming and token
 * boilerplate) does not belong in the opening description. */
let descriptionGuards = 0;
for (const name of componentNames) {
  const storiesPath = join(componentsDir, name, `${name}.stories.jsx`);
  if (!existsSync(storiesPath)) continue;
  const stories = read(storiesPath);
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
/* 14. Rebuilt components: remake rules                                */
/* ------------------------------------------------------------------ */

/* Components rebuilt from scratch in v5 follow the remake rules:
 * no Controls / argTypes, every story carries a usage description,
 * module CSS uses variable names only (no fallback values), and
 * Storybook-only demo classes use the sb- prefix and live in
 * storybook-only.css. Extend this list as each component is rebuilt;
 * components not yet rebuilt are not held to these guards yet. */
const rebuiltComponents = ["Button", "Toast", "Link", "Text", "Textarea", "Select", "Checkbox", "Radio", "Switch", "Date", "File", "Range", "Color", "Form", "Card", "Badge", "Tag", "Avatar", "Navigation", "Breadcrumb", "Pagination", "Tabs", "Accordion", "Modal", "Tooltip", "Alert", "Table", "HamburgerMenu", "Header", "Footer", "List", "Loading", "EmptyState"];
let rebuiltGuards = 0;

for (const name of rebuiltComponents) {
  const storiesPath = join(componentsDir, name, `${name}.stories.jsx`);
  const moduleCssPath = join(componentsDir, name, `${name}.module.css`);
  const stories = existsSync(storiesPath) ? read(storiesPath) : "";
  const moduleCss = existsSync(moduleCssPath)
    ? stripCssComments(read(moduleCssPath))
    : "";

  for (const banned of ["Controls", "argTypes"]) {
    rebuiltGuards += 1;
    if (stories.includes(banned)) {
      fail(
        "14. Rebuilt components",
        `${name}: stories contain ${banned} (controls are not used)`,
      );
    }
  }

  const storyNames = [
    ...stories.matchAll(/export const (\w+) = \{/g),
  ].map((match) => match[1]);
  const storyDescriptions = (
    stories.match(/description:\s*\{\s*story:/g) ?? []
  ).length;
  rebuiltGuards += 1;
  if (storyNames.length === 0 || storyDescriptions < storyNames.length) {
    fail(
      "14. Rebuilt components",
      `${name}: ${storyNames.length} stories but ${storyDescriptions} usage descriptions (every story needs one)`,
    );
  }

  for (const match of moduleCss.matchAll(/var\(\s*(--[a-zA-Z0-9-]+)\s*,/g)) {
    rebuiltGuards += 1;
    fail(
      "14. Rebuilt components",
      `${name}: var(${match[1]}, ...) has a fallback value (variable name only)`,
    );
  }
  rebuiltGuards += 1;

  for (const banned of ["-demo", ".sb-"]) {
    rebuiltGuards += 1;
    if (moduleCss.includes(banned)) {
      fail(
        "14. Rebuilt components",
        `${name}: module CSS contains ${banned} (demo classes belong in storybook-only.css as sb-)`,
      );
    }
  }
}

/* Selectors containing sb- live only in storybook-only.css. */
for (const cssPath of walk(srcDir, (path) => path.endsWith(".css"))) {
  if (cssPath === join(stylesDir, "storybook-only.css")) continue;
  rebuiltGuards += 1;
  if (/\.sb-/.test(stripCssComments(read(cssPath)))) {
    fail(
      "14. Rebuilt components",
      `${rel(cssPath)}: contains an sb- selector (all sb- selectors belong in storybook-only.css)`,
    );
  }
}
summary.push(["rebuilt component guards", rebuiltGuards]);

/* ------------------------------------------------------------------ */
/* 15. Theme patterns                                                  */
/* ------------------------------------------------------------------ */

/* Patterns are compositions of existing components, not new
 * components. They follow the same class-only jsx and
 * no-fallback token rules, and every story carries a usage
 * description. Patterns are four site themes — brand,
 * corporate, campaign, admin — each with an overview and
 * its sections or screens, in that order. The themes differ
 * in skeleton, not only in colour: brand drifts without
 * dividers, corporate is a site frame with header and
 * footer, campaign pushes towards applying with a deadline
 * band, coupons and a sticky bar, and admin is dense
 * screens. No CSS story: the
 * user asked for it to be removed, and it must not come back.
 * The former LP pattern was folded into the campaign theme. */
let patternGuards = 0;
const themesDir = join(patternsDir, "themes");
const themeFiles = {
  Brand: ["Overview", "Hero", "World", "Craft", "Voices", "Cta"],
  Corporate: ["Overview", "Header", "Business", "Company", "News", "Footer"],
  Campaign: ["Overview", "Hero", "Benefits", "Steps", "Pricing", "Faq", "Cta"],
  Admin: ["Overview", "Dashboard", "List", "Detail", "Settings"],
};
const themeTitles = {
  Brand: "Patterns/ブランド",
  Corporate: "Patterns/コーポレート",
  Campaign: "Patterns/キャンペーン",
  Admin: "Patterns/管理画面",
};
for (const file of ["shared.jsx", "Themes.module.css"]) {
  patternGuards += 1;
  if (!existsSync(join(themesDir, file))) {
    fail("15. Theme patterns", `${rel(join(themesDir, file))}: missing`);
  }
}
const themeSources = {};
for (const theme of Object.keys(themeFiles)) {
  for (const file of [`${theme}.jsx`, `${theme}.stories.jsx`]) {
    patternGuards += 1;
    if (!existsSync(join(themesDir, file))) {
      fail("15. Theme patterns", `${rel(join(themesDir, file))}: missing`);
    }
  }
  themeSources[theme] = {
    jsx: existsSync(join(themesDir, `${theme}.jsx`))
      ? read(join(themesDir, `${theme}.jsx`))
      : "",
    stories: existsSync(join(themesDir, `${theme}.stories.jsx`))
      ? read(join(themesDir, `${theme}.stories.jsx`))
      : "",
  };
}
/* The former LP pattern and its comparison candidates were
 * folded into the four themes; their files must not come back. */
for (const file of [
  "lp/LpSections.jsx", "lp/LpSections.module.css", "lp/LpSections.stories.jsx",
  "lp/LpBento.jsx", "lp/LpDark.jsx", "lp/LpSplit.jsx", "lp/LpContent.js",
]) {
  patternGuards += 1;
  if (existsSync(join(patternsDir, file))) {
    fail("15. Theme patterns", `${rel(join(patternsDir, file))}: LP file must stay deleted`);
  }
}
const themesCss = existsSync(join(themesDir, "Themes.module.css"))
  ? read(join(themesDir, "Themes.module.css"))
  : "";
for (const [theme, sections] of Object.entries(themeFiles)) {
  const { jsx, stories } = themeSources[theme];
  patternGuards += 1;
  if (!stories.includes(`title: "${themeTitles[theme]}"`)) {
    fail("15. Theme patterns", `${theme}.stories.jsx: title is not "${themeTitles[theme]}"`);
  }
  for (const section of sections) {
    patternGuards += 1;
    if (!new RegExp(`export const ${section}\\b`).test(stories)) {
      fail("15. Theme patterns", `${theme}.stories.jsx: no ${section} story`);
    }
  }
  /* Show code strings contain their own export const lines, so
   * count the stories by name instead of by pattern. */
  const descriptionCount = [...stories.matchAll(/story\(/g)].length + 1;
  patternGuards += 1;
  if (descriptionCount < sections.length) {
    fail(
      "15. Theme patterns",
      `${theme}: ${sections.length} stories but ${descriptionCount} usage descriptions (every story needs one)`,
    );
  }
  patternGuards += 1;
  if (/\bstyle\s*=/.test(jsx) || /\bstyle\s*=/.test(stories)) {
    fail("15. Theme patterns", `${theme} jsx contains style= (class names only)`);
  }
  /* The theme primary is swapped in through tokens, so the
   * existing components follow the theme colour. */
  patternGuards += 1;
  if (!themesCss.includes(`.c-theme--${theme.toLowerCase()}`)) {
    fail("15. Theme patterns", `Themes.module.css: no .c-theme--${theme.toLowerCase()} theme class`);
  }
  /* PC/SP follows the toolbar: the stories carry sb-layout-pc /
   * sb-layout-sp and the frame widths live in storybook-only.css,
   * so choosing PC on a narrow screen still shows the PC layout. */
  for (const snippet of ["sb-layout-pc", "sb-layout-sp", "sb-pattern-frame-pc", "sb-pattern-frame-sp", 'className="sb-pattern-overview"']) {
    patternGuards += 1;
    if (!stories.includes(snippet)) {
      fail("15. Theme patterns", `${theme}.stories.jsx: missing ${snippet}`);
    }
  }
  /* The CSS story and the docs CSS block stay removed. */
  for (const banned of ["export const Css", "cssSource", "<Source", "sb-pattern-css-source"]) {
    patternGuards += 1;
    if (stories.includes(banned)) {
      fail("15. Theme patterns", `${theme}: CSS display must stay removed: found ${banned}`);
    }
  }
}
for (const match of themesCss.matchAll(/var\(\s*(--[a-zA-Z0-9-]+)\s*,/g)) {
  patternGuards += 1;
  fail(
    "15. Theme patterns",
    `Themes: var(${match[1]}, ...) has a fallback value (variable name only)`,
  );
}
/* Show code shows the sections in full, with the existing
 * components visible as components, not folded away. */
const allStories = Object.values(themeSources).map((s) => s.stories).join("\n");
for (const snippet of ["<Button", "<Accordion", "<Avatar", "<Badge", "<Card", "<Icon", "<Table", "<Text", "<Select", "<Switch", "<Header", "<Footer", "<Breadcrumb"]) {
  patternGuards += 1;
  if (!allStories.includes(snippet)) {
    fail("15. Theme patterns", `theme stories: Show code is missing ${snippet}`);
  }
}
/* The overview scroll frame and the Show code height cap are
 * Storybook-only, so they live in storybook-only.css. The cap
 * selector must not depend on the overview preview being in
 * the DOM (:has), which left it unapplied on the public page. */
const storybookOnlyCss = existsSync(storybookOnlyPath)
  ? read(storybookOnlyPath)
  : "";
for (const snippet of [".sb-pattern-overview", "overflow-y: auto", '[class*="sbdocs-content"] pre[class*="prismjs"]', "max-height: 480px", ".sb-pattern-scroll", "overflow-x: auto", ".sb-layout-pc .sb-pattern-frame-pc", "width: 1248px", ".sb-layout-sp .sb-pattern-frame-sp", "width: 375px"]) {
  patternGuards += 1;
  if (!storybookOnlyCss.includes(snippet)) {
    fail("15. Theme patterns", `storybook-only.css: missing ${snippet}`);
  }
}
patternGuards += 1;
if (storybookOnlyCss.includes(":has(.sb-pattern-overview)")) {
  fail("15. Theme patterns", "storybook-only.css: Show code cap must not depend on :has(.sb-pattern-overview)");
}
/* The skeletons must stay distinct: brand has no numbered
 * eyebrow-and-rule heading and no colour band, corporate
 * carries the site frame, and campaign carries the deadline
 * band, coupons and sticky bar. */
const skeletonGuards = [
  ["Brand", ["c-brand-hero__side", "c-brand-craft__row", "c-brand-closing"], ["Eyebrow", "SectionHeading", "c-theme-cta", "c-camp-", "c-corp-"]],
  ["Corporate", ["<Header", "<Breadcrumb", "<Footer", "<CardGrid", "<Table"], ["Eyebrow", "SectionHeading", "c-brand-", "c-camp-"]],
  ["Campaign", ["c-camp-deadline-band", "c-camp-coupon", "c-camp-sticky", "c-camp-price__before"], ["Eyebrow", "SectionHeading", "c-brand-", "c-corp-"]],
];
for (const [theme, required, banned] of skeletonGuards) {
  for (const snippet of required) {
    patternGuards += 1;
    if (!themeSources[theme].jsx.includes(snippet)) {
      fail("15. Theme patterns", `${theme}.jsx: skeleton piece missing: ${snippet}`);
    }
  }
  for (const snippet of banned) {
    patternGuards += 1;
    if (themeSources[theme].jsx.includes(snippet)) {
      fail("15. Theme patterns", `${theme}.jsx: shared skeleton piece must stay out: ${snippet}`);
    }
  }
}
summary.push(["Theme pattern guards", patternGuards]);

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
