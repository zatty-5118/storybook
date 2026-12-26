/*
 * zatty Design System v4 — Catalog の型データ
 *
 * 型は「方向性と禁止事項」であって、固定のテンプレートではない。
 * 型は出発点であり、組み合わせも、型からはみ出す判断も自由。
 * ただし下限（コントラスト4.5:1、タッチ領域44px、フォーカス輪郭、
 * prefers-reduced-motion）はどの型でも下回らない。
 *
 * primary は tokens.css の役割トークン
 * （--cl-primary / hover / active / on-primary / soft / soft-hover /
 * soft-active）へそのまま差し替える7色の組。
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
const FONT_SERIF =
  '"Hiragino Mincho ProN", "Yu Mincho", "Noto Serif JP", serif';
const FONT_MONO =
  "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

export const TYPES = [
  /* ============================================================
   * Direction — 方向性（6）
   * ============================================================ */
  {
    id: "quiet-japanese",
    category: "direction",
    name: "静謐な和",
    direction:
      "余白と間合いで語る。装飾を足すのではなく、引くことで品格を作る方向性。",
    suitable:
      "旅館・茶房・工芸・寺社仏閣まわりなど、静けさそのものが価値になる題材。情報量が多い管理画面や、賑わいを売る店には向かない。",
    tendencies: {
      color:
        "白に近い生成りと墨色を基調に、藍や苔色など深く沈んだ一色だけを差す。色数は絞り、差し色は面積で効かせない。",
      typography:
        "見出しは明朝で字間を少し開け、本文は小さめでも行間を広く取る。文字そのものを絵として扱う。",
      spacing:
        "余白は多めに、要素同士を近づけすぎない。区切りは罫線より空間の広さで示す。",
      motion:
        "動きはほぼ無音。フェードとわずかな移動だけにし、跳ねる・回る類の動きは持ち込まない。",
    },
    donts: [
      "和風の紋様・筆文字フォント・竹や桜のクリップアートで「和」を説明しない",
      "金色のグラデーションや影の強いカードで高級感を演出しようとしない",
      "余白が寂しいからと写真や装飾を詰め込まない。空いていること自体が設計",
      "朱色を安易な差し色にしない。使うなら題材の中にある理由を一つ言えること",
    ],
    signature: [
      "一画面の主役は一つだけにし、見出しは明朝で本文の4倍以上（clamp(40px, 8vw, 72px)目安）、字間0.12〜0.2emで置く。言葉は短く、説明は小さく添える",
      "写真は画面幅の55〜70%に寄せて置き、反対側を大きく空ける。余白の左右比は2:1以上に偏らせ、セクション間は96〜160pxまで開ける場所を一つ作る",
      "題材に縦の必然性（暖簾・掛け軸・短冊・看板の実在の形）がある場合だけ、縦書きの短い言葉を一箇所に置く。必然性が言えない場合は使わず、余白の偏りと罫線一本で間を作る",
    ],
    composition: "中央揃えと等間隔を避け、要素を片側へ寄せてグリッドの1列分を意図的に空ける。空いた側が主役を引き立てる構図にする",
    motif: "題材の季節・土地・素材から一語か一線を引く（例：暖簾の影、茶碗の縁、庭の石の並び）。紋様の貼り付けではなく、その一語・一線を見出し脇や区切りに繰り返して顔にする",
    motionSignature: [
      "スクロール連動は使わず、画面に入った要素がopacity 0→1を600msで一度だけ静かに現れる。移動は4pxまで、staggerは付けない。reduced-motionでは即時表示",
      "写真はスクロールに対して速度比0.92程度のごく弱い視差だけを許す。文字は動かさない。reduced-motionでは視差なし",
      "ホバーは色の濃淡150msのみ。拡大・浮上・影の変化で主張しない",
    ],
    primary: {
      primary: "#33566e",
      hover: "#29465a",
      active: "#1e3547",
      onPrimary: "#ffffff",
      soft: "#e8eef2",
      softHover: "#dbe5ec",
      softActive: "#c9d8e2",
    },
    suggestedComponents: ["Header", "Footer", "Link", "Button", "List", "Accordion"],
  },
  {
    id: "warm-handcraft",
    category: "direction",
    name: "温かい手仕事",
    direction:
      "作り手の手の痕跡が見えること。均一で無菌な仕上がりより、素材と工程の正直さを前に出す方向性。",
    suitable:
      "ベーカリー、陶器・木工・革などの工房、農家や生産者の直売。大量生産の均一さが売りの題材には向かない。",
    tendencies: {
      color:
        "素材そのものの色（焼き色、木の色、土の色）から引く。生成り地に茶系は定型に落ちやすいので、墨色の文字と一色の深い差し色で締める。",
      typography:
        "見出しの書体はTypography型に委ね、太さより大きさで立てる。本文は素直に読みやすくし、手書き風フォントに頼らず、言葉の選び方で温かさを出す。",
      spacing:
        "詰めすぎず、写真と文字の間に呼吸を置く。整列は揃えるが、機械的な等間隔にしない。",
      motion:
        "ゆっくりしたフェードと、押した感触の分かる短い反応。派手な演出より、手触りの確かさ。",
    },
    donts: [
      "ベージュ地にテラコッタ色、というカフェ定型の配色へ逃げない",
      "手書き風フォントや水彩のにじみ素材で「手仕事感」を貼り付けない",
      "作り手の顔も工程も見せずに「こだわり」とだけ書かない",
      "角丸と影を強くして、量産アプリのような無菌なカードにしない",
    ],
    signature: [
      "作り手の手元・工程の写真をコンテナ幅を破って全幅の帯（21:9）か縦長で大きく置く。完成品の写真より工程を主役にする",
      "品名・価格・焼き上がり時刻などの数字を本文の3〜4倍で大きく出し、単位やラベルは小さく添える。値札・工程番号のような札の形を一箇所に使う",
      "写真や札だけを-1〜1度だけ傾ける・数pxずらすなど、手の痕跡を一箇所に残す。本文と操作要素の整列は崩さない",
    ],
    composition: "整列の中に一箇所だけ「ずれ」を作り、写真は大小の落差を2倍以上付けて混ぜる。均等なカード並びにしない",
    motif: "工程の道具・素材の断面・焼き色など、題材の手仕事そのものから形を引く（例：窯の炎の色、木目の流れ、粉の白）。その形や色を見出しの印や区切りに繰り返す",
    motionSignature: [
      "工程写真はスクロールでclip-pathの inset が下から開く形で現れる（700ms、ease-out）。staggerは80ms刻みで最大3要素まで。reduced-motionでは即時表示",
      "カードや札のホバーはtranslateY(-2px)と影の濃さ変化を200ms。傾きは静止状態の-1〜1度までで、ホバーで回さない",
      "数字（価格・時刻）は画面に入った時に下から8pxだけ滑って現れる。カウントアップの演出は、実際の数値の変化を伴う場合だけ使う",
    ],
    primary: {
      primary: "#7a4a21",
      hover: "#633c1a",
      active: "#4d2f14",
      onPrimary: "#ffffff",
      soft: "#f4ead9",
      softHover: "#eddfc6",
      softActive: "#e2cfa9",
    },
    suggestedComponents: ["Card", "Badge", "Button", "Header", "Footer", "Toast"],
  },
  {
    id: "sharp-urban",
    category: "direction",
    name: "凛とした都会",
    direction:
      "線と整列で切る。余計な情緒を削ぎ、正確さと速度感で信頼を作る方向性。",
    suitable:
      "士業・金融・BtoBサービス、都市型の店舗や施設。親しみやすさや手作り感を売る題材には冷たく響く。",
    tendencies: {
      color:
        "白と墨色に近いグレーで組み、差し色は寒色系の一色を小さく使う。色面より罫線と文字の濃淡で階層を作る。",
      typography:
        "ゴシック一貫で、見出しは字間を詰めて大きく、本文は端正に。数字は等幅か表組みで揃える。",
      spacing:
        "グリッドに厳密に乗せ、余白は規則的に。左端のラインを揃えることが品格になる。",
      motion:
        "短く正確な移動とフェード。遅延や余韻を付けず、操作に即応する。",
    },
    donts: [
      "グラデーションや発光で「先進的」を演出しない",
      "角丸を大きくして柔らかく見せようとしない。角は小さく、線は細く",
      "絵文字や丸いアイコンで親しみを足さない",
      "写真に色フィルターを重ねて雰囲気を作らない。写真はそのまま、切り取りで勝負する",
    ],
    signature: [
      "題材の名前・略称・番地など、実際に読む意味のある言葉だけを大きく置く（clamp(48px, 10vw, 120px)目安）。意味のない英字を面として裁ち落とす定番演出は、題材に必然性がある場合だけ使う",
      "細い罫線と等幅の番号（01 / 02 / 03）を全セクションに通し、黒い面の帯を一箇所だけ全幅で入れて速度の変化を作る",
      "写真は直角のまま画面端まで寄せ、余白なしで切る。文字はグリッドの左端ラインに厳密に揃え、揃っていること自体を見せ場にする",
    ],
    composition: "非対称は「裁ち落とし」と「黒帯」で作る。本文の整列は崩さず、大きな英字と写真だけがグリッドをはみ出す",
    motif: "番号・路線図・格子など、題材の正確さから引いた記号を繰り返す（例：建物の階数、駅の番線、図面の寸法線）。座標表示は題材が場所そのものの場合だけ使う",
    motionSignature: [
      "セクション見出しは細罫が左から右へscaleX 0→1（400ms）で引かれ、文字は遅れてフェードする。reduced-motionでは罫線を最初から表示",
      "一覧・表の行はstagger 30ms刻みで最大8行まで、translateY(6px)→0とフェードを250ms。操作結果の反映は待たせない",
      "ホバーは背景色と罫線の濃さ150msのみ。視差は使わず、スクロール連動は進捗を示す細い線など情報のある場所だけに限る",
    ],
    primary: {
      primary: "#2e3a45",
      hover: "#232d36",
      active: "#171f27",
      onPrimary: "#ffffff",
      soft: "#e9edf0",
      softHover: "#dde4e9",
      softActive: "#ccd6de",
    },
    suggestedComponents: ["Header", "Navigation", "Table", "Breadcrumb", "Button", "Link"],
  },
  {
    id: "bright-pop",
    category: "direction",
    name: "明るいポップ",
    direction:
      "色と大きさで跳ねる。遠くからでも目に入り、触りたくなる元気さが主役の方向性。",
    suitable:
      "子ども向け、イベント、エンタメ、若い層向けの店舗やキャンペーン。静けさや格式が要る題材では騒がしくなる。",
    tendencies: {
      color:
        "彩度の高い色を恐れず使う。ただし主役は一色に決め、他は白と墨色で支える。全色を主役にすると騒音になる。",
      typography:
        "見出しは太く大きく、短い言葉で言い切る。本文は読みやすさを崩さない範囲で元気に。",
      spacing:
        "要素は大きめ、間隔も広めに。詰め込むより、一画面の主役を一つに絞る。",
      motion:
        "押したら弾む、開いたら跳ねる。反応の楽しさが価値になるが、読みの邪魔はしない。",
    },
    donts: [
      "彩度の高い色を3色以上主役にしない。主役は一色、他は支えに回す",
      "文字まで色とりどりにして読めなくしない。本文は墨色で読ませる",
      "全部を丸く・全部を大きくして階層を消さない。大きいのは主役だけ",
      "紙吹雪や既製ステッカー風の装飾で賑やかさを水増ししない。傾ける図形は題材から引いた形を1〜2個まで",
    ],
    signature: [
      "主役色の大きな色面（円・斜めの帯・画面半分の面）を一つ置き、見出しは短い言葉をclamp(48px, 10vw, 96px)の太字で言い切る",
      "題材から引いた形のバッジや図形を1〜2個だけ、-6〜6度傾けて重ねる。装飾の水増しではなく、題材の形そのものを大きく使う",
      "写真とカードは大小の落差を2倍以上付け、一部を重ねて置く。全部同じ大きさの均等グリッドにしない",
    ],
    composition: "重なりと傾きは見せ場の場所だけ。本文と操作は真っ直ぐに保ち、跳ねる部分と読む部分を分ける",
    motif: "題材の形を単純な図形に落として繰り返す（例：果物の断面、楽器の形、乗り物の窓）。既製のステッカー素材ではなく、その店・その催しだけの形にする",
    motionSignature: [
      "主役の図形・バッジは画面に入った時にscale 0.9→1.03→1の弾む出現を400msで一度だけ。staggerは60ms刻み。reduced-motionでは即時表示",
      "ボタンは押下でscale 0.97、離すと1へ戻る150ms。ホバーで浮かせすぎず、影は付けないか最小限",
      "スクロール連動の色面移動は速度比1.05程度まで。文字と操作要素はスクロールで動かさない",
    ],
    primary: {
      primary: "#c93a5e",
      hover: "#ad2f4f",
      active: "#8f2741",
      onPrimary: "#ffffff",
      soft: "#fae8ed",
      softHover: "#f6d8e0",
      softActive: "#f0c2cf",
    },
    suggestedComponents: ["Button", "Badge", "Tag", "Card", "Toast", "Tabs"],
  },
  {
    id: "stately-classic",
    category: "direction",
    name: "重厚なクラシック",
    direction:
      "時間の重みを背負う。流行の形に寄せず、長く使われてきた型の格で語る方向性。",
    suitable:
      "老舗、ホテル・式場、酒造や時計など歴史と格式が資産の題材。軽やかさや新しさが売りの題材には重い。",
    tendencies: {
      color:
        "深い色（濃紺、ボルドー、墨色）を地に、生成りや淡い金は文字と線にだけ使う。金は面で塗らない。",
      typography:
        "見出しは明朝かセリフで格を持たせ、字間を開けて静かに置く。本文は落ち着いた大きさで。",
      spacing:
        "左右対称と中央揃えを恐れない。余白は広く、要素は少なく、一つひとつを大きく扱う。",
      motion:
        "ゆっくりしたフェードのみ。速い反応や弾む動きは格を落とす。",
    },
    donts: [
      "金のグラデーション文字や、額縁風の二重罫で「高級」を貼り付けない",
      "流行りの大きな角丸・浮遊カード・グラスモーフィズムを持ち込まない",
      "写真を明るく加工して軽くしない。陰影のある写真をそのまま使う",
      "割引バッジや煽り文句のような商売の声を大きくしない",
    ],
    signature: [
      "見出しは明朝・セリフで本文の4倍以上、字間を0.15em以上開けて中央軸に静かに置く。短い言葉ほど大きくする",
      "深い色の面を全幅の帯で一箇所入れ、生成りの文字と細い一本罫だけで構成する。金は文字と線にだけ宿らせる",
      "創業年・年号・番地などの数字を特大で置くか、縦長の写真を片側に大きく置いて反対側を空ける。歴史の数字が装飾の代わりになる",
    ],
    composition: "左右対称と中央軸を恐れない代わり、要素の数を絞り、一つひとつを大きく扱う。対称の中で写真だけを片側へ寄せるなど、一箇所だけ軸を外す",
    motif: "創業年、鍵、扉、印章のような題材の歴史から引いた小さな印を、見出し脇とフッターに繰り返す。額縁風の装飾で代用しない",
    motionSignature: [
      "深色の帯や写真はopacity 0→1を800msでゆっくり現れる。移動・拡大は使わない。reduced-motionでは即時表示",
      "スクロール連動・視差は使わない。静止していること自体を格として扱う",
      "ホバーは文字色と罫線の濃淡200msのみ。浮上・影・拡大で軽くしない",
    ],
    primary: {
      primary: "#5e2434",
      hover: "#4c1c2a",
      active: "#3a1520",
      onPrimary: "#ffffff",
      soft: "#f2e7ea",
      softHover: "#e9d8de",
      softActive: "#ddc3cc",
    },
    suggestedComponents: ["Header", "Footer", "Button", "Link", "List", "Modal"],
  },
  {
    id: "nature-breeze",
    category: "direction",
    name: "自然と風",
    direction:
      "光と風の通る場所にいる感じ。閉じた画面ではなく、外の景色へ開いている方向性。",
    suitable:
      "農園・キャンプ・観光・宿、自然素材の食品や日用品。都会的な正確さや格式を求める題材には緩く響く。",
    tendencies: {
      color:
        "葉の緑と土と空の色から引く。緑は一色に決め、季節の色は写真に任せる。画面全体を緑に染めない。",
      typography:
        "ゴシックで軽やかに、見出しは大きさより余白で立てる。文字は景色の邪魔をしない。",
      spacing:
        "写真を大きく、文字は少なく。区切りは直線で切らず、余白と写真の切り替わりで示す。",
      motion:
        "風のようにゆっくりした移動とフェード。ただし読み物や操作の反応は遅らせない。",
    },
    donts: [
      "葉っぱのイラストや木目テクスチャを背景に敷いて「自然」を説明しない",
      "緑のグラデーションで画面を染めない。緑は差し色、主役は景色の写真",
      "全部の角を丸くして「やさしさ」を演出しない",
      "季節感のないストック写真で済ませない。題材の土地の写真を使う",
    ],
    signature: [
      "写真をコンテナ幅を破って画面いっぱい（100vw）に置き、見出しは写真の縁に重ねるか、写真の直下へ大きくはみ出させる。文字が写真の煩雑な部分に乗る場合はスクリムか余白側への逃がしでコントラストを守る",
      "余白を意図的に偏らせる。写真を片側へ寄せ、反対側は空けるか、季節や土地の一文を小さく置く。縦書きや座標は題材に必然性がある場合だけ。セクション間は96px以上開ける場所を一つ作る",
      "写真は大きさと高さをばらして段差を付け、均等なグリッドに並べない。波・風・地形の線を一本だけ引いて区切りにする",
    ],
    composition: "写真と見出しだけがグリッドをはみ出し、本文は読みやすい幅に収める。風の通る側（空いた側）を必ず作る",
    motif: "海岸線、風向き、季節の色、土地の形など題材の景色から一線・一語を引く（例：水平線、潮の満ち引き、山の稜線）。その線や言葉を区切りと見出しに繰り返す",
    motionSignature: [
      "写真に速度の違う視差を付ける。背景の大きな写真は速度比0.85、重なる小さな写真は1.0、見出しは0.95程度で、奥行きを作る。移動はtransformのみ。reduced-motionでは全て等速・静止",
      "作品・写真の出現はclip-pathのinsetが下から開く形（600〜800ms）で、staggerは90ms刻みで最大4要素まで。reduced-motionでは即時表示",
      "ヒーローはstickyで写真を留め、スクロールで次のセクションが写真の上へ滑り上がる場面を一箇所だけ作る。文字が読めなくなる重なりは避け、reduced-motionでは通常の縦並びに戻す",
    ],
    primary: {
      primary: "#3d6b35",
      hover: "#32582c",
      active: "#274522",
      onPrimary: "#ffffff",
      soft: "#e9f1e6",
      softHover: "#dbe8d6",
      softActive: "#c8dbc0",
    },
    suggestedComponents: ["Card", "Header", "Footer", "Button", "Tag", "EmptyState"],
  },

  /* ============================================================
   * Layout — レイアウト（5）
   * ============================================================ */
  {
    id: "reading",
    category: "layout",
    name: "読み物",
    direction:
      "文章が主役。一行の長さと行間を守り、読み進めるリズムを壊さないレイアウト。",
    suitable:
      "ブログ、記事、読み物コンテンツ、長文の説明ページ。操作や比較が主目的の画面には向かない。",
    tendencies: {
      typography:
        "本文は16px前後、行間1.7前後、一行は全角35〜45字程度に収める。見出しの階層は大きさと余白で示す。",
      spacing:
        "本文の幅は720px程度を上限にし、段落間は行間より広く取る。サイドバーで本文を圧迫しない。",
      color:
        "地は白か生成り、文字は墨色。差し色はリンクと見出しの小さな印だけに使う。",
    },
    donts: [
      "本文を画面幅いっぱいに伸ばさない。一行が長すぎると読む気を失う",
      "段落の合間に広告風のカードやCTAを割り込ませない",
      "見出しを色と装飾で派手にして、本文より目立たせない",
      "行間を詰めて情報を詰め込まない。読み物では余白が速度になる",
    ],
    primary: null,
    skeleton: [
      "Header（サイト名と主要な導線）",
      "記事タイトルと日付・著者",
      "本文（720px幅、見出しと段落のリズム）",
      "関連記事のList",
      "Footer",
    ],
    breakOne: "骨格は出発点。順序・幅・寄せのうち一つだけ意図的に崩す（例：冒頭だけ本文幅を破る大きな一文、写真を片側へ寄せて余白を偏らせる）。本文の行長と行間の下限は崩さない",
    suggestedComponents: ["Header", "Footer", "Breadcrumb", "Link", "List", "Pagination"],
  },
  {
    id: "shop-booking",
    category: "layout",
    name: "店舗・予約",
    direction:
      "来店と予約までの道を短くする。営業時間・場所・空き状況が一目で分かり、予約ボタンが迷子にならないレイアウト。",
    suitable:
      "飲食店、サロン、クリニック、宿など、予約と来店が目的の店舗サイト。読み物中心の題材には商売の声が強すぎる。",
    tendencies: {
      spacing:
        "予約への導線は画面の決まった場所に置き、スクロールしても届く距離に保つ。情報は「いつ・どこ・いくら」の順に並べる。",
      typography:
        "営業時間・定休日・価格は数字を大きく、単位を小さく。探させないことが接客になる。",
      motion:
        "予約フォームの開閉や空き状況の切り替えは短く確実に。待たせる演出は入れない。",
    },
    donts: [
      "予約ボタンをページ下部にだけ置かない。迷った時点で離脱される",
      "営業時間と定休日をフッターに埋めない。最初に知りたい情報は最初に置く",
      "空き状況を色だけで示さない。「空きあり」の文字を添える",
      "メニューや料金を画像だけで載せない。文字で読める形にする",
    ],
    primary: null,
    skeleton: [
      "Header（店名と予約ボタン）",
      "ヒーロー（店名・一文・予約導線）",
      "おすすめ・メニュー（Card）",
      "店舗情報（営業時間・定休日・場所・価格）",
      "予約フォーム（Form）",
      "Footer",
    ],
    breakOne: "骨格は出発点。順序・幅・寄せのうち一つだけ意図的に崩す（例：営業時間を特大数字でヒーローに置く、メニューの主役一品だけ全幅で見せる）。予約導線の届きやすさは崩さない",
    suggestedComponents: [
      "Header",
      "Button",
      "Card",
      "Form",
      "InputDate",
      "InputSelect",
      "Modal",
      "Toast",
    ],
  },
  {
    id: "gallery",
    category: "layout",
    name: "作品ギャラリー",
    direction:
      "作品が主役で、画面は額縁に徹する。UIの主張を消し、作品の大きさと間隔で見せるレイアウト。",
    suitable:
      "写真家・作家・デザイナーの作品集、施工事例、商品のビジュアル一覧。説明文が主役の題材には向かない。",
    tendencies: {
      spacing:
        "作品同士の間隔は一定に保ち、キャプションは小さく下に添える。詰め込みより、一点ずつ見られる間隔を優先する。",
      color:
        "地は白か墨色のどちらかに決め、作品の色と競わせない。UIの色は最小限に。",
      typography:
        "キャプションは小さく静かに。作品名と年・素材など、見る助けになる情報だけを置く。",
    },
    donts: [
      "作品に影や角丸や枠を付けてカード化しない。作品そのものの形を守る",
      "ホバーで作品を拡大・回転させて見え方を変えない",
      "キャプションを作品の上に重ねて、作品を隠さない",
      "サムネイルの縦横比を無理に揃えて作品を切り取らない",
    ],
    primary: null,
    skeleton: [
      "Header（名前と分類の導線）",
      "作品一覧（大きな画像とキャプション）",
      "作品詳細（Modalまたは詳細ページ）",
      "作家・店舗の短い紹介",
      "Footer",
    ],
    breakOne: "骨格は出発点。順序・幅・寄せのうち一つだけ意図的に崩す（例：一点だけ画面いっぱいに置く、作品の高さと寄せをばらして段差を作る）。作品を切り取らない約束は崩さない",
    suggestedComponents: ["Header", "Footer", "Modal", "Link", "Tabs", "Loading"],
  },
  {
    id: "service-intro",
    category: "layout",
    name: "サービス紹介",
    direction:
      "何ができて、誰のためで、次に何をすればいいかを一画面ずつ言い切るレイアウト。",
    suitable:
      "SaaS、アプリ、事業・サービスの紹介ページ。情緒や世界観が主役の題材では説明が前に出すぎる。",
    tendencies: {
      spacing:
        "一セクション一主張。見出し・短い説明・証拠（画面写真や数値）・次の行動の順に積む。",
      typography:
        "見出しは短く言い切り、本文は2〜3行で切る。長い説明は詳細ページへ送る。",
      color:
        "差し色はCTAと要所の強調だけ。セクションごとに色を変えて賑やかさを作らない。",
    },
    donts: [
      "「革新的なソリューション」のような中身のない言葉を見出しにしない。何ができるかを書く",
      "機能をアイコン付きカードで12個並べる定型に逃げない。主役の機能を大きく見せる",
      "料金と申し込みへの道を隠さない。知りたい情報は探させない",
      "証拠のない数値（導入実績・満足度）を大きく見せない",
    ],
    primary: null,
    skeleton: [
      "Header（サービス名と申し込み導線）",
      "ヒーロー（何ができて誰のためか、主役のCTA）",
      "主役機能の大きな紹介",
      "使い方・証拠（画面・数値・事例）",
      "料金",
      "よくある質問（Accordion）",
      "申し込みCTA",
      "Footer",
    ],
    breakOne: "骨格は出発点。順序・幅・寄せのうち一つだけ意図的に崩す（例：料金や数値を先に見せる、主役機能の画面写真をコンテナ幅を破って置く）。申し込みへの道は崩さない",
    suggestedComponents: ["Header", "Button", "Card", "Accordion", "Tabs", "Footer"],
  },
  {
    id: "admin-list",
    category: "layout",
    name: "管理・一覧",
    direction:
      "探して、比べて、操作する。密度と正確さが正義で、装飾は作業の邪魔になるレイアウト。",
    suitable:
      "管理画面、一覧・検索・絞り込みが主目的のツール。世界観や情緒を売る題材には無味乾燥になる。",
    tendencies: {
      spacing:
        "行の高さと列の揃えを規則的にし、密度は高く保つ。ただしタッチ領域44pxの下限は守る。",
      typography:
        "文字は14px前後で揃え、数字は等幅で右揃え。階層は太さと濃淡で示し、大きさの差は小さく。",
      color:
        "状態の色（成功・警告・エラー）は意味のある場所だけに使う。行の色分けで意味を増やさない。",
      motion:
        "反応は即時。並び替えや絞り込みの結果はアニメーションで待たせない。",
    },
    donts: [
      "一覧を大きなカードの羅列にして、比べられなくしない",
      "状態を色だけで示さない。バッジの文字で意味を添える",
      "削除など取り消せない操作を、通常のボタンと同じ見た目・同じ場所に置かない",
      "空の状態を白紙にしない。次に何をすればいいかを示す",
    ],
    primary: null,
    skeleton: [
      "Header（画面名と主要操作）",
      "検索・絞り込み（InputText・InputSelect）",
      "一覧（Table、状態はBadge）",
      "Pagination",
      "空の状態（EmptyState）",
    ],
    breakOne: "骨格は出発点。ただし管理画面では崩すのは見た目の一点だけ（例：画面名の大きな文字、状態を表す色面の帯）。列の揃え・密度・操作位置は崩さない",
    suggestedComponents: [
      "Table",
      "InputText",
      "InputSelect",
      "Pagination",
      "Badge",
      "Button",
      "EmptyState",
      "Drawer",
    ],
  },

  /* ============================================================
   * Color — 色（5）
   * ============================================================ */
  {
    id: "indigo-white",
    category: "color",
    name: "藍と白",
    direction:
      "深い藍と白の二色で切る。清涼さと信頼を、色数を増やさずに作る配色。",
    suitable:
      "海・水・空に近い題材、医療・教育・公共寄りのサービス、凛とした方向性全般。温かさや賑わいが要る題材では冷たくなる。",
    tendencies: {
      color:
        "地は白、文字は墨色、主役は藍。淡い藍（soft）は選択状態や薄い面にだけ使い、画面を青く染めない。",
      typography:
        "藍の見出しは小さくても効く。大きな面を藍で塗るより、文字と線に藍を使う。",
    },
    donts: [
      "水色のグラデーションで「爽やかさ」を演出しない。藍は一色で使う",
      "藍と競う第二の差し色を足さない。必要な強調は墨色の太さで作る",
      "淡い藍の面の上に白文字を置かない。コントラストが足りない",
    ],
    primary: {
      primary: "#1e4a7a",
      hover: "#173a61",
      active: "#102c4a",
      onPrimary: "#ffffff",
      soft: "#e6edf5",
      softHover: "#d8e3ef",
      softActive: "#c4d5e7",
    },
    surface: {
      background: "#ffffff",
      surface: "#f4f7fa",
      textPrimary: "#1c2733",
      textSecondary: "#4d5b68",
      border: "#d3dde6",
      accent: "#8a5a2b",
    },
    suggestedComponents: ["Button", "Link", "Header", "Badge", "Tabs"],
  },
  {
    id: "tea-ecru",
    category: "color",
    name: "茶と生成り",
    direction:
      "生成りの地に、茶の深さと墨色の締まり。素材の色から引く、落ち着いた配色。",
    suitable:
      "工房、ベーカリー、和菓子、古書・紙ものなど素材感のある題材。先進性や速度感を売る題材には古く響く。",
    tendencies: {
      color:
        "地は生成り、主役は深い茶、文字は墨色。ベージュとテラコッタの定型に落ちないよう、差し色は題材の素材から一色だけ引く。",
      spacing:
        "生成りの地は余白が広いほど効く。面を茶で大きく塗らず、文字と小さな面に使う。",
    },
    donts: [
      "ベージュ地にテラコッタ色、丸いフォント、というカフェ定型の組み合わせにしない",
      "生成りの地に薄い茶色の文字を置かない。本文は墨色でコントラストを守る",
      "茶色の濃淡だけで階層を作らない。太さと大きさでも分ける",
    ],
    primary: {
      primary: "#6b4423",
      hover: "#57371c",
      active: "#432b15",
      onPrimary: "#ffffff",
      soft: "#f3ead9",
      softHover: "#ecdfc6",
      softActive: "#e0cda6",
    },
    surface: {
      background: "#faf6ee",
      surface: "#fffdf8",
      textPrimary: "#2b2620",
      textSecondary: "#5d5347",
      border: "#e0d5c0",
      accent: "#3f5a3a",
    },
    suggestedComponents: ["Button", "Card", "Badge", "Header", "Link"],
  },
  {
    id: "green-earth",
    category: "color",
    name: "緑と土",
    direction:
      "深い緑を主役に、土の色は支えに回す。自然を色で説明せず、深さで示す配色。",
    suitable:
      "農園、園芸、自然食品、アウトドア、環境まわり。都会的な正確さや格式の題材では緩くなる。",
    tendencies: {
      color:
        "主役は深い緑一色。土色や生成りは地と支えに使い、明るい黄緑のグラデーションは使わない。",
      typography:
        "緑の見出しは静かに置く。葉っぱの装飾より、言葉と写真で自然を示す。",
    },
    donts: [
      "黄緑から緑へのグラデーションで「エコ」を演出しない",
      "画面全体を緑の面で染めない。緑は主役のボタンと要所だけ",
      "土色の文字を生成りの地に置いて読めなくしない。本文は墨色",
    ],
    primary: {
      primary: "#2f5d33",
      hover: "#264c2a",
      active: "#1c3a20",
      onPrimary: "#ffffff",
      soft: "#e6efe2",
      softHover: "#d8e6d2",
      softActive: "#c3d9ba",
    },
    surface: {
      background: "#f7f5ee",
      surface: "#ffffff",
      textPrimary: "#232b22",
      textSecondary: "#52604f",
      border: "#d8ddcb",
      accent: "#8a5a2b",
    },
    suggestedComponents: ["Button", "Tag", "Card", "Badge", "Header"],
  },
  {
    id: "black-gold",
    category: "color",
    name: "黒と金",
    direction:
      "黒の面に金の文字。金は塗る色ではなく、線と文字にだけ宿る色として扱う配色。",
    suitable:
      "格式・高級感・夜の題材、老舗や式場、酒や時計など。親しみやすさや明るさが要る題材では重く、近寄りがたくなる。",
    tendencies: {
      color:
        "主役は黒、文字は淡い金。金は面で塗らず、文字・罫線・小さな印にだけ使う。地は白か生成りで、黒の面は要所に絞る。",
      typography:
        "金の文字は字間を開けて静かに置くと効く。小さい文字に金を使うと読めないので、大きさで守る。",
    },
    donts: [
      "金のグラデーション文字・金の面塗りで「高級」を貼り付けない",
      "黒の面を画面全体に広げて、暗くて読めない画面にしない",
      "金色を小さい本文や注釈に使わない。読めない金はただの装飾",
    ],
    primary: {
      primary: "#1a1a1a",
      hover: "#2b2b2b",
      active: "#000000",
      onPrimary: "#e3c878",
      soft: "#f4ecd8",
      softHover: "#ede0c0",
      softActive: "#e3d0a0",
    },
    surface: {
      background: "#faf8f2",
      surface: "#ffffff",
      textPrimary: "#1a1a1a",
      textSecondary: "#5a5548",
      border: "#ddd5c0",
      accent: "#7d641c",
    },
    suggestedComponents: ["Button", "Header", "Footer", "Link", "Modal"],
  },
  {
    id: "soft-pastel",
    category: "color",
    name: "淡いパステル",
    direction:
      "淡い色の面に、濃い色の文字。淡さは面で見せ、読む文字は濃さで守る配色。",
    suitable:
      "子ども・育児、美容、スイーツ、やわらかい世界観の題材。正確さや格式、力強さが要る題材では頼りなく響く。",
    tendencies: {
      color:
        "主役の面は淡いピンク、文字は濃いプラム。淡い色同士を重ねず、文字は必ず濃い色で置く。差し色を増やすより、淡い一色の濃淡で組む。",
      typography:
        "文字は濃いプラムか墨色で、太さは少し強めに。淡い地の上で細い文字は消える。",
    },
    donts: [
      "淡い面の上に白文字や淡い色の文字を置かない。コントラスト4.5:1を下回る",
      "パステル色を何色も並べて虹色にしない。主役は一色の濃淡で組む",
      "淡さを理由にフォーカス輪郭や罫線まで淡くしない。操作の手がかりは濃く残す",
    ],
    primary: {
      primary: "#f2c4ce",
      hover: "#eaaebd",
      active: "#e298ab",
      onPrimary: "#4a1f2e",
      soft: "#fdf0f3",
      softHover: "#fae2e8",
      softActive: "#f5cfd9",
    },
    surface: {
      background: "#fffafb",
      surface: "#ffffff",
      textPrimary: "#3d2430",
      textSecondary: "#6b4a58",
      border: "#ecd3da",
      accent: "#7a4a6b",
    },
    suggestedComponents: ["Button", "Badge", "Tag", "Card", "Toast"],
  },

  /* ============================================================
   * Typography — 文字（4）
   * ============================================================ */
  {
    id: "mincho-heading",
    category: "typography",
    name: "明朝見出し",
    direction:
      "見出しは明朝で格を持たせ、本文はゴシックで読ませる。声色の使い分けで階層を作る文字組み。",
    suitable:
      "静謐な和、重厚なクラシック、読み物など、言葉の格が効く題材。管理画面や速度感の題材では重く響く。",
    tendencies: {
      typography:
        "見出しは明朝で字間を少し開け、太さは中太まで。本文はゴシックで16px前後、行間1.7前後。明朝を本文全体に使わない。",
      spacing:
        "見出しの前後は余白を広く取り、明朝の字面が呼吸できる間隔にする。",
    },
    donts: [
      "明朝を小さい文字やボタンに使わない。細い横画が消えて読めなくなる",
      "見出しを太字で潰さない。明朝の格は太さではなく字間と余白で作る",
      "筆文字風・装飾書体のフォントで「和」や「格」を代用しない",
    ],
    primary: null,
    fonts: { heading: FONT_SERIF, body: FONT_SANS, mono: FONT_MONO },
    suggestedComponents: ["Header", "Breadcrumb", "Link", "List", "Footer"],
  },
  {
    id: "gothic-consistent",
    category: "typography",
    name: "ゴシック一貫",
    direction:
      "書体は一つに絞り、大きさ・太さ・濃淡だけで階層を作る。迷いのない文字組み。",
    suitable:
      "サービス紹介、管理・一覧、店舗・予約など、正確さと速度が要る題材。情緒や格を売る題材では素っ気なくなる。",
    tendencies: {
      typography:
        "見出しも本文もゴシック。見出しは字間を詰めて大きく、本文は16px前後・行間1.7前後。太さは400と700の二段で足りる。",
      spacing:
        "階層は余白の差でも示す。見出しの上は広く、下は狭く、という規則を全画面で守る。",
    },
    donts: [
      "途中で明朝や手書き風を混ぜて雰囲気を足さない。一貫させることが設計",
      "太さを何段階も使い分けて階層を濁らせない",
      "見出しを色で目立たせようとしない。大きさと余白で立てる",
    ],
    primary: null,
    fonts: { heading: FONT_DISPLAY, body: FONT_SANS, mono: FONT_MONO },
    suggestedComponents: ["Header", "Navigation", "Button", "Table", "Form"],
  },
  {
    id: "large-type",
    category: "typography",
    name: "大きな文字",
    direction:
      "文字そのものを画面の主役にする。短い言葉を大きく置き、写真や装飾に頼らない文字組み。",
    suitable:
      "明るいポップ、イベント、キャンペーン、主張の強い紹介ページ。情報量の多い画面や長い読み物には向かない。",
    tendencies: {
      typography:
        "見出しは画面幅に対して大胆に大きく、言葉は短く言い切る。本文は通常の大きさで読みやすさを守り、大きさの落差で階層を作る。",
      spacing:
        "大きな文字の周りは余白を広く取り、他の要素を近づけない。主役は一画面に一つ。",
    },
    donts: [
      "長い文章を大きくしない。大きいのは短い主張だけ",
      "全部の文字を大きくして落差を消さない。本文は普通の大きさに保つ",
      "文字を画像化して大きく見せない。文字は文字として置き、読める・選べる状態を守る",
    ],
    primary: null,
    fonts: { heading: FONT_DISPLAY, body: FONT_SANS, mono: FONT_MONO },
    suggestedComponents: ["Header", "Button", "Badge", "Card", "Footer"],
  },
  {
    id: "mono-accent",
    category: "typography",
    name: "等幅アクセント",
    direction:
      "数字・ラベル・日付に等幅を効かせ、記録と正確さの気配を出す文字組み。",
    suitable:
      "管理・一覧、技術系の題材、凛とした都会、記録や計測が題材にあるもの。温かさや情緒の題材では機械的に響く。",
    tendencies: {
      typography:
        "見出しと本文はゴシック、数字・日時・コード・小さなラベルは等幅。等幅は日本語の本文には使わず、英数字の場所に絞る。",
      spacing:
        "等幅のラベルは字間を少し開けて置くと、記録票のような整いが出る。",
    },
    donts: [
      "日本語の見出しや本文を等幅にしない。字面が崩れて読みにくくなる",
      "等幅を装飾として全画面に散らさない。数字とラベルの場所だけに使う",
      "数字の桁を揃えずに等幅だけ使う、という中途半端をしない。右揃えと桁揃えまで行う",
    ],
    primary: null,
    fonts: {
      heading: FONT_DISPLAY,
      body: FONT_SANS,
      mono: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    },
    suggestedComponents: ["Table", "Badge", "Tag", "List", "Pagination"],
  },

  /* ============================================================
   * Motion — 動き（4）
   * ============================================================ */
  {
    id: "quiet-fade",
    category: "motion",
    name: "静かなフェード",
    direction:
      "現れて、消える。それだけ。移動や跳ねを足さず、透明度の変化で状態を示す動き。",
    suitable:
      "静謐な和、重厚なクラシック、読み物など、静けさが価値の題材。楽しさや速度感を売る題材では物足りない。",
    tendencies: {
      motion:
        "反応150ms、切り替え250ms、モーダル400ms、画面遷移600ms。移動は数pxまで、主役はフェード。イージングは標準の緩やかな減速。",
    },
    donts: [
      "要素を大きく滑らせたり回したりしない。静けさが崩れる",
      "フェードを長くして、操作の反応まで遅らせない。押した反応は150msで返す",
      "スクロールに連動して要素を次々浮かび上がらせる演出を入れない",
    ],
    primary: null,
    motion: {
      response: 150,
      toggle: 250,
      modal: 400,
      transition: 600,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    },
        choreography: [
      "出現はトリガー型（画面に入ったら一度だけ）。スクロール連動で要素を追従させない",
      "staggerは付けないか、付けても40ms刻みで最大3要素。全部が順番に浮かぶ演出にしない",
      "イージングは緩やかな減速。行き過ぎ・弾みは使わない",
    ],
    suggestedComponents: ["Modal", "Toast", "Accordion", "Tabs", "Loading"],
  },
  {
    id: "smooth-move",
    category: "motion",
    name: "滑らかな移動",
    direction:
      "要素が場所を移る様子を見せる。どこから来てどこへ行ったかが分かる、滑らかな移動の動き。",
    suitable:
      "サービス紹介、店舗・予約、管理・一覧など、状態の変化を追わせたい画面。静けさが主役の題材では動きが主張しすぎる。",
    tendencies: {
      motion:
        "反応150ms、切り替え400ms、モーダル400ms、画面遷移600ms。移動とフェードを組み合わせ、減速のイージングで着地させる。",
    },
    donts: [
      "移動の距離を大きくして、目で追う負担を作らない",
      "全ての要素を同時に動かさない。動くのは変化したものだけ",
      "アニメーションの完了まで操作を受け付けない、という待ちを作らない",
    ],
    primary: null,
    motion: {
      response: 150,
      toggle: 400,
      modal: 400,
      transition: 600,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    },
        choreography: [
      "状態変化は移動で示す。開閉・並び替えはtransformとopacityのみで、レイアウトを動かさない",
      "スクロール連動を使う場合は速度比0.85〜1.05の範囲で、主役の写真・面だけに付ける。文字は等速",
      "staggerは60〜90ms刻みで最大4要素。減速イージングで着地させ、完了前でも操作を受け付ける",
    ],
    suggestedComponents: ["Drawer", "Tabs", "Accordion", "Modal", "Navigation"],
  },
  {
    id: "bouncy-response",
    category: "motion",
    name: "弾む反応",
    direction:
      "押したら弾む。少しだけ行き過ぎて戻る動きで、触る楽しさを返す動き。",
    suitable:
      "明るいポップ、子ども向け、イベントやゲーム寄りの題材。格式・静けさ・正確さの題材では軽く響く。",
    tendencies: {
      motion:
        "反応150ms、切り替え250ms、モーダル400ms、画面遷移400ms。行き過ぎるイージングを使い、拡大率は数%までに抑える。",
    },
    donts: [
      "弾む動きを本文や読み物の出現に使わない。読む邪魔になる",
      "拡大率を大きくして、周りの要素を押しのけるような動きにしない",
      "エラーや削除の場面まで弾ませない。深刻な場面は静かに示す",
    ],
    primary: null,
    motion: {
      response: 150,
      toggle: 250,
      modal: 400,
      transition: 400,
      easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    },
        choreography: [
      "弾みは操作への反応（押下・完了・出現の主役）だけ。本文や一覧の出現には使わない",
      "staggerは60ms刻み、拡大率は1.03まで。行き過ぎるイージングは一画面に一箇所",
      "スクロール連動の跳ね・回転は入れない。スクロール中は静かにする",
    ],
    suggestedComponents: ["Button", "Toast", "Badge", "Modal", "Tabs"],
  },
  {
    id: "almost-still",
    category: "motion",
    name: "ほぼ動かない",
    direction:
      "動きは最小限。状態の変化は即座に示し、待たせないことが誠実さになる動き。",
    suitable:
      "管理・一覧、公共・医療寄りのサービス、正確さと速度が要る画面。世界観や楽しさを売る題材では素っ気ない。",
    tendencies: {
      motion:
        "反応150ms、切り替え150ms、モーダル250ms、画面遷移250ms。移動は使わず、短いフェードか即時切り替えに絞る。",
    },
    donts: [
      "装飾のためのアニメーションを足さない。動く理由を言えない動きは入れない",
      "ローディングの演出で待ち時間を長く見せない",
      "動きを消す代わりに、状態変化の手がかりまで消さない。色と文字で示す",
    ],
    primary: null,
    motion: {
      response: 150,
      toggle: 150,
      modal: 250,
      transition: 250,
      easing: "cubic-bezier(0, 0, 0.2, 1)",
    },
        choreography: [
      "出現演出は付けない。結果は即座に表示し、必要な場合だけ150msのフェードで変化を示す",
      "スクロール連動・視差・staggerは使わない。動く理由を言える場所だけ動かす",
      "ローディングは実待ち時間に連動させ、演出で待ちを延ばさない",
    ],
    suggestedComponents: ["Table", "Alert", "Button", "Pagination", "Loading"],
  },
];

export function getType(id) {
  return TYPES.find((type) => type.id === id);
}
