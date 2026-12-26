/*
 * zatty Design System v4 — コンセプトを主、型を補助として DESIGN.md を組み立てる。
 *
 * 制作の順序は本物のデザインと同じにする。
 * コンセプト → 参考・反参考 → 素材 → ヒーローの見せ場 →
 * トークンの導出 → 部品の適用 → 下限の検査 → 自己批評と反復。
 * Storybookの役割は、下限の保証・部品の材料・トークンの差し替え口の3つ。
 * 構図・演出・素材はシステムの外（コンセプト側）で決める。
 *
 * selection = { direction, layout, color, typography, motion }（型id、任意）。
 * options = { name, description, concept, audience, feeling,
 *             reference, antiReference, material }。
 * 型は任意の補助語彙であり、処方ではない。逸脱は記録すれば許される。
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

function frontmatter(name, description, primary, surface, fonts, motion) {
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
    `### ${SECTION_TITLES[type.category]}`,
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
  if (type.category === "layout" && type.skeleton) {
    lines.push("", "ページの骨格は次の順序を基本にする。ただし骨格は出発点であり、完成形の固定ではない。");
    type.skeleton.forEach((item, index) => {
      lines.push(`${index + 1}. ${item}`);
    });
    if (type.breakOne) {
      lines.push("", type.breakOne + "。");
    }
  }
  if (type.category === "color" && type.surface) {
    const sf = type.surface;
    lines.push(
      "",
      `地（background）は ${sf.background}、面（surface）は ${sf.surface}、` +
        `文字は text-primary ${sf.textPrimary} と text-secondary ${sf.textSecondary}、` +
        `境界線（border）は ${sf.border}、差し色（accent）は ${sf.accent}。` +
        "差し色は題材から引いた一色で、要所だけに使う。" +
        `エラーは ${SEMANTIC.error}、成功は ${SEMANTIC.success} で、どの型でも共通の固定色として使う。`,
    );
  }
  if (type.category === "color" && type.primary) {
    const p = type.primary;
    lines.push(
      "",
      "Primaryの7色は tokens.css の役割トークンへまとめて差し替える。" +
        ` \`--cl-primary\` は ${p.primary}、hover は ${p.hover}、active は ${p.active}、` +
        `\`--cl-on-primary\` は ${p.onPrimary}、soft は ${p.soft}、` +
        `soft-hover は ${p.softHover}、soft-active は ${p.softActive}。` +
        "on-primary と primary のコントラストは4.5:1以上を保ち、色を変える時は9色を一組で見直す。",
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
    if (type.choreography) {
      lines.push("", "振り付け（choreography）の指針は次のとおり。", "");
      type.choreography.forEach((item) => lines.push(`- ${item}`));
    }
  }
  return lines.join("\n");
}


/* コンセプト。型より上に置き、制作の出発点にする。 */
function conceptSection(opts) {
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
    "この節が制作の出発点であり、型の指示より優先する。" +
      "下限（コントラスト・タッチ領域・フォーカス・reduced-motion）だけはコンセプトより優先する。" +
      "構図・演出・素材はコンセプトから決め、システムは下限の保証・部品の材料・トークンの差し替え口として使う。",
    "",
  ];
  const filled = fields.filter(([, value]) => value && String(value).trim());
  if (filled.length > 0) {
    for (const [label, value] of filled) {
      lines.push(`- ${label}：${String(value).trim()}`);
    }
    const missing = fields.filter(([, value]) => !(value && String(value).trim()));
    if (missing.length > 0) {
      lines.push(
        "",
        `未記入の項目（${missing.map(([label]) => label).join("、")}）は、題材から推測して制作前に一文で明示する。`,
      );
    }
  } else {
    lines.push(
      "コンセプトが未記入のため、制作を始める前に次を題材から決めて一文ずつ明示すること。",
      "",
      "- コンセプト：誰の、何のためのサイトで、何を見せるか",
      "- 誰に届けるか：主な訪問者と、その人が判断・行動すること",
      "- 感じてほしいこと：見た直後に残る感情を一語で",
      "- 参考：近い空気のサイト・作品と、借りるのは原理か見た目か",
      "- 反参考：これは違う、という形を具体的に",
      "- 素材：写真・文章・実績など、実際に使える素材の棚卸し",
      "",
      "型のメニューから選ぶことから始めない。コンセプトを決めてから、必要な場合だけ型を補助として参照する。",
    );
  }
  lines.push(
    "",
    "参考はコピーではなく原理を借りる。反参考に挙がった形は、型や見せ場の候補に含まれていても使わない。",
  );
  return lines.join("\n");
}

