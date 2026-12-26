/*
 * zatty Design System v4 — 操作画面・プロダクトUI向けに DESIGN.md を組み立てる。
 *
 * 生成物は意図的にコンパクトに保つ（目安100行前後）。
 * 載せるのは目的と利用者・タスク・状態と密度・制作の順序・下限・
 * 約束事・正規化の要点だけ。型の詳細とガイドライン・
 * ファウンデーション・コンポーネントは Storybook 側の参照資料であり、
 * 生成物へ詰め込まない。
 *
 * selection = { direction, layout, color, typography, motion }（型idは任意）。
 * options = { name, description, purpose, users, tasks, states, constraints }。
 */

import { CATEGORIES, getType } from "./types.js";

/* tokens.css の既定値（Primary役割トークンの青の例） */
const DEFAULT_PRIMARY = {
  primary: "#1c6692",
  hover: "#154e6f",
  active: "#0f384f",
  onPrimary: "#ffffff",
  soft: "#e4eef4",
  softHover: "#d7e7f0",
  softActive: "#c5e0ef",
};

/* Color型未選択時の地・面・文字（tokens.css の既定値） */
const DEFAULT_SURFACE = {
  background: "#ffffff",
  surface: "#ffffff",
  textPrimary: "#333333",
  textSecondary: "#666666",
  border: "#dddddd",
  accent: "#1c6692",
};

/* 成功・エラーはどの型でも共通の固定セマンティック（tokens.css） */
const SEMANTIC = {
  error: "#ec0000",
  errorHover: "#ce0000",
  success: "#259d63",
  successHover: "#197a4b",
};

