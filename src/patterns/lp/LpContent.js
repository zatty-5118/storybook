/* Shared sample copy for the LP section pattern variants
 * (Bento / dark / asymmetric split). The wording, prices,
 * figures, and names match the editorial variant in
 * LpSections.jsx so the candidates can be compared on layout
 * alone. Everything here is sample copy, not real data. */

export const heroLead =
  "予約・顧客・売上をひとつの画面で管理できるサービスの紹介文を置きます。誰の、どの手間が、どう減るかを最初に伝えます。";

export const heroNote =
  "クレジットカード不要・いつでも解約できます（作例の文言です）";

export const features = [
  {
    icon: "calendar",
    title: "予約をまとめて管理",
    description: "電話・Web・店頭の予約を同じ一覧で確認できます。",
  },
  {
    icon: "bell",
    title: "リマインドを自動送信",
    description: "来店前のお知らせを自動で送り、無断キャンセルを減らします。",
  },
  {
    icon: "search",
    title: "顧客情報をすぐ検索",
    description: "名前や電話番号から来店履歴をその場で開けます。",
  },
];

export const steps = [
  {
    title: "アカウントを作る",
    description: "メールアドレスを登録するだけで始められます。",
  },
  {
    title: "店舗情報を入れる",
    description: "営業時間とメニューを設定します。移行の相談もできます。",
  },
  {
    title: "予約を受け付ける",
    description: "公開ページのURLを共有すれば、その日から使えます。",
  },
];

export const plans = [
  {
    name: "ライト",
    price: "月額 2,980円",
    description: "まずは予約管理だけ始めたい店舗向けです。",
    recommended: false,
  },
  {
    name: "スタンダード",
    price: "月額 5,980円",
    description: "リマインド送信と顧客管理まで使える基本プランです。",
    recommended: true,
  },
  {
    name: "プロ",
    price: "月額 11,980円",
    description: "複数店舗と権限管理が必要な事業者向けです。",
    recommended: false,
  },
];

export const testimonials = [
  {
    name: "山田さん",
    role: "美容室オーナー（作例）",
    color: "blue",
    quote: "予約の電話対応が減って、接客に集中できる時間が増えました。",
  },
  {
    name: "佐藤さん",
    role: "整体院 院長（作例）",
    color: "green",
    quote: "リマインドのおかげで、無断キャンセルが目に見えて減りました。",
  },
  {
    name: "鈴木さん",
    role: "カフェ店長（作例）",
    color: "amber",
    quote: "設定はその日のうちに終わり、翌日から予約を受け付けられました。",
  },
];

export const stats = [
  { value: "1,200店舗", label: "導入店舗数（作例）" },
  { value: "98%", label: "継続利用率（作例）" },
  { value: "月20時間", label: "削減できた事務時間（作例）" },
  { value: "4.6 / 5.0", label: "利用者満足度（作例）" },
];

export const faqs = [
  {
    value: "trial",
    title: "無料期間はありますか",
    answer:
      "作例の回答です。期間と、期間終了後に自動で有料へ移るかどうかを明記します。",
  },
  {
    value: "migration",
    title: "今の予約データは移せますか",
    answer: "作例の回答です。移行できる形式と、サポートの範囲を書きます。",
  },
  {
    value: "cancel",
    title: "解約はいつでもできますか",
    answer: "作例の回答です。解約の手順と、データの扱いを書きます。",
  },
];