/* 制作の順序。ヒーローの見せ場を先に作り、方向が合わなければ捨てる。 */
function orderSection() {
  return [
    "## 制作の順序",
    "",
    "次の順序で作る。順序を入れ替えて、部品や型から組み立て始めない。",
    "",
    "1. コンセプトを決める。参考と反参考、素材の棚卸しまで含める",
    "2. 素材を揃える。写真・文章・実績。素材が借り物だと顔も借り物になるため、使える素材の範囲で見せ場を設計する",
    "3. ヒーローの見せ場だけを先に作る。部品もトークンも気にせず1画面だけ作り、方向が合っているか確かめる。合わなければ全体を作る前に捨てて作り直す（ヒーローの関門）",
    "4. 決まった見た目からトークンを導く。色・文字の振り幅・角丸・余白のリズム・動きの速さをコンセプト側から決め、tokens.css の差し替え口（primary 9色など）へ流し込む。システムの既定値に合わせにいかない",
    "5. 部品を適用する。ボタン・入力欄・モーダルなどは既存コンポーネントを使い、見た目はトークンで寄せる。合わない部品は無理に使わず、プロジェクト層（FLOCSSの `p-`）として作り、逸脱として記録する",
    "6. 下限を検査する。コントラスト4.5:1、タッチ領域44px、フォーカス輪郭、ラベル、prefers-reduced-motion、ネイティブ部品の正規化。ここだけはコンセプトより優先する",
    "7. 自己批評と反復を行う（後述の制作手順）。見せ場の段階と全体の段階で回す",
    "",
    "Storybookの役割は、下限の保証、部品の材料、トークンの差し替え口の3つに絞る。" +
      "構図・演出・素材はStorybookの外で決める。部品を並べただけのページにしない。",
  ].join("\n");
}

/* 逸脱の記録。型からの逸脱は、記録すれば設計判断として扱う。 */
function deviationSection() {
  return [
    "## 逸脱の記録",
    "",
    "型・骨格・部品の既定から外れた判断は、ここに記録する。記録された逸脱は違反ではなく設計判断として扱う。" +
      "下限からの逸脱は記録しても許されない。",
    "",
    "| 何を外したか | なぜか（コンセプトとの関係） | 下限は保てているか |",
    "| --- | --- | --- |",
    "| （例）作品一覧を均等グリッドではなく段差配置にした | 旅行アルバムの重なりをモチーフにするため | コントラスト・44px・フォーカス確認済み |",
    "",
    "制作の報告では、この表の行を実際に外した分だけ埋めて示す。外していない場合は「逸脱なし」と明記する。",
  ].join("\n");
}

/* 個性の層。下限と約束事だけでは無個性な定型になるため、
 * 見せ場・構図・モチーフを必須として明記する。 */
const TYPE_AMPLITUDE = {
  "quiet-japanese": "最大の見出しは本文の4倍以上",
  "warm-handcraft": "主役の数字・品名は本文の3〜4倍、見出しは3倍以上",
  "sharp-urban": "最大の見出しは本文の4倍以上。意味のある言葉だけを大きくし、英字の裁ち落としは必然性がある場合だけ",
  "bright-pop": "最大の見出しは本文の4〜6倍、短い言葉を言い切る",
  "stately-classic": "最大の見出しは本文の4倍以上、字間を開けて静かに",
  "nature-breeze": "最大の見出しは本文の4倍以上、写真と重なる・はみ出す大きさ",
};