const DEFAULT_FONTS = {
  heading:
    '"Archivo", "Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif',
  body:
    '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif',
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

const SECTION_TITLES = {
  direction: "方向性",
  layout: "画面種別",
  color: "色",
  typography: "文字",
  motion: "動き",
};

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

function frontmatter(name, description, primary, surface, fonts, motion) {
  return [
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
    `  primary-inverse: ${yamlString(primary.onPrimary)}`,
    `  on-primary-inverse: ${yamlString(primary.primary)}`,
    `  background: ${yamlString(surface.background)}`,
    `  surface: ${yamlString(surface.surface)}`,
    `  text-primary: ${yamlString(surface.textPrimary)}`,
    `  text-secondary: ${yamlString(surface.textSecondary)}`,
    `  border: ${yamlString(surface.border)}`,
    `  accent: ${yamlString(surface.accent)}`,
    `  error: ${yamlString(SEMANTIC.error)}`,
    `  error-hover: ${yamlString(SEMANTIC.errorHover)}`,
    `  success: ${yamlString(SEMANTIC.success)}`,
    `  success-hover: ${yamlString(SEMANTIC.successHover)}`,
    "typography:",
    `  heading: ${yamlString(fonts.heading)}`,
    `  body: ${yamlString(fonts.body)}`,
    `  mono: ${yamlString(fonts.mono)}`,
    "rounded: { control: 8px, card: 12px, modal: 16px, pill: 9999px }",
    "spacing: { sp-4: 4px, sp-8: 8px, sp-12: 12px, sp-16: 16px, sp-24: 24px, sp-32: 32px, sp-48: 48px, sp-64: 64px, sp-96: 96px }",
    'spacing-roles: { inset: "clamp(12px, 2vw, 24px)", gap: "clamp(16px, 2vw, 24px)", section: "clamp(48px, 6vw, 64px)", page-edge: "clamp(16px, 4vw, 24px)" }',
    `motion: { response: ${motion.response}ms, toggle: ${motion.toggle}ms, modal: ${motion.modal}ms, transition: ${motion.transition}ms, easing: ${yamlString(motion.easing)} }`,
    "---",
  ].join("\n");
}

/* 目的と利用者。型より上に置き、制作の出発点にする。 */
function purposeSection(opts) {
  const fields = [
    ["画面の目的", opts.purpose],
    ["利用者", opts.users],
    ["主要タスク", opts.tasks],
    ["状態と例外", opts.states],
    ["制約", opts.constraints],
  ];
  const lines = [
    "## 目的と利用者",
    "",
    "対象は操作画面・プロダクトUIである。この節が制作の出発点であり、型より優先する。下限だけは目的より優先する。成功はタスク完了・一貫性・デバイスをまたいで崩れないことで測る。",
  ];
  const filled = fields.filter(([, value]) => value && String(value).trim());
  if (filled.length > 0) {
    for (const [label, value] of filled) {
      lines.push(`- ${label}：${String(value).trim()}`);
    }
    const missing = fields.filter(([, value]) => !(value && String(value).trim()));
    if (missing.length > 0) {
      lines.push(
        `- 未記入（${missing.map(([label]) => label).join("、")}）は題材から推測し、制作前に一文で明示する`,
      );
    }
  } else {
    lines.push(
      "未記入のため、制作前に次を題材から決めて一文ずつ明示する。型のメニューから選ぶことから始めない。",
      "- 画面の目的／利用者／主要タスク／状態と例外（読み込み中・空・エラー・権限なし・完了）／制約（件数・権限・既存データ）",
    );
  }
  return lines.join("\n");
}

function orderSection() {
  return [
    "## 制作の順序",
    "",
    "1. 目的、利用者、主要タスク、状態と例外、密度を先に決める。画面種別（一覧・詳細・フォーム・設定・ダッシュボード）ごとに、必要な情報と操作の優先順位を決める",
    "2. 代表画面と主要フローの試作だけ先に作り、タスクが完了するか確かめる。対話しながら作る場合は代表画面と主要フローの試作の承認を得てから全体へ進み、合わなければ全体を作る前に捨てる（代表画面の関門）",
    "3. トーンからトークンを導き、tokens.css の差し替え口（primary 9色など）へ流し込む。画面ごとに色や形を作り直さない",
    "4. 部品・トークン・パターン・状態（hover・focus・disabled・error・empty・loading）を実物の実装・CSSで全面的に適用し、同じ役割は同じ見た目と振る舞いにそろえる。合わない部品はプロジェクト層（FLOCSSの `p-`）で作り逸脱として記録する",
    "5. 下限を検査する。スマートフォンでページ全体が横スクロールしないことも含む。ここだけは目的より優先する",
    "6. 自己批評を1周する。タスク完了を妨げる箇所、状態の不足、画面ごとの不統一を3つ挙げて直す。代表画面で主要タスクを通し、エラーから戻れるか確かめる",
  ].join("\n");
}

function floorSection() {
  return [
    "## 下限",
    "",
    "- コントラスト：文字は背景に対して4.5:1以上、大きな見出しでも3:1を下回らない。色だけで意味を伝えない",
    "- タッチ領域：押せる要素は44px四方以上。フォーカス輪郭は消さない",
    "- フォーム：ラベルは上・常時表示、必須は「必須」の文字で示す。エラーは場所・理由・直し方を示し、複数なら上部にまとめを置く",
    "- 入力欄は高さ48px・文字16px以上（iOS Safariのフォーカス時拡大防止）",
    "- 横スクロール禁止：スマートフォンでページ全体が横スクロールする状態はNG。表など横に長い要素は、その要素の中だけを横スクロールさせる",
    "- prefers-reduced-motion では移動・拡大を止め、即時か短いフェードに置き換える",
  ].join("\n");
}

function conventionsSection() {
  return [
    "## 約束事",
    "",
    "- ボタンを並べる場合はプライマリーを一番左に置く。濃い面・primary面の上では反転primary（`--cl-primary-inverse` 地に `--cl-on-primary-inverse` 文字）を使う",
    "- 予約や取り消せない操作は、実行前に確認モーダルを挟む",
    "- 完了は status / alert として画面に残る形で示す。Toastは一時的な通知だけに使う",
    "- 選択中・現在地は色だけで示さず、太さ・下線・チェック印など形でも示す",
    "- クラス名はFLOCSS（`c-block__element--modifier`、状態は `is-`）。色・余白・角丸・動きは tokens.css の役割トークンを参照する",
    "- フォントは特に指定がない限り、日本語は Noto Sans JP（中立・UI）か Zen Kaku Gothic New（柔らかい・和の表情）を選び、アルファベットは本文・UIが Inter、見出し・大きな数値が Archivo に固定する。読み込む太さは必要な分だけに絞る（Inter 400/500/700、Archivo 500/700/800/900 が上限）。それ以外や明朝は明示の指定か逸脱の記録がある場合だけ使う",
  ].join("\n");
}

function normalizationSection() {
  return [
    "## 正規化",
    "",
    "common.css を tokens.css の後、コンポーネントのCSSの前に読み込む。部品を自前で再現する場合も次を欠かさない。",
    "- 全要素 `box-sizing: border-box`、`html` に `-webkit-text-size-adjust: 100%`。button / input / select / textarea は `font: inherit`、`margin: 0`、`min-width: 0`",
    "- `html, body { overflow-x: clip; }` でページ全体の横スクロールを止める（`hidden` ではなく `clip` を使い、stickyを壊さない）。ただし溢れの原因自体も直し、表の内部スクロールだけを残す",
    "- 文字入力系と select / textarea は `appearance: none` でOS既定の影・角丸・矢印を消し、selectの矢印は部品側で描く",
    "- 日付・時刻系は `appearance: none`、`text-align: left`、`min-width: 0`、`::-webkit-datetime-edit` 系を `padding: 0; text-align: left` にする。標準ピッカーの印を隠す場合は右端44pxにカレンダーアイコンのボタンを置き、`input.showPicker()`（使えない環境ではフォーカス）で開く。アイコンなしにしない",
    "- checkbox / radio / switch / range / color も `appearance: none` で形を統一する。ピッカーのポップアップ自体はOS標準のままで、自前実装しない",
  ].join("\n");
}

function statesSection() {
  return [
    "## 状態と密度",
    "",
    "- 個性はシステムの中で出す。primary・型・モチーフ・文章の声で方向を示し、部品の形と状態はそろえる。画面ごとに部品を作り直さない",
    "- 状態を網羅する。通常・ホバー・押下・フォーカス・無効・選択中に加え、読み込み中・空・エラー・権限なし・完了を代表画面で用意する",
    "- 密度は画面種別で固定する。一覧・管理は高密度、入力・確認は中密度。狭い画面では1列に積み、タッチ領域44pxを守る",
    "- 動きは状態変化を示すためだけに使う。反応150ms、開閉250msを基本とし、結果の表示を待たせない。動かすのはtransformとopacityを基本とする",
    "- 部品の見た目は primary・角丸・影・余白などのトークン上書きとテーマ層で変えてよい。既定から外れた判断は逸脱として記録する",
    "- 装飾のための大きな演出、常時アニメーション、意味のない画像は入れない。画像はアバター・サムネイル・空状態など、情報を持つ場所だけに使う",
  ].join("\n");
}

function typesSection(pickedList) {
  const lines = [
    "## 型（補助・任意）",
    "",
    "画面のトーンと種別を言葉にするための補助語彙。処方ではないため、衝突する部分は使わず逸脱として記録する。詳細はStorybookのCatalog/Typesを参照する。",
  ];
  for (const type of pickedList) {
    lines.push(`- ${SECTION_TITLES[type.category]}「${type.name}」：${type.direction}`);
  }
  return lines.join("\n");
}

function deviationSection() {
  return [
    "## 逸脱の記録",
    "",
    "型・部品の既定から外れた判断は記録する。記録された逸脱は設計判断として扱う。下限からの逸脱は許されない。",
    "| 何を外したか | なぜか（タスクとの関係） | 下限は保てているか |",
    "| --- | --- | --- |",
  ].join("\n");
}

function handoffSection() {
  return [
    "## 渡し方",
    "",
    "このDESIGN.mdはtokens.css と common.css と一緒に渡し、実物のまま必須で組み込む（読み込み順は tokens.css → common.css → 部品のCSS → テーマ層）。",
    "部品は実物の実装・CSS（src/v4/components）を全面的に使い、状態までそろえる。一貫性を優先し、既定から外れる判断は逸脱として記録する。Storybookは一貫性・速さ・崩れなさの土台である。",
    "ガイドライン・ファウンデーション・型の詳細はStorybook側の参照資料であり、必要な時に引く。この文書に無い細部は、目的と下限に反しない範囲で制作側が決めてよい。",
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
      : "zatty Design System v4 のCatalogで選んだ型から組み立てた、操作画面・プロダクトUIのデザイン方針。");

  const primary =
    picked.color && picked.color.primary ? picked.color.primary : DEFAULT_PRIMARY;
  const surface =
    picked.color && picked.color.surface ? picked.color.surface : DEFAULT_SURFACE;
  const fonts =
    picked.typography && picked.typography.fonts
      ? picked.typography.fonts
      : DEFAULT_FONTS;
  const motion =
    picked.motion && picked.motion.motion ? picked.motion.motion : DEFAULT_MOTION;

  const sections = [
    frontmatter(name, description, primary, surface, fonts, motion),
    `# ${name}`,
    purposeSection(opts),
    orderSection(),
    floorSection(),
    conventionsSection(),
    normalizationSection(),
    statesSection(),
  ];
  const pickedList = CATEGORIES.map((category) => picked[category.id]).filter(Boolean);
  if (pickedList.length > 0) {
    sections.push(typesSection(pickedList));
  }
  sections.push(deviationSection());
  sections.push(handoffSection());

  return `${sections.join("\n\n")}\n`;
}
