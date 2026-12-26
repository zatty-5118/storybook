/*
 * zatty Design System v4 — コンセプトを主、型を補助として DESIGN.md を組み立てる。
 *
 * 生成物は意図的にコンパクトに保つ（目安100行前後）。
 * 載せるのはコンセプト・制作の順序・下限・約束事・正規化の要点だけ。
 * 型の詳細（見せ場・骨格・禁止事項・振り付け）とガイドライン・
 * ファウンデーション・コンポーネントは Storybook 側の参照資料であり、
 * 生成物へ詰め込まない。規則遵守に力を使わせず、構図・演出・素材は
 * コンセプトから自由に決める余地を残すため。
 *
 * selection = { direction, layout, color, typography, motion, mode }
 * （型idは任意。mode は "showcase"（見せ場）か "product"（プロダクト）で、
 * 省略時は "showcase"。options.mode でも指定でき、selection.mode を優先する）。
 * options = { name, description, concept, audience, feeling,
 *             reference, antiReference, material, mode }。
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
  layout: "レイアウト",
  color: "色",
  typography: "文字",
  motion: "動き",
};

/*
 * 2つのモード。最初に選ぶもので、Storybookをどこまで使うかと
 * 成功の物差しが変わる。見せ場は下限だけ、プロダクトは全面使用。
 */
export const MODES = {
  showcase: {
    id: "showcase",
    name: "見せ場",
    label: "見せ場（Showcase）",
    usage:
      "Storybookは下限だけに留める（tokens.css・common.css・機能部品・フォント・アクセシビリティの下限）。コンセプト・素材・参考とヒーロー承認が主導する",
    success: "成功は記憶に残ることとオリジナリティで測り、部品の再利用率では評価しない",
  },
  product: {
    id: "product",
    name: "プロダクト",
    label: "プロダクト（Product）",
    usage:
      "Storybookを全面的に使う（部品・トークン・パターン・状態）。個性はシステムの中でprimary・型・モチーフで出す",
    success: "成功はタスク完了・一貫性・デバイスをまたいで崩れないことで測る",
  },
};

export function resolveMode(selection, options) {
  const raw =
    (selection && selection.mode) || (options && options.mode) || "showcase";
  return MODES[raw] ? MODES[raw] : MODES.showcase;
}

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

/* コンセプト。型より上に置き、制作の出発点にする。 */
function conceptSection(opts, mode) {
  const fields = [
    ["コンセプト", opts.concept],
    ["誰に届けるか", opts.audience],
    ["感じてほしいこと", opts.feeling],
    ["参考", opts.reference],
    ["反参考（これは違う）", opts.antiReference],
    ["素材", opts.material],
  ];
  const lines = [
    "## コンセプト",
    "",
    "この節が制作の出発点であり、型より優先する。下限だけはコンセプトより優先する。参考はコピーではなく原理を借り、反参考の形は使わない。",
    "",
    `- モード：${mode.label}。${mode.usage}。${mode.success}`,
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
      "- コンセプト／誰に届けるか／感じてほしいこと／参考（借りるのは原理か見た目か）／反参考／素材の棚卸し",
    );
  }
  return lines.join("\n");
}

function orderSection(mode) {
  const gate =
    mode.id === "product"
      ? "2. 代表画面と主要フローの試作だけ先に作り、タスクが完了するか確かめる。対話しながら作る場合は代表画面と主要フローの試作の承認を得てから全体へ進み、合わなければ全体を作る前に捨てる（代表画面の関門）"
      : "2. ヒーローの見せ場と動きの試作だけ先に作り、方向が合うか確かめる。対話しながら作る場合はヒーローと動きの試作の承認を得てから全体へ進み、合わなければ全体を作る前に捨てる（ヒーローの関門）";
  const apply =
    mode.id === "product"
      ? "4. 部品・トークン・パターン・状態（hover・focus・disabled・error・empty・loading）を実物の実装・CSSで全面的に適用し、同じ役割は同じ見た目と振る舞いにそろえる。合わない部品はプロジェクト層（FLOCSSの `p-`）で作り逸脱として記録する"
      : "4. 機能部品（フォーム・入力、モーダル、ドロワー、トースト、アラート、表、アコーディオン、タブ、ページネーション、パンくず）は実物の実装・CSSを材料として適用する。見せ場は部品の既定に合わせず、合わない部品はプロジェクト層（FLOCSSの `p-`）で作り逸脱として記録する";
  return [
    "## 制作の順序",
    "",
    "1. コンセプト、素材、文章の声をレイアウトより先に決める。参考と反参考は必須で、未記入なら題材から決めて明示し、参考からは原理を借りて形をコピーしない。必要なセクションとその順序、覚えて帰る仕掛け1つをコンセプトから決める。定型の構成から始めない",
    gate,
    "3. 決まった見た目からトークンを導き、tokens.css の差し替え口（primary 9色など）へ流し込む。既定値に合わせにいかない",
    apply,
    "5. 下限を検査する。ここだけはコンセプトより優先する",
    "6. 自己批評を1周する。テンプレートに見える箇所を3つ挙げて直す。コンセプトの言葉と色を替えても同じページになるなら、皮だけ替えた状態なので構成から作り直す。前作とも比べ、骨格と仕掛けの型が直近の制作と重なっていたら、名前を替えただけの再利用として仕掛けから変える",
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
    "- prefers-reduced-motion では移動・拡大・視差を止め、即時か短いフェードに置き換える",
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
    "- フォントは特に指定がない限り、日本語は Noto Sans JP（中立・UI）か Zen Kaku Gothic New（柔らかい・和の表情）をコンセプトで選び、アルファベットは本文・UIが Inter、見出し・英字の見せ場が Archivo に固定する。読み込む太さは必要な分だけに絞る（Inter 400/500/700、Archivo 500/700/800/900 が上限）。それ以外や明朝は明示の指定か逸脱の記録がある場合だけ使う",
  ].join("\n");
}

