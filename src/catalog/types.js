// Design catalog types. Each entry carries a DESIGN.md fragment:
// prose for humans/AI plus YAML-able tokens.
export const CATEGORIES = [
  { id: "guidelines", label: "Guidelines", ja: "ガイドライン" },
  { id: "direction", label: "Direction", ja: "見た目の方向" },
  { id: "layout", label: "Layout", ja: "レイアウト型" },
  { id: "color", label: "Color", ja: "配色" },
  { id: "typography", label: "Typography", ja: "文字" },
  { id: "motion", label: "Motion", ja: "動き" },
  { id: "components", label: "Components", ja: "部品の型" },
];

export const TYPES = [
  {
    "id": "minimal",
    "category": "direction",
    "name": "ミニマル",
    "summary": "余白と文字だけで成立させる、削ぎ落とした方向。",
    "useFor": [
      "SaaS",
      "ポートフォリオ",
      "ドキュメント"
    ],
    "avoidFor": [
      "情報量の多いEC",
      "賑やかなイベント"
    ],
    "goodWith": [
      "editorial-type",
      "mono-blue"
    ],
    "badWith": [
      "brutalist",
      "pop"
    ],
    "prose": "装飾を足す前に余白と文字の階層で解く。色は1色だけ主役にし、残りは無彩色に徹する。要素は少なく、1画面1メッセージ。",
    "tokens": {
      "colors": {
        "primary": "#111111",
        "accent": "#2563eb",
        "background": "#ffffff",
        "surface": "#f7f7f7",
        "text": "#111111",
        "border": "#e2e2e2",
        "primaryHover": "#000000",
        "primaryActive": "#262626"
      },
      "rounded": {
        "card": "8px",
        "button": "999px"
      },
      "spacing": {
        "section": "96px",
        "gap": "24px"
      }
    },
    "donts": [
      "影とグラデーションを重ねない",
      "色を3色以上主役にしない"
    ]
  },
  {
    "id": "editorial",
    "category": "direction",
    "name": "エディトリアル",
    "summary": "雑誌のように文字組みと写真で読ませる方向。",
    "useFor": [
      "ブログ",
      "メディア",
      "ブランドサイト"
    ],
    "avoidFor": [
      "管理画面",
      "ゲーム"
    ],
    "goodWith": [
      "serif-display",
      "warm-paper"
    ],
    "badWith": [
      "dark-hud",
      "pop"
    ],
    "prose": "見出しは大きく、本文は読みやすい行長に。写真は余白を持って大きく置き、キャプションまで設計する。罫線と数字でリズムを作る。",
    "tokens": {
      "colors": {
        "primary": "#1a1a1a",
        "accent": "#b33a2b",
        "background": "#fbf9f4",
        "surface": "#ffffff",
        "text": "#1a1a1a",
        "border": "#e3ddcf",
        "primaryHover": "#000000",
        "primaryActive": "#262626"
      },
      "rounded": {
        "card": "2px",
        "button": "2px"
      },
      "spacing": {
        "section": "80px",
        "gap": "32px"
      }
    },
    "donts": [
      "カードを均一に並べるだけにしない",
      "本文の行長を長くしすぎない"
    ]
  },
  {
    "id": "glass",
    "category": "direction",
    "name": "グラス",
    "summary": "すりガラスと光の重なりで奥行きを作る方向。",
    "useFor": [
      "プロダクト紹介",
      "音楽・映像",
      "ダッシュボード"
    ],
    "avoidFor": [
      "長文記事",
      "高齢者向け案内"
    ],
    "goodWith": [
      "deep-sea",
      "slide"
    ],
    "badWith": [
      "brutalist",
      "wa"
    ],
    "prose": "背景に色と光の層を作り、面は半透明＋ぼかしで浮かせる。文字のコントラストは必ず実測し、読めない美しさは捨てる。",
    "tokens": {
      "colors": {
        "primary": "#0ea5e9",
        "accent": "#a78bfa",
        "background": "#0b1220",
        "surface": "rgba(255,255,255,0.08)",
        "text": "#f4f7fb",
        "border": "rgba(255,255,255,0.18)",
        "primaryHover": "#38bdf8",
        "primaryActive": "#0284c7"
      },
      "rounded": {
        "card": "20px",
        "button": "999px"
      },
      "spacing": {
        "section": "88px",
        "gap": "20px"
      }
    },
    "donts": [
      "半透明の上に小さい文字を置かない",
      "ぼかしを全要素にかけない"
    ]
  },
  {
    "id": "brutalist",
    "category": "direction",
    "name": "ブルータリズム",
    "summary": "太い枠線と生の構造をそのまま見せる方向。",
    "useFor": [
      "アート",
      "実験的プロダクト",
      "若年層向け"
    ],
    "avoidFor": [
      "金融",
      "医療",
      "公的機関"
    ],
    "goodWith": [
      "mono-type",
      "signal"
    ],
    "badWith": [
      "glass",
      "botanical"
    ],
    "prose": "装飾を排し、枠線・大きな文字・原色で構造を見せる。崩しは意図的に、読みにくさと混同しない。",
    "tokens": {
      "colors": {
        "primary": "#000000",
        "accent": "#ff4d00",
        "background": "#ffffff",
        "surface": "#ffe600",
        "text": "#000000",
        "border": "#000000",
        "primaryHover": "#262626",
        "primaryActive": "#404040"
      },
      "rounded": {
        "card": "0px",
        "button": "0px"
      },
      "spacing": {
        "section": "64px",
        "gap": "16px"
      }
    },
    "donts": [
      "角丸と影で丸くしない",
      "崩しをランダムにしない"
    ]
  },
  {
    "id": "wa",
    "category": "direction",
    "name": "和風",
    "summary": "余白、縦の流れ、素材の質感で静けさを作る方向。",
    "useFor": [
      "和食・旅館",
      "工芸",
      "日本文化"
    ],
    "avoidFor": [
      "海外向けSaaS",
      "ゲーム"
    ],
    "goodWith": [
      "serif-display",
      "indigo"
    ],
    "badWith": [
      "pop",
      "dark-hud"
    ],
    "prose": "余白そのものを要素として扱い、色は藍・墨・生成りなど素材由来に絞る。写真は引きで置き、文字は少なく大きく。",
    "tokens": {
      "colors": {
        "primary": "#1f3a5f",
        "accent": "#c73e2c",
        "background": "#f7f3ea",
        "surface": "#ffffff",
        "text": "#222222",
        "border": "#e3ddcf",
        "primaryHover": "#16293f",
        "primaryActive": "#101f31"
      },
      "rounded": {
        "card": "4px",
        "button": "4px"
      },
      "spacing": {
        "section": "120px",
        "gap": "40px"
      }
    },
    "donts": [
      "和風モチーフを貼り付けない",
      "余白を詰めない"
    ]
  },
  {
    "id": "dark-hud",
    "category": "direction",
    "name": "ダークHUD",
    "summary": "暗い画面に計器のような情報密度を持たせる方向。",
    "useFor": [
      "ゲーム",
      "監視・分析",
      "開発者ツール"
    ],
    "avoidFor": [
      "子育て・生活情報",
      "長文記事"
    ],
    "goodWith": [
      "mono-type",
      "neon-grid"
    ],
    "badWith": [
      "wa",
      "botanical"
    ],
    "prose": "暗い地に細い線と等幅数字で情報を並べる。発光は状態表示だけに使い、常時光らせない。",
    "tokens": {
      "colors": {
        "primary": "#22d3ee",
        "accent": "#a3e635",
        "background": "#070b12",
        "surface": "#0e1622",
        "text": "#e6f1f8",
        "border": "#1e3448",
        "primaryHover": "#67e8f9",
        "primaryActive": "#06b6d4"
      },
      "rounded": {
        "card": "6px",
        "button": "6px"
      },
      "spacing": {
        "section": "56px",
        "gap": "16px"
      }
    },
    "donts": [
      "ネオンを全面に使わない",
      "小さい文字を低コントラストにしない"
    ]
  },
  {
    "id": "botanical",
    "category": "direction",
    "name": "ボタニカル",
    "summary": "植物と自然素材の色で柔らかく包む方向。",
    "useFor": [
      "カフェ",
      "美容",
      "ウェルネス"
    ],
    "avoidFor": [
      "金融",
      "セキュリティ"
    ],
    "goodWith": [
      "rounded-type",
      "forest"
    ],
    "badWith": [
      "brutalist",
      "dark-hud"
    ],
    "prose": "深い緑と温かい木・革の色を軸に、光は柔らかく落とす。写真と質感で温度を出し、UIは主張しない。",
    "tokens": {
      "colors": {
        "primary": "#2c5a47",
        "accent": "#c98a3d",
        "background": "#f6f8f2",
        "surface": "#ffffff",
        "text": "#173028",
        "border": "#d8e2d5",
        "primaryHover": "#234a3b",
        "primaryActive": "#1b3a2f"
      },
      "rounded": {
        "card": "16px",
        "button": "999px"
      },
      "spacing": {
        "section": "88px",
        "gap": "24px"
      }
    },
    "donts": [
      "緑を明るくしすぎない",
      "葉っぱの装飾を散らさない"
    ]
  },
  {
    "id": "pop",
    "category": "direction",
    "name": "ポップ",
    "summary": "鮮やかな色と大きな形で元気に弾ませる方向。",
    "useFor": [
      "子ども向け",
      "イベント",
      "エンタメ"
    ],
    "avoidFor": [
      "金融",
      "葬祭",
      "公的機関"
    ],
    "goodWith": [
      "rounded-type",
      "candy"
    ],
    "badWith": [
      "editorial",
      "wa"
    ],
    "prose": "色は大きく面で使い、形は丸く、動きは弾ませる。情報は少なく、まず楽しいと伝える。",
    "tokens": {
      "colors": {
        "primary": "#ff4785",
        "accent": "#f5a623",
        "background": "#fff7ed",
        "surface": "#ffffff",
        "text": "#262626",
        "border": "#f3d9c8",
        "primaryHover": "#e63a74",
        "primaryActive": "#c92f62"
      },
      "rounded": {
        "card": "24px",
        "button": "999px"
      },
      "spacing": {
        "section": "72px",
        "gap": "20px"
      }
    },
    "donts": [
      "色数を増やしすぎない",
      "本文まで弾ませない"
    ]
  },
  {
    "id": "hero",
    "category": "layout",
    "name": "ヒーロー",
    "summary": "最初の一画面で何のサイトか決める型。",
    "useFor": [
      "ランディング",
      "プロダクト",
      "ポートフォリオ"
    ],
    "avoidFor": [
      "一覧が主役のサイト"
    ],
    "goodWith": [
      "minimal",
      "editorial"
    ],
    "badWith": [
      "dashboard"
    ],
    "prose": "一画面に主役を1つだけ置く。見出し、短い説明、行動ボタン、視覚の主役の順に視線を流す。モバイル（768px以下）では余白を詰め、見出しと行動ボタンを縦に積む。",
    "tokens": {
      "spacing": {
        "heroPadding": "120px 24px",
        "maxWidth": "1200px"
      },
      "responsive": {
        "breakpoint": "768px",
        "mobileHeroPadding": "72px 20px",
        "mobileSection": "64px"
      }
    },
    "donts": [
      "ヒーローに要素を詰め込まない"
    ]
  },
  {
    "id": "card-grid",
    "category": "layout",
    "name": "カードグリッド",
    "summary": "同種の項目をカードで並べる型。",
    "useFor": [
      "作品一覧",
      "商品一覧",
      "記事一覧"
    ],
    "avoidFor": [
      "物語性の強いページ"
    ],
    "goodWith": [
      "minimal",
      "pop"
    ],
    "badWith": [
      "editorial"
    ],
    "prose": "カードは大きさを揃え、画像・題名・補足の順を固定する。絞り込みは上部に置く。モバイル（768px以下）では1列にし、カードの情報順は変えない。",
    "tokens": {
      "spacing": {
        "gridGap": "20px",
        "cardMin": "280px"
      },
      "responsive": {
        "breakpoint": "768px",
        "mobileColumns": "1",
        "mobileGridGap": "16px",
        "mobileSection": "56px"
      }
    },
    "donts": [
      "カードごとに情報の順を変えない"
    ]
  },
  {
    "id": "article-list",
    "category": "layout",
    "name": "記事一覧",
    "summary": "検索とカテゴリで記事を探す型。",
    "useFor": [
      "ブログ",
      "ニュース"
    ],
    "avoidFor": [
      "単発の告知"
    ],
    "goodWith": [
      "editorial",
      "botanical"
    ],
    "badWith": [
      "dark-hud"
    ],
    "prose": "検索、カテゴリ、記事カード、ページネーションの順。探す道具は目立たせすぎず、記事を主役にする。モバイル（900px以下）では絞り込みを一覧の上へ積み、検索を先頭に置く。",
    "tokens": {
      "spacing": {
        "listGap": "16px",
        "sidebar": "320px"
      },
      "responsive": {
        "breakpoint": "900px",
        "mobileSidebar": "stacked-above-list",
        "mobileSection": "56px"
      }
    },
    "donts": [
      "絞り込みを増やしすぎない"
    ]
  },
  {
    "id": "article-page",
    "category": "layout",
    "name": "記事ページ",
    "summary": "本文を読み切らせる型。",
    "useFor": [
      "ブログ記事",
      "ドキュメント"
    ],
    "avoidFor": [
      "比較表が主役のページ"
    ],
    "goodWith": [
      "editorial",
      "wa"
    ],
    "badWith": [
      "pop"
    ],
    "prose": "本文幅は680px前後、見出しの階層と目次で現在地を示す。装飾は本文の外に置く。モバイル（768px以下）では目次を本文の上へ移し、本文左右に20pxの余白を取る。目次の現在地はスクロール位置で強調する。",
    "tokens": {
      "spacing": {
        "bodyWidth": "680px",
        "lineHeight": "1.9"
      },
      "responsive": {
        "breakpoint": "768px",
        "mobileSection": "72px",
        "mobileBodyPadding": "0 20px",
        "mobileToc": "above-body"
      }
    },
    "donts": [
      "本文幅を広げすぎない"
    ]
  },
  {
    "id": "dashboard",
    "category": "layout",
    "name": "ダッシュボード",
    "summary": "状態と数字を一目で把握する型。",
    "useFor": [
      "管理画面",
      "分析",
      "監視"
    ],
    "avoidFor": [
      "ブランド訴求"
    ],
    "goodWith": [
      "dark-hud",
      "minimal"
    ],
    "badWith": [
      "wa"
    ],
    "prose": "重要な数字を左上に、詳細は下と右へ。色は状態表示にだけ使う。モバイル（1024px以下）ではサイドバーを下部ナビにし、重要な数字を最上部に残す。",
    "tokens": {
      "spacing": {
        "panelGap": "16px",
        "sidebar": "240px"
      },
      "responsive": {
        "breakpoint": "1024px",
        "mobileSidebar": "bottom-nav",
        "mobileSection": "40px",
        "mobilePanelGap": "12px"
      }
    },
    "donts": [
      "装飾で数字を埋もれさせない"
    ]
  },
  {
    "id": "landing",
    "category": "layout",
    "name": "ランディング",
    "summary": "1つの行動へ誘導する縦長の型。",
    "useFor": [
      "キャンペーン",
      "アプリ紹介"
    ],
    "avoidFor": [
      "情報アーカイブ"
    ],
    "goodWith": [
      "pop",
      "glass"
    ],
    "badWith": [
      "dashboard"
    ],
    "prose": "主張、根拠、事例、料金、行動の順に積む。行動ボタンは繰り返し置く。モバイル（768px以下）では区間の余白を詰め、行動ボタンは全幅にする。",
    "tokens": {
      "spacing": {
        "section": "96px",
        "maxWidth": "1080px"
      },
      "responsive": {
        "breakpoint": "768px",
        "mobileSection": "64px",
        "mobilePadding": "0 20px"
      }
    },
    "donts": [
      "出口を増やさない"
    ]
  },
  {
    "id": "mono-blue",
    "category": "color",
    "name": "モノクロ＋青",
    "summary": "無彩色に青1色。文字は#111 on #fffで16.1:1。",
    "useFor": [
      "SaaS",
      "ドキュメント"
    ],
    "avoidFor": [
      "祝祭感の必要な場面"
    ],
    "goodWith": [
      "minimal"
    ],
    "badWith": [
      "pop"
    ],
    "prose": "青は行動とリンクだけに使う。灰色の段階で階層を作る。",
    "tokens": {
      "colors": {
        "primary": "#2563eb",
        "background": "#ffffff",
        "surface": "#f7f7f7",
        "text": "#111111",
        "muted": "#595959",
        "border": "#d9d9d9",
        "primaryHover": "#1d4ed8",
        "primaryActive": "#1e40af"
      }
    },
    "donts": [
      "青を装飾に広げない"
    ]
  },
  {
    "id": "warm-paper",
    "category": "color",
    "name": "温かい紙",
    "summary": "生成りの地に墨と朱。文字は#1a1a1a on #fbf9f4で15.8:1。",
    "useFor": [
      "メディア",
      "ブランド"
    ],
    "avoidFor": [
      "テック感の必要な場面"
    ],
    "goodWith": [
      "editorial",
      "wa"
    ],
    "badWith": [
      "dark-hud"
    ],
    "prose": "紙の温度を地にし、朱は一点だけ。写真の色を邪魔しない。",
    "tokens": {
      "colors": {
        "primary": "#b33a2b",
        "background": "#fbf9f4",
        "surface": "#ffffff",
        "text": "#1a1a1a",
        "muted": "#5c554b",
        "border": "#e3ddcf",
        "primaryHover": "#9c3124",
        "primaryActive": "#84291e"
      }
    },
    "donts": [
      "ベージュ＋テラコッタの定型に寄せすぎない"
    ]
  },
  {
    "id": "deep-sea",
    "category": "color",
    "name": "深海",
    "summary": "深い紺に水色。文字は#f4f7fb on #0b1220で15.2:1。",
    "useFor": [
      "プロダクト",
      "映像"
    ],
    "avoidFor": [
      "印刷物のような読み物"
    ],
    "goodWith": [
      "glass",
      "dark-hud"
    ],
    "badWith": [
      "botanical"
    ],
    "prose": "暗い地に光を一点。面の明度差で奥行きを作る。",
    "tokens": {
      "colors": {
        "primary": "#0ea5e9",
        "background": "#0b1220",
        "surface": "#121c2e",
        "text": "#f4f7fb",
        "muted": "#a8b6c6",
        "border": "#24344d",
        "primaryHover": "#38bdf8",
        "primaryActive": "#0284c7"
      }
    },
    "donts": [
      "紫ネオンに逃げない"
    ]
  },
  {
    "id": "signal",
    "category": "color",
    "name": "シグナル",
    "summary": "白黒に信号色。文字は#000 on #fffで21:1。",
    "useFor": [
      "アート",
      "告知"
    ],
    "avoidFor": [
      "落ち着いた信頼感"
    ],
    "goodWith": [
      "brutalist"
    ],
    "badWith": [
      "glass"
    ],
    "prose": "原色は面で大きく、文字は黒で締める。",
    "tokens": {
      "colors": {
        "primary": "#ff4d00",
        "background": "#ffffff",
        "surface": "#ffe600",
        "text": "#000000",
        "muted": "#333333",
        "border": "#111111",
        "primaryHover": "#e04400",
        "primaryActive": "#c23a00"
      }
    },
    "donts": [
      "信号色を2色以上競わせない"
    ]
  },
  {
    "id": "forest",
    "category": "color",
    "name": "森",
    "summary": "深緑と木の色。文字は#173028 on #f6f8f2で13.9:1。",
    "useFor": [
      "カフェ",
      "美容",
      "自然"
    ],
    "avoidFor": [
      "先端技術の訴求"
    ],
    "goodWith": [
      "botanical"
    ],
    "badWith": [
      "dark-hud"
    ],
    "prose": "緑は深く、茶は温かく。白い面で呼吸を作る。",
    "tokens": {
      "colors": {
        "primary": "#2c5a47",
        "background": "#f6f8f2",
        "surface": "#ffffff",
        "text": "#173028",
        "muted": "#3d5a4e",
        "border": "#d8e2d5",
        "primaryHover": "#234a3b",
        "primaryActive": "#1b3a2f"
      }
    },
    "donts": [
      "緑を蛍光にしない"
    ]
  },
  {
    "id": "candy",
    "category": "color",
    "name": "キャンディ",
    "summary": "鮮やかなピンクと橙。文字は#262626 on #fff7edで14.6:1。",
    "useFor": [
      "エンタメ",
      "子ども向け"
    ],
    "avoidFor": [
      "金融",
      "公的機関"
    ],
    "goodWith": [
      "pop"
    ],
    "badWith": [
      "editorial"
    ],
    "prose": "色は面で、文字は黒で。白を多めに残して軽くする。",
    "tokens": {
      "colors": {
        "primary": "#ff4785",
        "background": "#fff7ed",
        "surface": "#ffffff",
        "text": "#262626",
        "muted": "#595959",
        "border": "#f3d9c8",
        "primaryHover": "#e63a74",
        "primaryActive": "#c92f62"
      }
    },
    "donts": [
      "全色を同時に主張させない"
    ]
  },
  {
    "id": "indigo",
    "category": "color",
    "name": "藍",
    "summary": "藍と生成り。文字は#222 on #f7f3eaで14.8:1。",
    "useFor": [
      "和風",
      "工芸"
    ],
    "avoidFor": [
      "ポップな訴求"
    ],
    "goodWith": [
      "wa"
    ],
    "badWith": [
      "pop"
    ],
    "prose": "藍の濃淡で階層を作り、朱は印のように一点。",
    "tokens": {
      "colors": {
        "primary": "#1f3a5f",
        "background": "#f7f3ea",
        "surface": "#ffffff",
        "text": "#222222",
        "muted": "#5a5a52",
        "border": "#e3ddcf",
        "primaryHover": "#16293f",
        "primaryActive": "#101f31"
      }
    },
    "donts": [
      "藍を明るい青にしない"
    ]
  },
  {
    "id": "neon-grid",
    "category": "color",
    "name": "ネオングリッド",
    "summary": "黒地にシアンとライム。文字は#e6f1f8 on #070b12で15.6:1。",
    "useFor": [
      "ゲーム",
      "分析"
    ],
    "avoidFor": [
      "生活情報"
    ],
    "goodWith": [
      "dark-hud"
    ],
    "badWith": [
      "wa"
    ],
    "prose": "発光色は状態と数値だけ。地は真っ黒にしない。",
    "tokens": {
      "colors": {
        "primary": "#22d3ee",
        "background": "#070b12",
        "surface": "#0e1622",
        "text": "#e6f1f8",
        "muted": "#93a7b8",
        "border": "#1e3448",
        "primaryHover": "#67e8f9",
        "primaryActive": "#06b6d4"
      }
    },
    "donts": [
      "常時発光させない"
    ]
  },
  {
    "id": "editorial-type",
    "category": "typography",
    "name": "エディトリアル文字",
    "summary": "Archivo見出し＋Zen Kaku Gothic New本文。",
    "useFor": [
      "メディア",
      "ポートフォリオ"
    ],
    "avoidFor": [
      "管理画面の数字"
    ],
    "goodWith": [
      "editorial"
    ],
    "badWith": [
      "dark-hud"
    ],
    "prose": "見出しはArchivo 800、本文はZen Kaku Gothic New。本文PC16px・SP14px、注釈12px。最小サイズは合成時に決まる下限を守る。",
    "tokens": {
      "typography": {
        "display": "Archivo, 'Zen Kaku Gothic New', sans-serif",
        "body": "'Zen Kaku Gothic New', 'Noto Sans JP', sans-serif",
        "bodySize": "16px",
        "captionSize": "12px",
        "minSize": "10px",
        "lineHeight": "1.8",
        "heading": {
          "h1": "48px",
          "h2": "32px",
          "h3": "22px",
          "h1Mobile": "32px",
          "leading": "1.3"
        }
      }
    },
    "donts": [
      "文字を合成時の最小サイズ未満にしない"
    ]
  },
  {
    "id": "serif-display",
    "category": "typography",
    "name": "明朝見出し",
    "summary": "Shippori Mincho見出し＋Noto Sans JP本文。",
    "useFor": [
      "和風",
      "ブランド",
      "記事"
    ],
    "avoidFor": [
      "ダッシュボード"
    ],
    "goodWith": [
      "wa",
      "editorial"
    ],
    "badWith": [
      "pop"
    ],
    "prose": "見出しだけ明朝で品を作り、本文は読みやすいゴシックに徹する。",
    "tokens": {
      "typography": {
        "display": "'Shippori Mincho', 'Hiragino Mincho ProN', serif",
        "body": "'Noto Sans JP', sans-serif",
        "bodySize": "16px",
        "captionSize": "12px",
        "minSize": "10px",
        "lineHeight": "1.9",
        "heading": {
          "h1": "44px",
          "h2": "30px",
          "h3": "21px",
          "h1Mobile": "30px",
          "leading": "1.3"
        }
      }
    },
    "donts": [
      "本文まで明朝にしない"
    ]
  },
  {
    "id": "rounded-type",
    "category": "typography",
    "name": "丸ゴシック",
    "summary": "M PLUS Rounded 1c見出し＋Noto Sans JP本文。",
    "useFor": [
      "ポップ",
      "ボタニカル",
      "子ども向け"
    ],
    "avoidFor": [
      "金融",
      "公的機関"
    ],
    "goodWith": [
      "pop",
      "botanical"
    ],
    "badWith": [
      "brutalist"
    ],
    "prose": "丸みは見出しとボタンに、本文は素直に。",
    "tokens": {
      "typography": {
        "display": "'M PLUS Rounded 1c', 'Noto Sans JP', sans-serif",
        "body": "'Noto Sans JP', sans-serif",
        "bodySize": "16px",
        "captionSize": "12px",
        "minSize": "10px",
        "lineHeight": "1.8",
        "heading": {
          "h1": "40px",
          "h2": "28px",
          "h3": "20px",
          "h1Mobile": "28px",
          "leading": "1.3"
        }
      }
    },
    "donts": [
      "長文を丸ゴシックにしない"
    ]
  },
  {
    "id": "mono-type",
    "category": "typography",
    "name": "等幅アクセント",
    "summary": "IBM Plex Mono数字＋Inter本文。",
    "useFor": [
      "ダッシュボード",
      "開発者ツール"
    ],
    "avoidFor": [
      "情緒的なブランド"
    ],
    "goodWith": [
      "dark-hud",
      "brutalist"
    ],
    "badWith": [
      "wa"
    ],
    "prose": "数字とラベルは等幅で計器らしく、本文はInterで速く読ませる。",
    "tokens": {
      "typography": {
        "display": "Inter, 'Noto Sans JP', sans-serif",
        "body": "Inter, 'Noto Sans JP', sans-serif",
        "mono": "'IBM Plex Mono', monospace",
        "bodySize": "15px",
        "captionSize": "12px",
        "minSize": "10px",
        "lineHeight": "1.6",
        "heading": {
          "h1": "36px",
          "h2": "26px",
          "h3": "19px",
          "h1Mobile": "26px",
          "leading": "1.3"
        }
      }
    },
    "donts": [
      "本文を等幅にしない"
    ]
  },
  {
    "id": "fade",
    "category": "motion",
    "name": "フェード",
    "summary": "透明度だけで静かに現れる。",
    "useFor": [
      "記事",
      "ブランド"
    ],
    "avoidFor": [
      "ゲームの手応え"
    ],
    "goodWith": [
      "editorial",
      "wa"
    ],
    "badWith": [
      "pop"
    ],
    "prose": "150〜400ms、ease-out。reduced-motionでは即時表示。",
    "tokens": {
      "motion": {
        "fade": {
          "duration": "300ms",
          "easing": "cubic-bezier(0.22,1,0.36,1)"
        }
      }
    },
    "donts": [
      "全要素を順番に遅らせない"
    ]
  },
  {
    "id": "slide",
    "category": "motion",
    "name": "スライド",
    "summary": "方向を持って入ってくる。",
    "useFor": [
      "プロダクト",
      "通知"
    ],
    "avoidFor": [
      "長文の本文"
    ],
    "goodWith": [
      "glass",
      "minimal"
    ],
    "badWith": [
      "wa"
    ],
    "prose": "移動量は16pxまで。方向は意味と一致させる。",
    "tokens": {
      "motion": {
        "slide": {
          "duration": "400ms",
          "easing": "cubic-bezier(0.22,1,0.36,1)",
          "distance": "16px"
        }
      }
    },
    "donts": [
      "大きく滑らせない"
    ]
  },
  {
    "id": "parallax",
    "category": "motion",
    "name": "パララックス",
    "summary": "層の速度差で奥行きを作る。",
    "useFor": [
      "ブランド",
      "作品紹介"
    ],
    "avoidFor": [
      "管理画面"
    ],
    "goodWith": [
      "glass",
      "editorial"
    ],
    "badWith": [
      "dashboard"
    ],
    "prose": "背景層だけを遅らせる。本文は動かさない。",
    "tokens": {
      "motion": {
        "parallax": {
          "ratio": "0.3",
          "easing": "linear"
        }
      }
    },
    "donts": [
      "文字を視差で揺らさない"
    ]
  },
  {
    "id": "page-transition",
    "category": "motion",
    "name": "ページ遷移",
    "summary": "画面の切り替えに連続性を持たせる。",
    "useFor": [
      "ポートフォリオ",
      "アプリ"
    ],
    "avoidFor": [
      "記事一覧の高速移動"
    ],
    "goodWith": [
      "minimal",
      "glass"
    ],
    "badWith": [
      "article-list"
    ],
    "prose": "共通要素を残して移る。600ms以内、待たせない。",
    "tokens": {
      "motion": {
        "page": {
          "duration": "500ms",
          "easing": "cubic-bezier(0.22,1,0.36,1)"
        }
      }
    },
    "donts": [
      "遷移で操作を止めない"
    ]
  },
  {
    "id": "hover",
    "category": "motion",
    "name": "ホバー",
    "summary": "触れる場所だけが応える。",
    "useFor": [
      "カード",
      "ボタン"
    ],
    "avoidFor": [
      "タッチ前提の画面"
    ],
    "goodWith": [
      "minimal",
      "pop"
    ],
    "badWith": [
      "wa"
    ],
    "prose": "浮上は2pxまで、影は一段だけ。hover可能な環境のみ。",
    "tokens": {
      "motion": {
        "hover": {
          "duration": "150ms",
          "lift": "2px"
        }
      }
    },
    "donts": [
      "クリックできない物を動かさない"
    ]
  },
  {
    "id": "loading",
    "category": "motion",
    "name": "ローディング",
    "summary": "待ち時間を形で伝える。",
    "useFor": [
      "アプリ",
      "検索"
    ],
    "avoidFor": [
      "即時表示できる画面"
    ],
    "goodWith": [
      "dashboard",
      "minimal"
    ],
    "badWith": [
      "editorial"
    ],
    "prose": "骨格表示を優先し、スピナーは短い待ちだけ。",
    "tokens": {
      "motion": {
        "loading": {
          "duration": "1200ms",
          "easing": "ease-in-out"
        }
      }
    },
    "donts": [
      "全面スピナーで止めない"
    ]
  },
  {
    "id": "button-type",
    "category": "components",
    "name": "ボタン",
    "summary": "主役・脇役・控えめの3階層。",
    "useFor": [
      "全サイト"
    ],
    "avoidFor": [
      "階層のない画面"
    ],
    "goodWith": [
      "minimal",
      "pop"
    ],
    "badWith": [],
    "prose": "primaryは塗り、secondaryは色付き枠線で塗りなし、ghostは文字だけ。タッチ44px以上、フォーカス表示を消さない。",
    "tokens": {
      "components": {
        "button": {
          "radius": "999px",
          "minHeight": "44px",
          "primary": "filled",
          "secondary": "colored-outline-no-fill"
        }
      }
    },
    "donts": [
      "枠線のないsecondaryにしない",
      "44px未満にしない"
    ]
  },
  {
    "id": "card-type",
    "category": "components",
    "name": "カード",
    "summary": "画像・題名・補足を束ねる面。",
    "useFor": [
      "一覧",
      "作品",
      "商品"
    ],
    "avoidFor": [
      "本文の流れ"
    ],
    "goodWith": [
      "card-grid"
    ],
    "badWith": [],
    "prose": "影は一段、角丸は方向に合わせる。カード全体がリンクなら内側に別リンクを置かない。",
    "tokens": {
      "components": {
        "card": {
          "radius": "16px",
          "padding": "20px",
          "shadow": "0 8px 24px rgba(0,0,0,0.08)"
        }
      }
    },
    "donts": [
      "カードの中にカードを入れない"
    ]
  },
  {
    "id": "nav-type",
    "category": "components",
    "name": "ナビゲーション",
    "summary": "現在地と行き先を示す。",
    "useFor": [
      "全サイト"
    ],
    "avoidFor": [
      "単発ランディング"
    ],
    "goodWith": [
      "hero",
      "dashboard"
    ],
    "badWith": [],
    "prose": "現在地は色と形の両方で示す。項目は5つまで。",
    "tokens": {
      "components": {
        "nav": {
          "height": "56px",
          "current": "pill"
        }
      }
    },
    "donts": [
      "項目を増やしすぎない"
    ]
  },
  {
    "id": "form-type",
    "category": "components",
    "name": "フォーム",
    "summary": "入力の負担を最小にする。",
    "useFor": [
      "登録",
      "検索",
      "問い合わせ"
    ],
    "avoidFor": [
      "閲覧中心のページ"
    ],
    "goodWith": [
      "dashboard"
    ],
    "badWith": [],
    "prose": "ラベルは常時表示、エラーは項目の直下、角丸は4px。入力16pxで自動ズームを避ける。",
    "tokens": {
      "components": {
        "form": {
          "radius": "4px",
          "inputSize": "16px",
          "minHeight": "48px"
        }
      }
    },
    "donts": [
      "プレースホルダーをラベル代わりにしない"
    ]
  },
  {
    "id": "modal-type",
    "category": "components",
    "name": "モーダル",
    "summary": "画面中央で1つの判断を求める。",
    "useFor": [
      "確認",
      "詳細表示"
    ],
    "avoidFor": [
      "長文の閲覧"
    ],
    "goodWith": [
      "dashboard"
    ],
    "badWith": [],
    "prose": "中央固定、背景はぼかし、閉じる手段を2つ用意する。",
    "tokens": {
      "components": {
        "modal": {
          "radius": "20px",
          "maxWidth": "560px",
          "backdrop": "blur(4px)"
        }
      }
    },
    "donts": [
      "モーダルの上にモーダルを重ねない"
    ]
  },
  {
    "id": "notification-type",
    "category": "components",
    "name": "通知",
    "summary": "画面上部から知らせる。",
    "useFor": [
      "保存完了",
      "エラー",
      "新着"
    ],
    "avoidFor": [
      "常時表示の情報"
    ],
    "goodWith": [
      "dashboard",
      "minimal"
    ],
    "badWith": [],
    "prose": "上部中央から少し弾んで降り、5秒で消える。重要なエラーは消さない。",
    "tokens": {
      "components": {
        "notification": {
          "radius": "20px",
          "position": "top-center",
          "duration": "5000ms"
        }
      }
    },
    "donts": [
      "右下に置かない",
      "重要通知を自動で消さない"
    ]
  },
  {
    "id": "apple-hig",
    "category": "guidelines",
    "name": "Apple Human Interface Guidelines",
    "summary": "階層・余白・素材の作法を借りる。見た目の真似ではなく、読みやすさの下限として使う。",
    "useFor": [
      "階層設計",
      "余白の判断",
      "タッチ領域",
      "意味色の使い分け"
    ],
    "avoidFor": [
      "Apple製品の見た目をそのまま真似ること",
      "Android固有の作法が必要な場面"
    ],
    "goodWith": [
      "minimal",
      "glass",
      "wcag-22"
    ],
    "badWith": [
      "brutalist"
    ],
    "prose": "制約として取り込む。主役を大きく、脇役は気配で示し、階層はサイズと余白と太さで作る。タッチ領域は44pt以上を目安にし、色は意味（主色・補助・警告など）で使い分けて装飾で増やさない。半透明の素材を使う場合は文字のコントラストを必ず確保する。正確な数値と最新の作法は公式ページで確認すること: https://developer.apple.com/design/human-interface-guidelines",
    "tokens": {
      "constraints": {
        "minTouchTarget": "44px",
        "hierarchy": "size-space-weight",
        "semanticColor": "role-based"
      }
    },
    "donts": [
      "フォーカス表示を消さない",
      "半透明の上に低コントラストの文字を置かない",
      "意味のない色を増やさない"
    ]
  },
  {
    "id": "material-3",
    "category": "guidelines",
    "name": "Google Material Design 3",
    "summary": "色の役割・文字と形の階段・状態表現の仕組みを借りる。",
    "useFor": [
      "色トークンの役割分け",
      "状態（ホバー・押下・無効）の表現",
      "動きのパターン"
    ],
    "avoidFor": [
      "Materialの見た目そのものを移植すること",
      "ブランド色が固定された案件"
    ],
    "goodWith": [
      "dashboard",
      "pop",
      "wcag-22"
    ],
    "badWith": [
      "wa"
    ],
    "prose": "制約として取り込む。色はprimaryやsurfaceのような役割で持ち、状態は重ね色（state layer）で表現して色相を増やさない。タッチ領域は48dp以上を目安にし、文字と角丸は階段で管理する。動きは入場・退場・状態変化で速度とイージングを使い分ける。正確な数値と最新の仕様は公式ページで確認すること: https://m3.material.io/",
    "tokens": {
      "constraints": {
        "minTouchTarget": "48px",
        "colorRoles": "primary-surface-onSurface",
        "stateLayer": "overlay"
      }
    },
    "donts": [
      "役割のない色を直接指定しない",
      "状態ごとに別色相を作らない",
      "角丸を場当たりに変えない"
    ]
  },
  {
    "id": "dads",
    "category": "guidelines",
    "name": "デジタル庁デザインシステム",
    "summary": "日本語の組み方・フォーム・アクセシビリティの下限と、平易な言葉の作法を借りる。",
    "useFor": [
      "日本語本文",
      "フォーム設計",
      "行政・公共系の案内",
      "アクセシビリティの下限"
    ],
    "avoidFor": [
      "海外向け英語サイトの文体",
      "演出重視のブランドサイト"
    ],
    "goodWith": [
      "editorial",
      "article-page",
      "wcag-22"
    ],
    "badWith": [
      "dark-hud"
    ],
    "prose": "制約として取り込む。日本語本文は行間と行長を読みやすく保ち、見出しと本文の階層を崩さない。フォームはラベル・入力例・エラー文をセットで設計し、エラーは直し方まで書く。言葉は平易にし、専門用語には説明を添える。正確な数値と最新の仕様は公式ページで確認すること: https://design.digital.go.jp/dads/",
    "tokens": {
      "constraints": {
        "minFontSize": "12px",
        "bodyLineHeight": "1.7",
        "formLabel": "always-visible"
      }
    },
    "donts": [
      "プレースホルダーをラベルの代わりにしない",
      "エラー文を色だけで伝えない",
      "本文を詰め込みすぎない"
    ]
  },
  {
    "id": "wcag-22",
    "category": "guidelines",
    "name": "WCAG 2.2 AA",
    "summary": "コントラスト・フォーカス・ターゲットサイズ・動きの配慮という、落とせない下限。",
    "useFor": [
      "全サイト共通の下限",
      "公開前の確認",
      "色と文字の検証"
    ],
    "avoidFor": [
      "下限を目標にして上を目指さないこと"
    ],
    "goodWith": [
      "dads",
      "apple-hig",
      "material-3"
    ],
    "badWith": [],
    "prose": "制約として取り込む。文字のコントラストは4.5:1以上（大きな文字は3:1以上）、フォーカスは常に見える形にし、操作対象は十分な大きさと間隔を確保する。動きはprefers-reduced-motionで止められるようにし、色だけで情報を伝えない。正確な達成基準は公式ページで確認すること: https://www.w3.org/TR/WCAG22/",
    "tokens": {
      "constraints": {
        "minContrast": "4.5:1",
        "minTouchTarget": "44px",
        "focusVisible": "required",
        "reducedMotion": "required"
      }
    },
    "donts": [
      "コントラスト4.5:1未満の本文を置かない",
      "フォーカス輪郭を消さない",
      "色だけで状態を伝えない"
    ]
  },
  {
    "id": "govuk",
    "category": "guidelines",
    "name": "GOV.UK Design System",
    "summary": "フォームとエラーメッセージ、平易な文章の型を借りて日本語に適応する。",
    "useFor": [
      "申し込み・申請フォーム",
      "エラー文の書き方",
      "案内文の構成"
    ],
    "avoidFor": [
      "見た目をそのまま真似ること",
      "英語の言い回しを直訳すること"
    ],
    "goodWith": [
      "dads",
      "minimal"
    ],
    "badWith": [
      "pop"
    ],
    "prose": "制約として取り込む。1画面1質問を基本にし、エラーは項目の近くに、原因と直し方を平易な言葉で書く。案内文は結論から書き、専門用語と二重否定を避ける。日本語に適応する場合は言い回しを直訳せず、読み手の言葉に置き換える。正確な仕様は公式ページで確認すること: https://design-system.service.gov.uk/",
    "tokens": {
      "constraints": {
        "formLayout": "one-question-per-page",
        "errorMessage": "cause-and-fix",
        "plainLanguage": "required"
      }
    },
    "donts": [
      "エラーを画面上部だけにまとめない",
      "専門用語を説明なしに使わない",
      "入力途中で勝手に遷移させない"
    ]
  }
];

export function typesByCategory(category) {
  return TYPES.filter((entry) => entry.category === category);
}

export function findType(id) {
  return TYPES.find((entry) => entry.id === id);
}