function personalitySection(picked) {
  const direction = picked.direction;
  const layout = picked.layout;
  const lines = [
    "## 個性と見せ場",
    "",
    "下限と約束事を守るだけでは、どの題材でも同じ無個性な定型になる。" +
      "個性は部品ではなく、構図・文字の大きさの振り幅・写真の扱い・余白の偏り・モチーフで作る。" +
      "次は任意の演出ではなく、必須の設計として扱う。",
    "",
  ];
  if (direction && direction.signature) {
    lines.push(
      `方向性「${direction.name}」の見せ場は次の3つ。題材に合わせて拡大・縮小し、最低1つは必ず実装する。どれを、どこに、どの大きさで入れたかを制作側で言える状態にすること。`,
      "",
    );
    direction.signature.forEach((move, index) => {
      lines.push(`${index + 1}. ${move}`);
    });
    lines.push("");
    if (direction.composition) {
      lines.push(`- 構図：${direction.composition}`);
    }
    if (direction.motif) {
      lines.push(`- モチーフ：${direction.motif}`);
    }
  } else {
    lines.push(
      "- 見せ場を最低1つ決める。画面幅を破る写真、本文の4倍以上の見出し、特大の数字、色面の帯など、題材から引いた大きな一手を置く",
      "- モチーフを題材から一つ引く。素材・場所・歴史・作り手の言葉から形や一語を取り、区切りや見出しに繰り返す",
    );
  }
  const amplitude =
    (direction && TYPE_AMPLITUDE[direction.id]) ||
    "最大の表示文字は本文の4倍以上";
  lines.push(
    `- 文字の振り幅：${amplitude}にする。見出しと本文の落差を意図的に作り、全部を同じくらいの大きさに揃えない。太さの差だけに頼らず、大きさで主役を立てる`,
    "- 余白の偏り：少なくとも一つのセクションで、余白を意図的に非対称・過大にする（左右比2:1以上、またはセクション間96px以上）。全セクションを同じ最大幅・同じ間隔で中央に揃えない",
    "- モチーフの反復：題材から引いた一つのモチーフ（線・形・数字・一語）を、見出し脇・区切り・フッターなど3箇所以上に繰り返して、そのサイトの顔にする",
  );
  if (layout && layout.breakOne) {
    lines.push(`- 骨格の崩し：${layout.breakOne}`);
  } else {
    lines.push(
      "- 骨格の崩し：ページの骨格は出発点。順序・幅・寄せのうち一つだけ意図的に崩し、下限（コントラスト・44px・フォーカス・ラベル）は崩さない",
    );
  }
  lines.push(
    "",
    "テンプレート感を生む定型は、次の形では使わない。",
    "",
    "- 全てを均等な大きさのカードグリッドに並べる",
    "- 中央寄せのヒーローにボタン2つ、を既定の形にする（題材に理由がある場合だけ）",
    "- 全セクションを同じ最大幅で中央に揃え、等間隔で積む",
    "- アイコン＋見出し＋説明文の3列を、埋め草として並べる",
    "- 題材と関係のないグラデーションのblobや波形を背景に敷く",
    "",
    "",
    "次の演出は、AI生成ページの定番として定型化している。既定では使わず、題材から必然性を一文で言える場合だけ使う。",
    "",
    "- 巨大な英字ディスプレイ文字（意味のない英単語を面として裁ち落とす形）",
    "- 輪郭だけの大きな数字（outline / stroke textのセクション番号）",
    "- 緯度経度・座標の表示（題材が場所そのものの場合を除く）",
    "- 縦書きの日本語（暖簾・看板など実在の形に由来する場合を除く）",
    "- 横に流れ続けるマーキー文字",
    "- グラデーションのblob、ガラス質カード（glassmorphism）、絵文字アイコン",
    "",
    "見せ場は一覧から選ぶものではない。題材の素材・場所・歴史・作り手の言葉から必然性を説明できるものだけを採用し、説明できない見せ場は外す。" +
      "型の見せ場候補も、題材に合わなければ使わない。",
    "",
    "禁止事項は、効果を消すためではなく、別の見せ場へ置き換えるためのもの。" +
      "禁止によって表現を一つ外したら、その分を見せ場・構図・モチーフのどれかで補い、平坦な無難さで埋めない。",
  );
  return lines.join("\n");
}

