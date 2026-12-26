/*
 * zatty Design System v4 — Catalog の型データ
 *
 * 対象は操作画面・プロダクトUIである。型は画面のトーンと種別を
 * 言葉にする補助語彙であり、部品・トークン・状態の一貫性を
 * 上書きしない。下限（コントラスト4.5:1、タッチ領域44px、
 * フォーカス輪郭、prefers-reduced-motion、ページ全体の横スクロール禁止）は
 * どの型でも下回らない。
 *
 * primary は tokens.css の役割トークンへ差し替える色の組であり、
 * onPrimary と primary のコントラストは全て4.5:1以上に保つ。
 */

export const CATEGORIES = [
  { id: "direction", label: "Direction" },
  { id: "layout", label: "Layout" },
  { id: "color", label: "Color" },
  { id: "typography", label: "Typography" },
  { id: "motion", label: "Motion" },
];

const FONT_SANS =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';
const FONT_DISPLAY =
  '"Archivo", "Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';
const FONT_MONO =
  "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

export const TYPES = [
  {
    id: "calm-precise",
    category: "direction",
    name: "静かで正確",
    direction: "余白と整列で迷いを減らす。通知や警告が埋もれない、落ち着いた操作画面のトーン。",
    suitable: "医療・公共・金融・業務管理など、正確さと安心感が要る画面。",
    tendencies: {
      color: "主役色はprimaryと状態色に絞り、地と面は中立に保つ。選択中・警告・エラーは意味のある場所だけに使う。",
      typography: "見出し・本文・ラベルの階層を全画面でそろえ、数字はtabular-numsで桁を揃える。",
      spacing: "密度は画面種別で決め、同じ役割の余白はトークンで統一する。狭い画面でもタッチ領域44pxを守る。",
      motion: "反応150ms、開閉250msを基本にし、結果の表示を待たせない。"
    },
    donts: [
      "画面ごとに部品の形や色を作り直さない",
      "装飾のために状態色を増やさない",
      "ページ全体を横スクロールさせない"
    ],
    statePoints: [
      "通常・ホバー・押下・フォーカス・無効・選択中を全画面で同じ見た目にする",
      "読み込み中・空・エラー・完了の状態を代表画面で必ず用意する",
      "主操作は1画面1つに絞り、プライマリーは一番左に置く"
    ],
    density: "一覧・管理は高密度、入力・確認は中密度を基本とし、画面種別ごとに固定する。",
    primary: {
      primary: "#33566e",
      hover: "#29465a",
      active: "#1e3547",
      onPrimary: "#ffffff",
      soft: "#e8eef2",
      softHover: "#dbe5ec",
      softActive: "#c9d8e2"
    },
    suggestedComponents: [
      "Header",
      "Navigation",
      "Table",
      "Form",
      "Alert",
      "Breadcrumb"
    ]
  },
  {
    id: "warm-friendly",
    category: "direction",
    name: "温かく親しみやすい",
    direction: "角の丸みと柔らかい色で近づきやすくし、入力の心理的負担を下げるトーン。",
    suitable: "予約、子育て、地域サービス、初心者が多い画面。",
    tendencies: {
      color: "主役色はprimaryと状態色に絞り、地と面は中立に保つ。選択中・警告・エラーは意味のある場所だけに使う。",
      typography: "見出し・本文・ラベルの階層を全画面でそろえ、数字はtabular-numsで桁を揃える。",
      spacing: "密度は画面種別で決め、同じ役割の余白はトークンで統一する。狭い画面でもタッチ領域44pxを守る。",
      motion: "反応150ms、開閉250msを基本にし、結果の表示を待たせない。"
    },
    donts: [
      "画面ごとに部品の形や色を作り直さない",
      "装飾のために状態色を増やさない",
      "ページ全体を横スクロールさせない"
    ],
    statePoints: [
      "通常・ホバー・押下・フォーカス・無効・選択中を全画面で同じ見た目にする",
      "読み込み中・空・エラー・完了の状態を代表画面で必ず用意する",
      "主操作は1画面1つに絞り、プライマリーは一番左に置く"
    ],
    density: "一覧・管理は高密度、入力・確認は中密度を基本とし、画面種別ごとに固定する。",
    primary: {
      primary: "#7a4a21",
      hover: "#633c1a",
      active: "#4d2f14",
      onPrimary: "#ffffff",
      soft: "#f4ead9",
      softHover: "#eddfc6",
      softActive: "#e2cfa9"
    },
    suggestedComponents: [
      "Card",
      "Button",
      "Form",
      "Toast",
      "EmptyState",
      "Avatar"
    ]
  },
  {
    id: "sharp-business",
    category: "direction",
    name: "凛とした業務",
    direction: "線と整列と密度で切る。比較と反復操作の速さを優先するトーン。",
    suitable: "管理画面、BtoB、士業・金融の業務ツール。",
    tendencies: {
      color: "主役色はprimaryと状態色に絞り、地と面は中立に保つ。選択中・警告・エラーは意味のある場所だけに使う。",
      typography: "見出し・本文・ラベルの階層を全画面でそろえ、数字はtabular-numsで桁を揃える。",
      spacing: "密度は画面種別で決め、同じ役割の余白はトークンで統一する。狭い画面でもタッチ領域44pxを守る。",
      motion: "反応150ms、開閉250msを基本にし、結果の表示を待たせない。"
    },
    donts: [
      "画面ごとに部品の形や色を作り直さない",
      "装飾のために状態色を増やさない",
      "ページ全体を横スクロールさせない"
    ],
    statePoints: [
      "通常・ホバー・押下・フォーカス・無効・選択中を全画面で同じ見た目にする",
      "読み込み中・空・エラー・完了の状態を代表画面で必ず用意する",
      "主操作は1画面1つに絞り、プライマリーは一番左に置く"
    ],
    density: "一覧・管理は高密度、入力・確認は中密度を基本とし、画面種別ごとに固定する。",
    primary: {
      primary: "#2e3a45",
      hover: "#232d36",
      active: "#171f27",
      onPrimary: "#ffffff",
      soft: "#e9edf0",
      softHover: "#dde4e9",
      softActive: "#ccd6de"
    },
    suggestedComponents: [
      "Navigation",
      "Table",
      "Breadcrumb",
      "Pagination",
      "Button",
      "Tabs"
    ]
  },
  {
    id: "bright-energetic",
    category: "direction",
    name: "明るく元気",
    direction: "主役色と大きな反応で、完了や達成が分かりやすいトーン。",
    suitable: "学習、イベント申込、若い利用者が多いサービス。",
    tendencies: {
      color: "主役色はprimaryと状態色に絞り、地と面は中立に保つ。選択中・警告・エラーは意味のある場所だけに使う。",
      typography: "見出し・本文・ラベルの階層を全画面でそろえ、数字はtabular-numsで桁を揃える。",
      spacing: "密度は画面種別で決め、同じ役割の余白はトークンで統一する。狭い画面でもタッチ領域44pxを守る。",
      motion: "反応150ms、開閉250msを基本にし、結果の表示を待たせない。"
    },
    donts: [
      "画面ごとに部品の形や色を作り直さない",
      "装飾のために状態色を増やさない",
      "ページ全体を横スクロールさせない"
    ],
    statePoints: [
      "通常・ホバー・押下・フォーカス・無効・選択中を全画面で同じ見た目にする",
      "読み込み中・空・エラー・完了の状態を代表画面で必ず用意する",
      "主操作は1画面1つに絞り、プライマリーは一番左に置く"
    ],
    density: "一覧・管理は高密度、入力・確認は中密度を基本とし、画面種別ごとに固定する。",
    primary: {
      primary: "#c93a5e",
      hover: "#ad2f4f",
      active: "#8f2741",
      onPrimary: "#ffffff",
      soft: "#fae8ed",
      softHover: "#f6d8e0",
      softActive: "#f0c2cf"
    },
    suggestedComponents: [
      "Button",
      "Badge",
      "Tag",
      "Card",
      "Toast",
      "Tabs"
    ]
  },
  {
    id: "trustworthy-formal",
    category: "direction",
    name: "重厚で信頼",
    direction: "深い色と控えめな動きで、重要な手続きにふさわしい格を保つトーン。",
    suitable: "金融手続き、契約、医療・法務の重要操作。",
    tendencies: {
      color: "主役色はprimaryと状態色に絞り、地と面は中立に保つ。選択中・警告・エラーは意味のある場所だけに使う。",
      typography: "見出し・本文・ラベルの階層を全画面でそろえ、数字はtabular-numsで桁を揃える。",
      spacing: "密度は画面種別で決め、同じ役割の余白はトークンで統一する。狭い画面でもタッチ領域44pxを守る。",
      motion: "反応150ms、開閉250msを基本にし、結果の表示を待たせない。"
    },
    donts: [
      "画面ごとに部品の形や色を作り直さない",
      "装飾のために状態色を増やさない",
      "ページ全体を横スクロールさせない"
    ],
    statePoints: [
      "通常・ホバー・押下・フォーカス・無効・選択中を全画面で同じ見た目にする",
      "読み込み中・空・エラー・完了の状態を代表画面で必ず用意する",
      "主操作は1画面1つに絞り、プライマリーは一番左に置く"
    ],
    density: "一覧・管理は高密度、入力・確認は中密度を基本とし、画面種別ごとに固定する。",
    primary: {
      primary: "#5e2434",
      hover: "#4c1c2a",
      active: "#3a1520",
      onPrimary: "#ffffff",
      soft: "#f2e7ea",
      softHover: "#e9d8de",
      softActive: "#ddc3cc"
    },
    suggestedComponents: [
      "Header",
      "Form",
      "Modal",
      "Alert",
      "Button",
      "List"
    ]
  },
  {
    id: "natural-calm",
    category: "direction",
    name: "自然で穏やか",
    direction: "緑と生成りを支えに、長時間使っても疲れにくい穏やかなトーン。",
    suitable: "健康、園芸、環境、日常的に開く生活系アプリ。",
    tendencies: {
      color: "主役色はprimaryと状態色に絞り、地と面は中立に保つ。選択中・警告・エラーは意味のある場所だけに使う。",
      typography: "見出し・本文・ラベルの階層を全画面でそろえ、数字はtabular-numsで桁を揃える。",
      spacing: "密度は画面種別で決め、同じ役割の余白はトークンで統一する。狭い画面でもタッチ領域44pxを守る。",
      motion: "反応150ms、開閉250msを基本にし、結果の表示を待たせない。"
    },
    donts: [
      "画面ごとに部品の形や色を作り直さない",
      "装飾のために状態色を増やさない",
      "ページ全体を横スクロールさせない"
    ],
    statePoints: [
      "通常・ホバー・押下・フォーカス・無効・選択中を全画面で同じ見た目にする",
      "読み込み中・空・エラー・完了の状態を代表画面で必ず用意する",
      "主操作は1画面1つに絞り、プライマリーは一番左に置く"
    ],
    density: "一覧・管理は高密度、入力・確認は中密度を基本とし、画面種別ごとに固定する。",
    primary: {
      primary: "#3d6b35",
      hover: "#32582c",
      active: "#274522",
      onPrimary: "#ffffff",
      soft: "#e9f1e6",
      softHover: "#dbe8d6",
      softActive: "#c8dbc0"
    },
    suggestedComponents: [
      "Card",
      "Header",
      "Button",
      "Tag",
      "EmptyState",
      "List"
    ]
  },
  {
    id: "dashboard",
    category: "layout",
    name: "ダッシュボード",
    direction: "全体の状態と次にやることを一目で示し、各作業へ短く送る画面。",
    suitable: "予約管理、売上・在庫、タスクの全体把握。",
    tendencies: {
      spacing: "画面の縁はスマートフォン16px以上。狭い画面では1列に積み、横並びを無理に維持しない。",
      typography: "画面名、セクション見出し、ラベル、本文の階層を固定し、数字は桁を揃える。",
      motion: "絞り込み・並び替え・保存の結果は即時に示し、演出で待たせない。"
    },
    donts: [
      "ページ全体を横スクロールさせない。表など横に長い要素は、その要素の中だけを横スクロールさせる",
      "空・読み込み中・エラー・権限なしの状態を白紙にしない",
      "破壊操作を通常操作と同じ見た目・場所に置かない"
    ],
    primary: null,
    skeleton: [
      "Header / Navigation",
      "集計カード（Card・Badge）",
      "要対応リスト（List・Alert）",
      "主要操作（Button）"
    ],
    responsiveRule: "スマートフォンではページ全体の横スクロールを禁止する。表は内部だけ横スクロールさせ、グリッドとフレックスの子にはmin-width: 0を与え、固定幅はmax-width: 100%で上限にする。",
    suggestedComponents: [
      "Navigation",
      "Card",
      "Badge",
      "List",
      "Alert",
      "Button"
    ]
  },
  {
    id: "admin-list",
    category: "layout",
    name: "管理・一覧",
    direction: "探して、比べて、操作する。検索・絞り込み・並び替えと一括操作が主役の画面。",
    suitable: "顧客・商品・予約・申請の一覧管理。",
    tendencies: {
      spacing: "画面の縁はスマートフォン16px以上。狭い画面では1列に積み、横並びを無理に維持しない。",
      typography: "画面名、セクション見出し、ラベル、本文の階層を固定し、数字は桁を揃える。",
      motion: "絞り込み・並び替え・保存の結果は即時に示し、演出で待たせない。"
    },
    donts: [
      "ページ全体を横スクロールさせない。表など横に長い要素は、その要素の中だけを横スクロールさせる",
      "空・読み込み中・エラー・権限なしの状態を白紙にしない",
      "破壊操作を通常操作と同じ見た目・場所に置かない"
    ],
    primary: null,
    skeleton: [
      "検索・絞り込み（InputText・InputSelect・InputCheckbox）",
      "一覧（Table、状態はBadge）",
      "Pagination",
      "詳細はDrawer、破壊操作はModalで確認"
    ],
    responsiveRule: "スマートフォンではページ全体の横スクロールを禁止する。表は内部だけ横スクロールさせ、グリッドとフレックスの子にはmin-width: 0を与え、固定幅はmax-width: 100%で上限にする。",
    suggestedComponents: [
      "Table",
      "InputText",
      "InputSelect",
      "Pagination",
      "Badge",
      "Drawer",
      "Modal",
      "EmptyState"
    ]
  },
  {
    id: "form-flow",
    category: "layout",
    name: "フォーム・手続き",
    direction: "入力、確認、完了の順序を迷わせず、エラーから戻れる手続き画面。",
    suitable: "予約、申込、登録、設定変更。",
    tendencies: {
      spacing: "画面の縁はスマートフォン16px以上。狭い画面では1列に積み、横並びを無理に維持しない。",
      typography: "画面名、セクション見出し、ラベル、本文の階層を固定し、数字は桁を揃える。",
      motion: "絞り込み・並び替え・保存の結果は即時に示し、演出で待たせない。"
    },
    donts: [
      "ページ全体を横スクロールさせない。表など横に長い要素は、その要素の中だけを横スクロールさせる",
      "空・読み込み中・エラー・権限なしの状態を白紙にしない",
      "破壊操作を通常操作と同じ見た目・場所に置かない"
    ],
    primary: null,
    skeleton: [
      "現在位置（Breadcrumb・Tabs）",
      "入力（Form・Input各部品）",
      "エラーまとめと項目別エラー（Alert）",
      "確認Modal、完了表示、Toast"
    ],
    responsiveRule: "スマートフォンではページ全体の横スクロールを禁止する。表は内部だけ横スクロールさせ、グリッドとフレックスの子にはmin-width: 0を与え、固定幅はmax-width: 100%で上限にする。",
    suggestedComponents: [
      "Form",
      "InputText",
      "InputSelect",
      "InputDate",
      "Alert",
      "Modal",
      "Toast",
      "Breadcrumb"
    ]
  },
  {
    id: "detail",
    category: "layout",
    name: "詳細",
    direction: "1件の情報と履歴と操作をまとめ、編集や状態変更へ進める画面。",
    suitable: "顧客詳細、注文詳細、案件詳細。",
    tendencies: {
      spacing: "画面の縁はスマートフォン16px以上。狭い画面では1列に積み、横並びを無理に維持しない。",
      typography: "画面名、セクション見出し、ラベル、本文の階層を固定し、数字は桁を揃える。",
      motion: "絞り込み・並び替え・保存の結果は即時に示し、演出で待たせない。"
    },
    donts: [
      "ページ全体を横スクロールさせない。表など横に長い要素は、その要素の中だけを横スクロールさせる",
      "空・読み込み中・エラー・権限なしの状態を白紙にしない",
      "破壊操作を通常操作と同じ見た目・場所に置かない"
    ],
    primary: null,
    skeleton: [
      "見出しと状態（Badge）",
      "属性（List・Table）",
      "履歴（List・Tabs）",
      "編集Drawer、削除確認Modal"
    ],
    responsiveRule: "スマートフォンではページ全体の横スクロールを禁止する。表は内部だけ横スクロールさせ、グリッドとフレックスの子にはmin-width: 0を与え、固定幅はmax-width: 100%で上限にする。",
    suggestedComponents: [
      "Breadcrumb",
      "Badge",
      "List",
      "Tabs",
      "Drawer",
      "Modal",
      "Button"
    ]
  },
  {
    id: "settings",
    category: "layout",
    name: "設定",
    direction: "分類ごとに項目を探し、変更の影響と保存結果が分かる画面。",
    suitable: "アカウント、通知、権限、表示設定。",
    tendencies: {
      spacing: "画面の縁はスマートフォン16px以上。狭い画面では1列に積み、横並びを無理に維持しない。",
      typography: "画面名、セクション見出し、ラベル、本文の階層を固定し、数字は桁を揃える。",
      motion: "絞り込み・並び替え・保存の結果は即時に示し、演出で待たせない。"
    },
    donts: [
      "ページ全体を横スクロールさせない。表など横に長い要素は、その要素の中だけを横スクロールさせる",
      "空・読み込み中・エラー・権限なしの状態を白紙にしない",
      "破壊操作を通常操作と同じ見た目・場所に置かない"
    ],
    primary: null,
    skeleton: [
      "分類ナビゲーション（Navigation・Tabs）",
      "設定項目（InputSwitch・InputSelect・InputRadio）",
      "保存・取消（Button、プライマリーは左）",
      "結果のAlert・Toast"
    ],
    responsiveRule: "スマートフォンではページ全体の横スクロールを禁止する。表は内部だけ横スクロールさせ、グリッドとフレックスの子にはmin-width: 0を与え、固定幅はmax-width: 100%で上限にする。",
    suggestedComponents: [
      "Navigation",
      "Tabs",
      "InputSwitch",
      "InputSelect",
      "InputRadio",
      "Alert",
      "Toast",
      "Button"
    ]
  },
  {
    id: "indigo-white",
    category: "color",
    name: "藍と白",
    direction: "深い藍と白の二色で切る。清涼さと信頼を、色数を増やさずに作る配色。",
    suitable: "医療・教育・公共寄りの操作画面、凛とした業務トーン。",
    tendencies: {
      color: "primaryは主操作と選択状態、地と面は背景とカード、状態色は成功・警告・エラーだけに使う。"
    },
    donts: [
      "淡い面の上に白文字や淡い文字を置かない。コントラスト4.5:1を下回らない",
      "状態を色だけで示さず、文字や形でも示す",
      "画面ごとにprimaryを変えない"
    ],
    primary: {
      primary: "#1e4a7a",
      hover: "#173a61",
      active: "#102c4a",
      onPrimary: "#ffffff",
      soft: "#e6edf5",
      softHover: "#d8e3ef",
      softActive: "#c4d5e7"
    },
    surface: {
      background: "#ffffff",
      surface: "#f4f7fa",
      textPrimary: "#1c2733",
      textSecondary: "#4d5b68",
      border: "#d3dde6",
      accent: "#8a5a2b"
    },
    suggestedComponents: [
      "Button",
      "Link",
      "Header",
      "Badge",
      "Tabs"
    ]
  },
  {
    id: "tea-ecru",
    category: "color",
    name: "茶と生成り",
    direction: "生成りの地に茶と墨色。温かさを保ちながら、文字の濃さで読みやすさを守る配色。",
    suitable: "予約、地域サービス、温かく親しみやすいトーン。",
    tendencies: {
      color: "primaryは主操作と選択状態、地と面は背景とカード、状態色は成功・警告・エラーだけに使う。"
    },
    donts: [
      "淡い面の上に白文字や淡い文字を置かない。コントラスト4.5:1を下回らない",
      "状態を色だけで示さず、文字や形でも示す",
      "画面ごとにprimaryを変えない"
    ],
    primary: {
      primary: "#6b4423",
      hover: "#57371c",
      active: "#432b15",
      onPrimary: "#ffffff",
      soft: "#f3ead9",
      softHover: "#ecdfc6",
      softActive: "#e0cda6"
    },
    surface: {
      background: "#faf6ee",
      surface: "#fffdf8",
      textPrimary: "#2b2620",
      textSecondary: "#5d5347",
      border: "#e0d5c0",
      accent: "#3f5a3a"
    },
    suggestedComponents: [
      "Button",
      "Link",
      "Header",
      "Badge",
      "Tabs"
    ]
  },
  {
    id: "green-earth",
    category: "color",
    name: "緑と土",
    direction: "深い緑を主役に、土色は支えに回す。長時間の利用でも疲れにくい配色。",
    suitable: "健康、園芸、環境、自然で穏やかなトーン。",
    tendencies: {
      color: "primaryは主操作と選択状態、地と面は背景とカード、状態色は成功・警告・エラーだけに使う。"
    },
    donts: [
      "淡い面の上に白文字や淡い文字を置かない。コントラスト4.5:1を下回らない",
      "状態を色だけで示さず、文字や形でも示す",
      "画面ごとにprimaryを変えない"
    ],
    primary: {
      primary: "#2f5d33",
      hover: "#264c2a",
      active: "#1c3a20",
      onPrimary: "#ffffff",
      soft: "#e6efe2",
      softHover: "#d8e6d2",
      softActive: "#c3d9ba"
    },
    surface: {
      background: "#f7f5ee",
      surface: "#ffffff",
      textPrimary: "#232b22",
      textSecondary: "#52604f",
      border: "#d8ddcb",
      accent: "#8a5a2b"
    },
    suggestedComponents: [
      "Button",
      "Link",
      "Header",
      "Badge",
      "Tabs"
    ]
  },
  {
    id: "black-gold",
    category: "color",
    name: "黒と淡金",
    direction: "黒を主役に、淡金は文字と線だけに使う。重要手続きに格を持たせる配色。",
    suitable: "契約、金融、重厚で信頼のトーン。",
    tendencies: {
      color: "primaryは主操作と選択状態、地と面は背景とカード、状態色は成功・警告・エラーだけに使う。"
    },
    donts: [
      "淡い面の上に白文字や淡い文字を置かない。コントラスト4.5:1を下回らない",
      "状態を色だけで示さず、文字や形でも示す",
      "画面ごとにprimaryを変えない"
    ],
    primary: {
      primary: "#1a1a1a",
      hover: "#2b2b2b",
      active: "#000000",
      onPrimary: "#e3c878",
      soft: "#f4ecd8",
      softHover: "#ede0c0",
      softActive: "#e3d0a0"
    },
    surface: {
      background: "#faf8f2",
      surface: "#ffffff",
      textPrimary: "#1a1a1a",
      textSecondary: "#5a5548",
      border: "#ddd5c0",
      accent: "#7d641c"
    },
    suggestedComponents: [
      "Button",
      "Link",
      "Header",
      "Badge",
      "Tabs"
    ]
  },
  {
    id: "soft-pastel",
    category: "color",
    name: "淡いパステル",
    direction: "淡い色の面に濃い色の文字。淡さは面で見せ、読む文字は濃さで守る配色。",
    suitable: "育児、美容、やわらかい世界観の操作画面。",
    tendencies: {
      color: "primaryは主操作と選択状態、地と面は背景とカード、状態色は成功・警告・エラーだけに使う。"
    },
    donts: [
      "淡い面の上に白文字や淡い文字を置かない。コントラスト4.5:1を下回らない",
      "状態を色だけで示さず、文字や形でも示す",
      "画面ごとにprimaryを変えない"
    ],
    primary: {
      primary: "#f2c4ce",
      hover: "#eaaebd",
      active: "#e298ab",
      onPrimary: "#4a1f2e",
      soft: "#fdf0f3",
      softHover: "#fae2e8",
      softActive: "#f5cfd9"
    },
    surface: {
      background: "#fffafb",
      surface: "#ffffff",
      textPrimary: "#3d2430",
      textSecondary: "#6b4a58",
      border: "#ecd3da",
      accent: "#7a4a6b"
    },
    suggestedComponents: [
      "Button",
      "Link",
      "Header",
      "Badge",
      "Tabs"
    ]
  },
  {
    id: "standard-ui",
    category: "typography",
    name: "標準UI文字",
    direction: "見出しも本文もゴシックでそろえ、大きさ・太さ・濃淡だけで階層を作る。",
    suitable: "ほとんどの操作画面の既定。",
    tendencies: {
      typography: "本文は16px前後を基準にし、最小12px、行間1.5以上。入力欄の文字は16px以上。数字はtabular-numsで桁を揃える。",
      spacing: "見出しの上は広く、下は狭くという規則を全画面で守る。"
    },
    donts: [
      "明朝や装飾書体を操作画面の既定にしない。明示の指定か逸脱の記録がある場合だけ使う",
      "小さい文字に薄い色を重ねて読めなくしない",
      "画面ごとに書体や階層を作り直さない"
    ],
    primary: null,
    fonts: {
      heading: FONT_DISPLAY,
      body: FONT_SANS,
      mono: FONT_MONO
    },
    suggestedComponents: [
      "Header",
      "Navigation",
      "Button",
      "Table",
      "Form"
    ]
  },
  {
    id: "large-numerals",
    category: "typography",
    name: "大きな数値",
    direction: "集計や金額などの重要な数字だけを大きくし、単位とラベルは小さく添える。",
    suitable: "ダッシュボード、会計、在庫の集計。",
    tendencies: {
      typography: "本文は16px前後を基準にし、最小12px、行間1.5以上。入力欄の文字は16px以上。数字はtabular-numsで桁を揃える。",
      spacing: "見出しの上は広く、下は狭くという規則を全画面で守る。"
    },
    donts: [
      "明朝や装飾書体を操作画面の既定にしない。明示の指定か逸脱の記録がある場合だけ使う",
      "小さい文字に薄い色を重ねて読めなくしない",
      "画面ごとに書体や階層を作り直さない"
    ],
    primary: null,
    fonts: {
      heading: FONT_DISPLAY,
      body: FONT_SANS,
      mono: FONT_MONO
    },
    suggestedComponents: [
      "Header",
      "Navigation",
      "Button",
      "Table",
      "Form"
    ]
  },
  {
    id: "mono-accent",
    category: "typography",
    name: "等幅アクセント",
    direction: "数字・日時・コード・小さなラベルに等幅を効かせ、記録と正確さを示す。",
    suitable: "管理・一覧、技術系、記録や計測が題材の画面。",
    tendencies: {
      typography: "本文は16px前後を基準にし、最小12px、行間1.5以上。入力欄の文字は16px以上。数字はtabular-numsで桁を揃える。",
      spacing: "見出しの上は広く、下は狭くという規則を全画面で守る。"
    },
    donts: [
      "明朝や装飾書体を操作画面の既定にしない。明示の指定か逸脱の記録がある場合だけ使う",
      "小さい文字に薄い色を重ねて読めなくしない",
      "画面ごとに書体や階層を作り直さない"
    ],
    primary: null,
    fonts: {
      heading: FONT_MONO,
      body: FONT_SANS,
      mono: FONT_MONO
    },
    suggestedComponents: [
      "Header",
      "Navigation",
      "Button",
      "Table",
      "Form"
    ]
  },
  {
    id: "dense-ui",
    category: "typography",
    name: "高密度文字",
    direction: "文字と余白を詰めて一度に比べられる量を増やす。ただし下限は守る。",
    suitable: "管理・一覧、設定、反復操作が多い業務画面。",
    tendencies: {
      typography: "本文は16px前後を基準にし、最小12px、行間1.5以上。入力欄の文字は16px以上。数字はtabular-numsで桁を揃える。",
      spacing: "見出しの上は広く、下は狭くという規則を全画面で守る。"
    },
    donts: [
      "明朝や装飾書体を操作画面の既定にしない。明示の指定か逸脱の記録がある場合だけ使う",
      "小さい文字に薄い色を重ねて読めなくしない",
      "画面ごとに書体や階層を作り直さない"
    ],
    primary: null,
    fonts: {
      heading: FONT_SANS,
      body: FONT_SANS,
      mono: FONT_MONO
    },
    suggestedComponents: [
      "Header",
      "Navigation",
      "Button",
      "Table",
      "Form"
    ]
  },
  {
    id: "quiet-fade",
    category: "motion",
    name: "静かなフェード",
    direction: "現れて、消える。それだけ。透明度の変化で状態を示す動き。",
    suitable: "正確さと静けさが要る画面。",
    tendencies: {
      motion: "反応150ms、切り替え250ms、モーダル400ms、画面遷移600ms。動かすのはtransformとopacityを基本とする。"
    },
    donts: [
      "装飾のための常時アニメーションを足さない",
      "アニメーション完了まで操作を受け付けない待ちを作らない",
      "エラーや削除の場面を弾ませない"
    ],
    primary: null,
    motion: {
      response: 150,
      toggle: 250,
      modal: 400,
      transition: 600,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)"
    },
    stateMotion: [
      "開閉・選択・保存など、状態が変わった場所だけを動かす",
      "読み込み中はLoadingで示し、結果は即座に表示する",
      "prefers-reduced-motionでは移動を止め、即時か短いフェードに置き換える"
    ],
    suggestedComponents: [
      "Modal",
      "Toast",
      "Accordion",
      "Tabs",
      "Loading"
    ]
  },
  {
    id: "smooth-move",
    category: "motion",
    name: "滑らかな移動",
    direction: "要素がどこから来てどこへ行ったかが分かる、滑らかな移動の動き。",
    suitable: "状態変化を追わせたい画面。",
    tendencies: {
      motion: "反応150ms、切り替え400ms、モーダル400ms、画面遷移600ms。動かすのはtransformとopacityを基本とする。"
    },
    donts: [
      "装飾のための常時アニメーションを足さない",
      "アニメーション完了まで操作を受け付けない待ちを作らない",
      "エラーや削除の場面を弾ませない"
    ],
    primary: null,
    motion: {
      response: 150,
      toggle: 400,
      modal: 400,
      transition: 600,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)"
    },
    stateMotion: [
      "開閉・選択・保存など、状態が変わった場所だけを動かす",
      "読み込み中はLoadingで示し、結果は即座に表示する",
      "prefers-reduced-motionでは移動を止め、即時か短いフェードに置き換える"
    ],
    suggestedComponents: [
      "Modal",
      "Toast",
      "Accordion",
      "Tabs",
      "Loading"
    ]
  },
  {
    id: "bouncy-response",
    category: "motion",
    name: "弾む反応",
    direction: "押したら少しだけ弾む。完了や達成の反応に限って使う動き。",
    suitable: "明るく元気なトーンの完了・達成場面。",
    tendencies: {
      motion: "反応150ms、切り替え250ms、モーダル400ms、画面遷移400ms。動かすのはtransformとopacityを基本とする。"
    },
    donts: [
      "装飾のための常時アニメーションを足さない",
      "アニメーション完了まで操作を受け付けない待ちを作らない",
      "エラーや削除の場面を弾ませない"
    ],
    primary: null,
    motion: {
      response: 150,
      toggle: 250,
      modal: 400,
      transition: 400,
      easing: "cubic-bezier(0.34, 1.56, 0.64, 1)"
    },
    stateMotion: [
      "開閉・選択・保存など、状態が変わった場所だけを動かす",
      "読み込み中はLoadingで示し、結果は即座に表示する",
      "prefers-reduced-motionでは移動を止め、即時か短いフェードに置き換える"
    ],
    suggestedComponents: [
      "Modal",
      "Toast",
      "Accordion",
      "Tabs",
      "Loading"
    ]
  },
  {
    id: "almost-still",
    category: "motion",
    name: "ほぼ動かない",
    direction: "動きは最小限。状態変化は即座に示し、待たせない動き。",
    suitable: "管理・一覧、公共・医療寄り、速度が要る画面。",
    tendencies: {
      motion: "反応150ms、切り替え150ms、モーダル250ms、画面遷移250ms。動かすのはtransformとopacityを基本とする。"
    },
    donts: [
      "装飾のための常時アニメーションを足さない",
      "アニメーション完了まで操作を受け付けない待ちを作らない",
      "エラーや削除の場面を弾ませない"
    ],
    primary: null,
    motion: {
      response: 150,
      toggle: 150,
      modal: 250,
      transition: 250,
      easing: "cubic-bezier(0, 0, 0.2, 1)"
    },
    stateMotion: [
      "開閉・選択・保存など、状態が変わった場所だけを動かす",
      "読み込み中はLoadingで示し、結果は即座に表示する",
      "prefers-reduced-motionでは移動を止め、即時か短いフェードに置き換える"
    ],
    suggestedComponents: [
      "Modal",
      "Toast",
      "Accordion",
      "Tabs",
      "Loading"
    ]
  }
];

export function getType(id) {
  return TYPES.find((type) => type.id === id);
}
