/*
 * zatty Design System v4 — Catalog の選択から DESIGN.md を組み立てる。
 *
 * selection = { direction, layout, color, typography, motion }（型id）。
 * どのカテゴリも省略できる。省略したカテゴリの節は出さず、
 * YAMLの値は tokens.css の既定値で埋める。
 *
 * 型は「方向性と禁止事項」であって固定テンプレートではない。
 * 出力の末尾「型は出発点」で、その扱いを必ず明記する。
 */

import { CATEGORIES, getType } from "./types.js";

/* tokens.css の既定値（Primary役割トークンの青の例） */
const DEFAULT_PRIMARY = {
  primary: "#227fb4",
  hover: "#1c6692",
  active: "#154e6f",
  onPrimary: "#ffffff",
  soft: "#e4eef4",
  softHover: "#d7e7f0",
  softActive: "#c5e0ef",
};

const DEFAULT_FONTS = {
  heading:
    '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif',
  body:
    '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif',
  mono: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
};

/* tokens.css の Motion 役割トークン（--mo-response 等）と標準イージング */
const DEFAULT_MOTION = {
  response: 150,
  toggle: 250,
  modal: 400,
  transition: 600,
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
};

const TENDENCY_LABELS = {
  color: "色",
  typography: "文字",
  spacing: "余白",
  motion: "動き",
};

const SECTION_TITLES = {
  direction: "方向性",
  layout: "レイアウト",
  color: "色",
  typography: "文字",
  motion: "動き",
};

/* どの組み合わせでも外さない、定型への逃げを止める禁止事項 */
const BASE_DONTS = [
  "題材から引かずに、流行りの定型（ベージュ地にテラコッタ色、グラデーションのヒーロー、アイコン付きカードの羅列）へ逃げない",
  "方向性を決めたら貫く。画面ごとに別の雰囲気を持ち込んで、全体の声を濁らせない",
];

function yamlString(value) {
  const escaped = String(value)
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\r?\n/g, "\\n");
  return `"${escaped}"`;
}

function selectedTypes(selection) {
  const picked = {};
  for (const category of CATEGORIES) {
    const id = selection ? selection[category.id] : undefined;
    const type = id ? getType(id) : undefined;
    if (type && type.category === category.id) {
      picked[category.id] = type;
    }
  }
  return picked;
}

function frontmatter(name, description, primary, fonts, motion) {
  const lines = [
    "---",
    `name: ${yamlString(name)}`,
    `description: ${yamlString(description)}`,
    "colors:",
    `  primary: ${yamlString(primary.primary)}`,
    `  primary-hover: ${yamlString(primary.hover)}`,
    `  primary-active: ${yamlString(primary.active)}`,
    `  on-primary: ${yamlString(primary.onPrimary)}`,
    `  primary-soft: ${yamlString(primary.soft)}`,
    `  primary-soft-hover: ${yamlString(primary.softHover)}`,
    `  primary-soft-active: ${yamlString(primary.softActive)}`,
    "typography:",
    "  heading:",
    `    fontFamily: ${yamlString(fonts.heading)}`,
    "  body:",
    `    fontFamily: ${yamlString(fonts.body)}`,
    "  mono:",
    `    fontFamily: ${yamlString(fonts.mono)}`,
    "rounded:",
    "  control: 8px",
    "  card: 12px",
    "  modal: 16px",
    "  pill: 9999px",
    "spacing:",
    "  sp-4: 4px",
    "  sp-8: 8px",
    "  sp-12: 12px",
    "  sp-16: 16px",
    "  sp-24: 24px",
    "  sp-32: 32px",
    "  sp-48: 48px",
    "  sp-64: 64px",
    "  sp-96: 96px",
    `  inset: ${yamlString("clamp(12px, 2vw, 24px)")}`,
    `  gap: ${yamlString("clamp(16px, 2vw, 24px)")}`,
    `  section: ${yamlString("clamp(48px, 6vw, 64px)")}`,
    `  page-edge: ${yamlString("clamp(16px, 4vw, 24px)")}`,
    "motion:",
    `  response: ${motion.response}ms`,
    `  toggle: ${motion.toggle}ms`,
    `  modal: ${motion.modal}ms`,
    `  transition: ${motion.transition}ms`,
    `  easing: ${yamlString(motion.easing)}`,
    "---",
  ];
  return lines.join("\n");
}

function typeSection(type) {
  const lines = [
    `## ${SECTION_TITLES[type.category]}`,
    "",
    `**${type.name}。** ${type.direction}`,
    "",
    type.suitable,
  ];
  const tendencyKeys = Object.keys(TENDENCY_LABELS).filter(
    (key) => type.tendencies && type.tendencies[key],
  );
  if (tendencyKeys.length > 0) {
    lines.push("");
    for (const key of tendencyKeys) {
      lines.push(`- ${TENDENCY_LABELS[key]}：${type.tendencies[key]}`);
    }
  }
  if (type.category === "color" && type.primary) {
    const p = type.primary;
    lines.push(
      "",
      "Primaryの7色は tokens.css の役割トークンへまとめて差し替える。" +
        ` \`--cl-primary\` は ${p.primary}、hover は ${p.hover}、active は ${p.active}、` +
        `\`--cl-on-primary\` は ${p.onPrimary}、soft は ${p.soft}、` +
        `soft-hover は ${p.softHover}、soft-active は ${p.softActive}。` +
        "on-primary と primary のコントラストは4.5:1以上を保ち、色を変える時は7色を一組で見直す。",
    );
  }
  if (type.category === "typography" && type.fonts) {
    lines.push(
      "",
      `見出しの書体は ${type.fonts.heading}、本文は ${type.fonts.body}、` +
        `等幅は ${type.fonts.mono}。`,
    );
  }
  if (type.category === "motion" && type.motion) {
    const m = type.motion;
    lines.push(
      "",
      `時間は反応${m.response}ms、切り替え${m.toggle}ms、モーダル${m.modal}ms、` +
        `画面遷移${m.transition}ms。イージングは ${m.easing}。` +
        "tokens.css の `--mo-response` / `--mo-toggle` / `--mo-modal` / `--mo-transition` へこの値を入れる。",
    );
  }
  return lines.join("\n");
}

