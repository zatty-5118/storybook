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

/**
 * Compose one DESIGN.md (Google DESIGN.md format: prose + YAML tokens)
 * from selected catalog type ids, one per category.
 * selection: { direction: "minimal", layout: "hero", ... }
 */
export function composeDesignMd(selection, { name = "zatty-catalog-design", description = "" } = {}) {
  const entries = CATEGORIES.map((category) => findType(selection[category.id])).filter(Boolean);
  const tokens = entries.reduce((acc, entry) => mergeTokens(acc, entry.tokens || {}), {});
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
  ];

  for (const entry of entries) {
    lines.push(`## ${SECTION_TITLES[entry.category]} — ${entry.name}`, "", entry.prose, "");
    if (entry.useFor?.length) lines.push(`向いている用途: ${entry.useFor.join("、")}。`, "");
    if (entry.avoidFor?.length) lines.push(`向いていない用途: ${entry.avoidFor.join("、")}。`, "");
  }

  lines.push("## Design Tokens", "", "```yaml", toYaml(tokens), "```", "");
  lines.push("## Do / Don't", "");
  lines.push("- Do: トークンの値をそのまま使い、方向性を画面全体で貫く");
  lines.push("- Do: コントラスト4.5:1以上、タッチ領域44px以上、文字最小10pxを守る");
  lines.push("- Do: prefers-reduced-motionでは動きを止める");
  for (const dont of donts) lines.push(`- Don't: ${dont}`);
  lines.push("");
  return lines.join("\n");
}