/* 動きの演出。速さの固定だけでは個性にならないため、
 * スクロール連動・視差・振り付けを見せ場として必須にする。 */
function motionDirectionSection(picked) {
  const direction = picked.direction;
  const lines = [
    "## 動きの演出",
    "",
    "動きは反応の速さだけでなく、画面の個性を作る演出として設計する。" +
      "静止画の構図だけでは定型に落ちるため、スクロール連動か操作への反応のどちらかに、題材らしい動きの見せ場を最低1つ入れる。",
    "",
  ];
  if (direction && direction.motionSignature) {
    lines.push(`方向性「${direction.name}」の動きの見せ場は次のとおり。題材に合わせて調整し、最低1つは実装する。`, "");
    direction.motionSignature.forEach((move, index) => {
      lines.push(`${index + 1}. ${move}`);
    });
    lines.push("");
  } else {
    lines.push(
      "- スクロール連動（視差・sticky場面・clip出現）か、操作への反応（押下・開閉・並び替え）のどちらかに見せ場を1つ作る",
      "- 視差を使う場合は速度比0.85〜1.05の範囲で、写真や面だけに付ける。文字と操作要素は等速に保つ",
      "",
    );
  }
  lines.push(
    "実装の守りは次のとおり。",
    "",
    "- 動かすのは transform と opacity（必要な場合だけ clip-path）に限る。width・height・top・leftなどレイアウトを起こすプロパティをアニメーションしない",
    "- スクロール連動は requestAnimationFrame で間引き、IntersectionObserver で出現を検知する。scrollイベントの中でレイアウト読み取りと書き込みを交互に行わない",
    "- 外部アニメーションライブラリに頼らず、CSSのscroll-driven animations（対応ブラウザ）とIntersectionObserver＋transformのフォールバックで組む。対応していない環境でも内容が読める・操作できる状態を保つ",
    "- prefers-reduced-motion では視差・sticky場面・clip出現・弾みを止め、即時表示か短いフェードに置き換える。動きを止めても情報と操作が欠けない形にする",
    "- 動きの完了まで操作を塞がない。アニメーション中でも次の操作を受け付ける",
  );
  return lines.join("\n");
}

/* 自己批評の反復。一発生成は平均に寄るため、手順として固定する。 */
function procedureSection() {
  return [
    "## 制作手順（自己批評と反復）",
    "",
    "一発で作って終わりにしない。初版を作ったら、次の自己批評を必ず1周行い、直した内容を報告する。",
    "",
    "1. テンプレートに見える箇所を3つ挙げる（均等グリッド、中央寄せヒーロー、定番演出、借り物の素材感など）。それぞれを、題材から引いた形へ置き換える",
    "2. 見せ場が実際に読めるか確かめる。スクロールと操作を通して、見せ場の場所・大きさ・動きが意図どおり伝わるかを見る。伝わらなければ大きくするか、外す",
    "3. 訪問者が覚えて帰る要素を1つ言えるか確かめる。言えなければ、モチーフ・写真・動きのどれか一つを強める",
    "4. 装飾を1つ外す。外しても困らない要素は、個性ではなく水増しとして削る",
    "5. 下限を再確認する。コントラスト4.5:1、タッチ領域44px、フォーカス輪郭、ラベル、prefers-reduced-motion、ネイティブ部品の正規化",
    "",
    "この1周を終えたら、もう一度だけ同じ手順を繰り返す。2周目で直した箇所も報告に含める。" +
      "素材が借り物（ストック写真・装飾写真の流用）の場合は、その限界を報告に明記し、構図と動きで補った範囲を示す。",
  ].join("\n");
}