function floorSection() {
  return [
    "## 下限",
    "",
    "どの型を選んでも、次は下回らない。方向性と衝突したら、下限を優先する。",
    "",
    "- コントラスト：本文と操作要素の文字は背景に対して4.5:1以上。大きな見出しでも3:1を下回らない",
    "- タッチ領域：押せる要素は44px四方以上を確保する。見た目が小さくても、反応する範囲は広げる",
    "- フォーカス輪郭：キーボード操作時のフォーカス輪郭を消さない。色と太さで、どこにいるかが分かる状態を保つ",
    "- prefers-reduced-motion：動きを減らす設定では、移動と拡大を止め、必要な状態変化だけを即時か短いフェードで示す",
    "- 色だけで意味を伝えない。状態や必須・エラーは、文字やアイコンでも示す",
  ].join("\n");
}

function componentsSection(picked) {
  const seen = new Set();
  const components = [];
  for (const category of CATEGORIES) {
    const type = picked[category.id];
    if (!type) continue;
    for (const name of type.suggestedComponents || []) {
      if (!seen.has(name)) {
        seen.add(name);
        components.push(name);
      }
    }
  }
  const lines = ["## コンポーネントとFLOCSS命名", ""];
  if (components.length > 0) {
    lines.push(
      `この組み合わせでまず使う部品は ${components.join("、")}。` +
        "zatty Design System v4 の既存コンポーネントをそのまま使い、似た部品を新規に作らない。" +
        "足りない部品は、既存の命名とトークンに合わせて追加する。",
      "",
    );
  } else {
    lines.push(
      "部品は zatty Design System v4 の既存コンポーネントから選び、似た部品を新規に作らない。",
      "",
    );
  }
  lines.push(
    "クラス名はFLOCSSに従う。コンポーネントは `c-block__element--modifier` の形で書き、" +
      "レイアウトは `l-`、ユーティリティは `u-` を接頭辞にする。" +
      "開閉・選択・無効などの状態は `is-open`、`is-selected`、`is-disabled` のような `is-` 状態クラスで表し、" +
      "状態を表すためだけのmodifierを増やさない。" +
      "色・余白・角丸・動きの値は tokens.css の役割トークン（`--cl-primary`、`--sp-gap`、`--rd-card`、`--mo-toggle` など）を参照し、" +
      "生の値を各所へ書き散らさない。",
  );
  return lines.join("\n");
}

function dontsSection(picked) {
  const seen = new Set();
  const items = [];
  for (const text of BASE_DONTS) {
    if (!seen.has(text)) {
      seen.add(text);
      items.push(`- ${text}`);
    }
  }
  for (const category of CATEGORIES) {
    const type = picked[category.id];
    if (!type) continue;
    for (const text of type.donts || []) {
      if (!seen.has(text)) {
        seen.add(text);
        items.push(`- 【${type.name}】${text}`);
      }
    }
  }
  return ["## 禁止事項", "", ...items].join("\n");
}

function startingPointSection() {
  return [
    "## 型は出発点",
    "",
    "ここに書いた型は出発点であり、固定のテンプレートではない。" +
      "型は方向性と禁止事項を示すもので、組み合わせを変えても、型からはみ出す判断をしてもよい。" +
      "型の組み合わせを超えた表現を禁じない。",
    "",
    "判断に迷ったら、題材から引く。題材の素材・場所・歴史・作り手の言葉の中に、そのサイトだけの色と形の理由がある。" +
      "型の傾向と題材が衝突したら題材を優先し、ただし禁止事項と下限は守る。" +
      "方向性を決めて貫くことと、定型に逃げないことが、型を選ぶ意味そのものになる。",
  ].join("\n");
}

export function composeDesignMd(selection, options) {
  const picked = selectedTypes(selection);
  const opts = options || {};

  const pickedNames = CATEGORIES.map((category) => picked[category.id])
    .filter(Boolean)
    .map((type) => type.name);
  const name =
    opts.name ||
    (pickedNames.length > 0 ? pickedNames.join(" × ") : "デザイン方針");
  const description =
    opts.description ||
    (picked.direction
      ? picked.direction.direction
      : "zatty Design System v4 のCatalogで選んだ型から組み立てたデザイン方針。型は出発点であり、方向性と禁止事項を示す。");

  const primary =
    picked.color && picked.color.primary ? picked.color.primary : DEFAULT_PRIMARY;
  const fonts =
    picked.typography && picked.typography.fonts
      ? picked.typography.fonts
      : DEFAULT_FONTS;
  const motion =
    picked.motion && picked.motion.motion ? picked.motion.motion : DEFAULT_MOTION;

  const sections = [
    frontmatter(name, description, primary, fonts, motion),
    `# ${name}`,
  ];
  for (const category of CATEGORIES) {
    const type = picked[category.id];
    if (type) {
      sections.push(typeSection(type));
    }
  }
  sections.push(floorSection());
  sections.push(componentsSection(picked));
  sections.push(dontsSection(picked));
  sections.push(startingPointSection());

  return `${sections.join("\n\n")}\n`;
}
