import { CATEGORIES, findType } from "./types.js";

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function mergeTokens(target, source) {
  const next = { ...target };
  for (const [key, value] of Object.entries(source)) {
    next[key] = isPlainObject(value) && isPlainObject(next[key]) ? mergeTokens(next[key], value) : value;
  }
  return next;
}

function yamlValue(value) {
  if (typeof value === "string") {
    return /^[#A-Za-z0-9][A-Za-z0-9 .%(),/'-]*$/.test(value) && !value.includes(":") ? value : JSON.stringify(value);
  }
  return String(value);
}

function toYaml(object, indent = 0) {
  const pad = "  ".repeat(indent);
  const lines = [];
  for (const [key, value] of Object.entries(object)) {
    if (isPlainObject(value)) {
      lines.push(`${pad}${key}:`);
      lines.push(toYaml(value, indent + 1));
    } else {
      lines.push(`${pad}${key}: ${yamlValue(value)}`);
    }
  }
  return lines.join("\n");
}

const SECTION_TITLES = {
  guidelines: "Guidelines",
  direction: "Direction",
  layout: "Layout",
  color: "Colors",
  typography: "Typography",
  motion: "Motion",
  components: "Components",
};

// Token merge priority (later wins for the same token path):
// Guidelines floors are resolved separately in resolveTokens and never
// violated. Direction/Layout provide generic values, Color overrides
// Direction colors, Typography owns line-height and font sizes, and
// Components owns component-specific values (e.g. button radius).
const TOKEN_MERGE_ORDER = {
  guidelines: 0,
  direction: 1,
  layout: 2,
  color: 3,
  motion: 4,
  typography: 5,
  components: 6,
};

function px(value) {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function formatNumber(value) {
  return String(Math.round(value * 100) / 100);
}

/**
 * Resolve cross-category contradictions into single canonical values.
 * - Component radius wins over the generic rounded.* value; only the
 *   component value is emitted.
 * - Line height lives only at typography.lineHeight (Typography wins,
 *   but never below the Guidelines floor).
 * - Minimum font size lives only at constraints.minFontSize and is the
 *   stricter (larger) of the Guidelines floor and Typography value.
 * - Component minHeight is raised to the Guidelines touch-target floor.
 */
function resolveTokens(merged) {
  const tokens = JSON.parse(JSON.stringify(merged));
  tokens.constraints = tokens.constraints || {};
  tokens.typography = tokens.typography || {};

  // Component-specific radius wins; drop the generic duplicate.
  if (isPlainObject(tokens.components) && isPlainObject(tokens.rounded)) {
    for (const [name, component] of Object.entries(tokens.components)) {
      if (isPlainObject(component) && component.radius && name in tokens.rounded) {
        delete tokens.rounded[name];
      }
    }
    if (Object.keys(tokens.rounded).length === 0) delete tokens.rounded;
  }

  // Single line height: Typography wins, Guidelines floor is a minimum.
  const lineHeightCandidates = [
    px(tokens.typography.lineHeight),
    px(tokens.spacing?.lineHeight),
  ].filter((value) => value !== null);
  const lineHeightFloor = px(tokens.constraints.bodyLineHeight);
  if (lineHeightCandidates.length || lineHeightFloor !== null) {
    const base = lineHeightCandidates.length ? lineHeightCandidates[0] : lineHeightFloor;
    tokens.typography.lineHeight = formatNumber(Math.max(base, lineHeightFloor ?? 0));
  }
  if (tokens.spacing) delete tokens.spacing.lineHeight;
  delete tokens.constraints.bodyLineHeight;

  // Single minimum font size: stricter (larger) value wins.
  const minFontCandidates = [
    px(tokens.constraints.minFontSize),
    px(tokens.typography.minSize),
  ].filter((value) => value !== null);
  const minFontSize = minFontCandidates.length ? Math.max(...minFontCandidates) : 12;
  tokens.constraints.minFontSize = `${formatNumber(minFontSize)}px`;
  delete tokens.typography.minSize;
  for (const key of ["bodySize", "captionSize"]) {
    const size = px(tokens.typography[key]);
    if (size !== null && size < minFontSize) tokens.typography[key] = `${formatNumber(minFontSize)}px`;
  }

  // Touch-target floor: raise component heights, never lower them.
  const minTouchTarget = px(tokens.constraints.minTouchTarget) ?? 44;
  tokens.constraints.minTouchTarget = `${formatNumber(minTouchTarget)}px`;
  if (isPlainObject(tokens.components)) {
    for (const component of Object.values(tokens.components)) {
      if (!isPlainObject(component)) continue;
      const height = px(component.minHeight);
      if (height !== null && height < minTouchTarget) {
        component.minHeight = `${formatNumber(minTouchTarget)}px`;
      }
    }
  }

  const minContrast = tokens.constraints.minContrast || "4.5:1";
  tokens.constraints.minContrast = minContrast;

  if (Object.keys(tokens.typography).length === 0) delete tokens.typography;
  return { tokens, minFontSize, minTouchTarget, minContrast };
}

/**
 * Compose one DESIGN.md (Google DESIGN.md format: prose + YAML tokens)
 * from selected catalog type ids, one per category.
 * selection: { direction: "minimal", layout: "hero", ... }
 */
export function composeDesignMd(selection, { name = "zatty-catalog-design", description = "" } = {}) {
  const entries = CATEGORIES.map((category) => findType(selection[category.id])).filter(Boolean);
  const mergeOrder = [...entries].sort(
    (a, b) => (TOKEN_MERGE_ORDER[a.category] ?? 0) - (TOKEN_MERGE_ORDER[b.category] ?? 0),
  );
  const merged = mergeOrder.reduce((acc, entry) => mergeTokens(acc, entry.tokens || {}), {});
  const { tokens, minFontSize, minTouchTarget, minContrast } = resolveTokens(merged);
  const donts = [...new Set(entries.flatMap((entry) => entry.donts || []))];
  const summary = entries.map((entry) => entry.name).join(" / ");

  const lines = [
    "---",
    `name: ${name}`,
    `description: ${description || summary}`,
    "---",
    "",
    "# Overview",
    "",
    `このデザインは zatty Design System カタログから合成されました。構成: ${summary}。`,
    "視覚的な方向性を最初に決めて最後まで貫き、題材の素材・環境・読者から色とレイアウトを引いてください。",
    "ベージュ＋テラコッタ、暗色＋ネオン紫のような定型に寄せないでください。",
    "文字・比率・色・画像・動きで体験を作り、完成前に実描画で確認してください。",
    "",
    "トークンの優先順位: Guidelinesの制約は下限として常に守り、最小サイズ・コントラスト・タッチ領域は厳しい方の値を採用します。" +
      "部品固有の値（ボタンの角丸など）はComponentsがDirection/Layoutの汎用値より優先されます。" +
      "行間と文字サイズはTypographyが優先されますが、Guidelinesの下限を下回りません。" +
      "同じ意味の値は1か所だけに書き出されているので、その値をそのまま使ってください。",
    "",
  ];

  for (const entry of entries) {
    lines.push(`## ${SECTION_TITLES[entry.category]} — ${entry.name}`, "", entry.prose, "");
    if (entry.useFor?.length) lines.push(`向いている用途: ${entry.useFor.join("、")}。`, "");
    if (entry.avoidFor?.length) lines.push(`向いていない用途: ${entry.avoidFor.join("、")}。`, "");
  }

  lines.push("## Design Tokens", "", "```yaml", toYaml(tokens), "```", "");
  lines.push("## Do / Don't", "");
  lines.push("- Do: トークンの値をそのまま使い、方向性を画面全体で貫く");
  lines.push(
    `- Do: コントラスト${minContrast}以上、タッチ領域${formatNumber(minTouchTarget)}px以上、` +
      `文字最小${formatNumber(minFontSize)}pxを守る`,
  );
  lines.push("- Do: prefers-reduced-motionでは動きを止める");
  for (const dont of donts) lines.push(`- Don't: ${dont}`);
  lines.push("");
  return lines.join("\n");
}