function prioritySection() {
  return [
    "## 衝突したときの優先順位",
    "",
    "- 下限が最優先。コンセプトや型の傾向と衝突したら、下限を優先する",
    "- 次にコンセプトが優先する。型・骨格・見せ場候補・部品の既定と衝突したら、コンセプトを優先し、逸脱として記録する",
    "- 見出し書体はTypography型がDirection型より優先する",
    "- 色はColor型がDirection型の警告より優先する。Direction型の警告は、定型に落ちないための注意として読む",
    "- 動きの数値はMotion型のms値が優先する。Direction型の動きの見せ場は演出の方向として読み、Motion型の振り付け指針と衝突したらMotion型を優先する",
  ].join("\n");
}

function conventionsSection() {
  return [
    "## 約束事",
    "",
    "- ボタンを並べる場合は、プライマリーを一番左に置く",
    "- 濃い面・primary面の上では、primaryボタンが沈むため反転primary（--cl-primary-inverse地に--cl-on-primary-inverse文字、Button variant=\"inverse\"）を使う。地と文字のコントラスト4.5:1以上を保ち、差し色を地にする場合も同じ下限を守る",
    "- フォームのラベルは入力欄の上に置き、常時表示する。プレースホルダーをラベルの代わりにしない",
    "- 入力欄の高さは48px、文字は16pxを基本にする",
    "- 必須項目は「必須」の文字で示す。色や記号だけで示さない",
    "- エラーは場所・理由・直し方を示す。複数ある場合は、フォーム上部にまとめを置き、各項目へ移動できるようにする",
    "- 予約や取り消せない操作は、実行前に確認モーダルを挟む",
    "- 完了は status / alert として画面に残る形で示す。Toastは一時的な通知だけに使う",
    "- 選択中・現在地の状態は色だけで示さず、太さ・下線・チェック印など形でも示す",
    "",
    "ネイティブ部品の正規化は、デバイス・OS・ブラウザごとの差分を消すために必ず行う。" +
      "common.css を tokens.css の後、コンポーネントのCSSの前に読み込む。" +
      "部品を自前で再現する場合も、次の指定を欠かさない。",
    "",
    "- 全要素に `box-sizing: border-box`。`html` に `-webkit-text-size-adjust: 100%`（iOSの横向き拡大防止）",
    "- button / input / select / textarea は `font: inherit`、`color: inherit`、`margin: 0`、`min-width: 0`。入力欄の文字は16px以上（iOS Safariのフォーカス時拡大防止）",
    "- 文字入力系と select / textarea は `appearance: none` でOS既定の影・角丸・矢印を消し、枠線と余白は部品側で決める。selectの矢印は部品側で描き、長い選択肢は `text-overflow: ellipsis` で省略する",
    "- 日付・時刻系（date / time / datetime-local / month）は `appearance: none`、`text-align: left`、`min-width: 0` に加え、`::-webkit-datetime-edit` と `::-webkit-datetime-edit-fields-wrapper` を `padding: 0; text-align: left` にする。iOS Safariの中央寄せと固有の最小幅による崩れを防ぐためで、省略しない。標準ピッカーの印（`::-webkit-calendar-picker-indicator`）を隠す場合は、右端44pxにカレンダーアイコンのボタンを自前で置き、押すと `input.showPicker()`（使えない環境ではフォーカス）で標準ピッカーを開く。アイコンなしにしない",
    "- checkbox / radio / switch / range / color は `appearance: none` で形を自前に統一する（rangeは溝とつまみを `::-webkit-slider-thumb` と `::-moz-range-thumb` の両方で描く）。colorの見本は `::-webkit-color-swatch` と `::-moz-color-swatch` の枠線と内側余白をそろえる",
    "- 数値入力の上下ボタンと検索入力の消去ボタンは、ブラウザごとに形が違うため隠す。textareaは `resize: vertical` のみ",
    "- 無効状態は `opacity: 1` と `-webkit-text-fill-color: currentColor` で、iOS Safariが勝手に薄くするのを止める。プレースホルダーは `opacity: 1`",
    "- fieldsetは `border: 0; margin: 0; padding: 0; min-width: 0`。img / svg は `display: block; max-width: 100%`",
    "- ピッカーのポップアップ、スクロールバー、書体の描画はOS標準のまま残る。そろえるのは寸法・色・文字の寄せ方までで、ポップアップ自体は自前実装しない",
  ].join("\n");
}