function normalizationSection() {
  return [
    "## 正規化",
    "",
    "common.css を tokens.css の後、コンポーネントのCSSの前に読み込む。部品を自前で再現する場合も次を欠かさない。",
    "- 全要素 `box-sizing: border-box`、`html` に `-webkit-text-size-adjust: 100%`。button / input / select / textarea は `font: inherit`、`margin: 0`、`min-width: 0`",
    "- 文字入力系と select / textarea は `appearance: none` でOS既定の影・角丸・矢印を消し、selectの矢印は部品側で描く",
    "- 日付・時刻系は `appearance: none`、`text-align: left`、`min-width: 0`、`::-webkit-datetime-edit` 系を `padding: 0; text-align: left` にする。標準ピッカーの印を隠す場合は右端44pxにカレンダーアイコンのボタンを置き、`input.showPicker()`（使えない環境ではフォーカス）で開く。アイコンなしにしない",
    "- checkbox / radio / switch / range / color も `appearance: none` で形を統一する。ピッカーのポップアップ自体はOS標準のままで、自前実装しない",
  ].join("\n");
}

function freedomSection(mode) {
  const scope =
    mode.id === "product"
      ? "- 個性はシステムの中で出す。primary・型・モチーフ・文章の声で方向を示し、部品の形と状態はそろえる。画面ごとに部品を作り直さない。写真が必要な場所をSVGイラストで代用せず、合う素材が無い場合は構成を変える"
      : "- 構図・モチーフ・写真の扱い・動きの演出、ヒーローとカードの見た目は、コンセプトから自由に決める。部品CSSを全部逐語で当てて既定の形に寄せない。部品を並べただけのページにしない。写真が必要な場所をSVGイラストで代用せず、合う素材が無い場合は構成を変える";
  return [
    "## 自由と禁止",
    "",
    scope,
    "- 動きの演出は、ページ遷移・奥行き、スクロール出現、ホバー、ヒーロー入場、共有要素、視差の中からコンセプトに合うものだけを材料として選び、全部は入れない。動かすのはtransformとopacityを基本とし、60fpsを保てない動きは減らすかやめる",
    "- 部品の見た目は primary・角丸・影・余白などのトークン上書きとテーマ層で変えてよい。既定から外れた判断は逸脱として記録する",
    "- 覚えて帰る要素を1つ作る。題材の素材・場所・歴史・作り手の言葉から引く",
    "- ページ構成はコンセプトと素材から決める。ヒーロー→カード一覧→由来→FAQ→ニュースレターを既定の組み合わせ・順序にせず、必要なセクションだけをコンセプトの順序で置く。コンセプトは色・モチーフ・イラストだけでなく骨格を変える",
    "- 均等なカードグリッド、中央寄せヒーロー＋ボタン2つ、全セクション同幅・等間隔などのテンプレート定型を既定にしない",
    "- 巨大な英字、輪郭数字、座標、縦書き、マーキー、グラデーションblob、ガラス質カードなどのAI定番演出は、題材から必然性を言える場合だけ使う",
  ].join("\n");
}

function typesSection(pickedList) {
  const lines = [
    "## 型（補助・任意）",
    "",
    "コンセプトを言葉にするための補助語彙。処方ではないため、衝突する部分は使わず逸脱として記録する。詳細はStorybookのCatalog/Typesを参照する。",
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
    "| 何を外したか | なぜか（コンセプトとの関係） | 下限は保てているか |",
    "| --- | --- | --- |",
  ].join("\n");
}

function handoffSection(mode) {
  const depth =
    mode.id === "product"
      ? "部品は実物の実装・CSS（src/v4/components）を全面的に使い、状態までそろえる。見せ場の自由より一貫性を優先し、既定から外れる判断は逸脱として記録する。Storybookは一貫性・速さ・崩れなさの土台である。"
      : "機能部品は実物の実装・CSS（src/v4/components）を材料として使う。見せ場まで部品CSSを逐語で強制しない。Storybookは下限・一貫性・速さの土台であり、オリジナリティはコンセプトと素材から出す。";
  return [
    "## 渡し方",
    "",
    "このDESIGN.mdは素材と一緒に渡し、tokens.css と common.css は実物のまま必須で組み込む（読み込み順は tokens.css → common.css → 機能部品のCSS → テーマ層）。",
    depth,
    "ガイドライン・ファウンデーション・型の詳細はStorybook側の参照資料であり、必要な時に引く。この文書に無い細部は、コンセプトと下限に反しない範囲で制作側が決めてよい。",
  ].join("\n");
}

export function composeDesignMd(selection, options) {
  const picked = selectedTypes(selection);
  const opts = options || {};
  const mode = resolveMode(selection, opts);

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
    conceptSection(opts, mode),
    orderSection(mode),
    floorSection(),
    conventionsSection(),
    normalizationSection(),
    freedomSection(mode),
  ];
  const pickedList = CATEGORIES.map((category) => picked[category.id]).filter(Boolean);
  if (pickedList.length > 0) {
    sections.push(typesSection(pickedList));
  }
  sections.push(deviationSection());
  sections.push(handoffSection(mode));

  return `${sections.join("\n\n")}\n`;
}