function imagesSection() {
  return [
    "## 画像",
    "",
    "- カードの画像は16:9を基本にする。ヒーロー画像は横長の比率（16:9〜21:9）を基本にし、題材が主役の場合は大きく見せる",
    "- 写真素材が無い場合は、色面とタイポグラフィで構成する。型が許す場合を除き、グラデーションで誤魔化さない",
    "- 写真の上に文字を重ねない。重ねる必要がある場合は、スクリムを敷いてコントラスト4.5:1以上を確保する例外として扱う",
    "- 代替テキストは、画像が伝える内容を書く。装飾だけの画像は空の代替テキストにする",
  ].join("\n");
}

function layoutSkeletonSection() {
  return [
    "## レイアウトの骨格",
    "",
    "- 最大幅は、コンテンツ1200px、読み物720pxを基本にする。ただし写真・色面・大きな見出しは、この幅を破ってよい。破る場所が個性になる",
    "- ブレークポイントは768px / 992px / 1200px / 1400px。768px未満はスマートフォン、992px以上でタブレット横・小さいノートPC、1200px以上でデスクトップとして組む",
    "- 画面の縁の余白は、スマートフォンで16px、768px以上で24px以上を確保する",
    "- セクション間は spacing の section トークン（clamp(48px, 6vw, 64px)）を基本にする",
  ].join("\n");
}

function handoffSection() {
  return [
    "## 渡し方",
    "",
    "このDESIGN.mdは、tokens.css、common.css（ネイティブ部品の正規化）とコンポーネントのコード（src/v4/components）と一緒に渡す。" +
      "DESIGN.mdはコンセプトと下限と約束事を固定し、common.cssはデバイス・OS・ブラウザごとの差分を消し、コンポーネントは正確な寸法と振る舞いを提供する。" +
      "素材（写真・文章・実績）も一緒に渡す。素材が無い場合は、その限界を制作側が報告する。",
  ].join("\n");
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
    "## 型は補助の語彙（型は出発点）",
    "",
    "型は任意の補助語彙であり、処方ではない。コンセプトを言葉にする手がかりとして参照し、" +
      "合わなければ使わない。組み合わせを変えても、型からはみ出す判断をしてもよい。" +
      "型の組み合わせを超えた表現を禁じない。外れた判断は逸脱の記録に残す。",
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
    conceptSection(opts),
    orderSection(),
  ];
  const pickedList = CATEGORIES.map((category) => picked[category.id]).filter(Boolean);
  if (pickedList.length > 0) {
    sections.push(
      [
        "## 型（補助・任意）",
        "",
        "次の型は、コンセプトを言葉にするための補助語彙として選ばれたもの。" +
          "処方ではないため、コンセプトと衝突する部分は使わず、逸脱として記録する。" +
          "型に無い組み合わせも、型を使わない判断も禁じない。",
      ].join("\n"),
    );
    for (const type of pickedList) {
      sections.push(typeSection(type));
    }
  }
  sections.push(personalitySection(picked));
  sections.push(motionDirectionSection(picked));
  sections.push(prioritySection());
  sections.push(floorSection());
  sections.push(conventionsSection());
  sections.push(imagesSection());
  sections.push(layoutSkeletonSection());
  sections.push(componentsSection(picked));
  sections.push(dontsSection(picked));
  sections.push(startingPointSection());
  sections.push(procedureSection());
  sections.push(deviationSection());
  sections.push(handoffSection());

  return `${sections.join("\n\n")}\n`;
}
