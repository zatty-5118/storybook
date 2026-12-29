import { Accordion, AccordionItem } from "../../components/Accordion/Accordion.jsx";
import { Avatar } from "../../components/Avatar/Avatar.jsx";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import styles from "./LpSections.module.css";

/* LP section examples composed from the existing components.
 * These are patterns, not new components: copy a section and
 * replace the sample copy. Styles live only in
 * LpSections.module.css; this file uses class names only. */

const SectionHeading = ({ eyebrow, title, lead }) => (
  <div className={styles["c-lp-heading"]}>
    {eyebrow ? <Badge label={eyebrow} variant="info" /> : null}
    <h2 className={styles["c-lp-heading__title"]}>{title}</h2>
    {lead ? <p className={styles["c-lp-heading__lead"]}>{lead}</p> : null}
  </div>
);

export const HeroSection = () => (
  <section className={styles["c-lp-hero"]}>
    <div className={styles["c-lp-hero__inner"]}>
      <div className={styles["c-lp-hero__body"]}>
        <Badge label="作例" variant="info" />
        <h2 className={styles["c-lp-hero__title"]}>
          毎日の業務を、
          <br />
          もっと軽く。
        </h2>
        <p className={styles["c-lp-hero__lead"]}>
          予約・顧客・売上をひとつの画面で管理できるサービスの紹介文を置きます。
          誰の、どの手間が、どう減るかを最初に伝えます。
        </p>
        <div className={styles["c-lp-hero__actions"]}>
          <Button size="lg" icon="arrow-right">
            無料で始める
          </Button>
          <Button size="lg" variant="outline">
            資料を見る
          </Button>
        </div>
        <p className={styles["c-lp-hero__note"]}>
          クレジットカード不要・いつでも解約できます（作例の文言です）
        </p>
      </div>
      <div className={styles["c-lp-hero__visual"]} aria-hidden="true">
        <Icon name="calendar" size={32} />
        <span className={styles["c-lp-hero__visual-label"]}>
          画面イメージ（16:9）
        </span>
      </div>
    </div>
  </section>
);

const features = [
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

export const FeaturesSection = () => (
  <section className={styles["c-lp-section"]}>
    <div className={styles["c-lp-section__inner"]}>
      <SectionHeading
        eyebrow="特徴"
        title="現場の手間を減らす3つの仕組み"
        lead="特徴は3件前後に絞り、機能名ではなく得られる結果で書きます。"
      />
      <div className={styles["c-lp-grid"]}>
        {features.map((feature) => (
          <Card
            key={feature.title}
            title={feature.title}
            description={feature.description}
          >
            <span className={styles["c-lp-feature-icon"]}>
              <Icon name={feature.icon} size={24} />
            </span>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const steps = [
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

export const StepsSection = () => (
  <section className={styles["c-lp-section"]}>
    <div className={styles["c-lp-section__inner"]}>
      <SectionHeading
        eyebrow="使い方の流れ"
        title="始めるまで3ステップ"
        lead="申込から利用開始までの手順と、かかる手間を先に見せます。"
      />
      <ol className={styles["c-lp-steps"]}>
        {steps.map((step, index) => (
          <li key={step.title} className={styles["c-lp-steps__item"]}>
            <span className={styles["c-lp-steps__number"]}>{index + 1}</span>
            <h3 className={styles["c-lp-steps__title"]}>{step.title}</h3>
            <p className={styles["c-lp-steps__description"]}>
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const plans = [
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

export const PricingSection = () => (
  <section className={styles["c-lp-section"]}>
    <div className={styles["c-lp-section__inner"]}>
      <SectionHeading
        eyebrow="料金"
        title="店舗の規模に合わせた料金"
        lead="価格は作例です。税込・税抜の別と、無料期間の条件を必ず添えます。"
      />
      <div className={styles["c-lp-grid"]}>
        {plans.map((plan) => (
          <Card
            key={plan.name}
            variant={plan.recommended ? "shadow" : "outline"}
            title={plan.name}
            description={plan.description}
          >
            <div className={styles["c-lp-price"]}>
              {plan.recommended ? (
                <Badge label="おすすめ" variant="success" />
              ) : null}
              <p className={styles["c-lp-price__amount"]}>{plan.price}</p>
              <Button
                variant={plan.recommended ? "primary" : "outline"}
              >
                このプランで始める
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const testimonials = [
  {
    name: "山田さん",
    role: "美容室オーナー（作例）",
    color: "blue",
    quote:
      "予約の電話対応が減って、接客に集中できる時間が増えました。",
  },
  {
    name: "佐藤さん",
    role: "整体院 院長（作例）",
    color: "green",
    quote:
      "リマインドのおかげで、無断キャンセルが目に見えて減りました。",
  },
  {
    name: "鈴木さん",
    role: "カフェ店長（作例）",
    color: "amber",
    quote: "設定はその日のうちに終わり、翌日から予約を受け付けられました。",
  },
];

export const TestimonialsSection = () => (
  <section className={styles["c-lp-section"]}>
    <div className={styles["c-lp-section__inner"]}>
      <SectionHeading
        eyebrow="導入事例"
        title="使っている人の声"
        lead="人名と肩書きは作例です。実在の声を載せるときは許可と出典を確認します。"
      />
      <div className={styles["c-lp-grid"]}>
        {testimonials.map((item) => (
          <Card key={item.name} description={item.quote}>
            <div className={styles["c-lp-person"]}>
              <Avatar name={item.name} color={item.color} />
              <div>
                <p className={styles["c-lp-person__name"]}>{item.name}</p>
                <p className={styles["c-lp-person__role"]}>{item.role}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const stats = [
  { value: "1,200店舗", label: "導入店舗数（作例）" },
  { value: "98%", label: "継続利用率（作例）" },
  { value: "月20時間", label: "削減できた事務時間（作例）" },
  { value: "4.6 / 5.0", label: "利用者満足度（作例）" },
];

export const StatsSection = () => (
  <section className={styles["c-lp-section"]}>
    <div className={styles["c-lp-section__inner"]}>
      <SectionHeading
        eyebrow="数値の実績"
        title="数字で見る導入の効果"
        lead="数値はすべて作例です。実績を載せるときは集計期間と母数を添えます。"
      />
      <div className={styles["c-lp-stats"]}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles["c-lp-stats__item"]}>
            <p className={styles["c-lp-stats__value"]}>{stat.value}</p>
            <p className={styles["c-lp-stats__label"]}>{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const FaqSection = () => (
  <section className={styles["c-lp-section"]}>
    <div className={styles["c-lp-section__inner-narrow"]}>
      <SectionHeading
        eyebrow="FAQ"
        title="よくある質問"
        lead="申込前に多い疑問へ先に答え、問い合わせの手間を減らします。"
      />
      <Accordion defaultOpen={["trial"]}>
        <AccordionItem value="trial" title="無料期間はありますか">
          作例の回答です。期間と、期間終了後に自動で有料へ移るかどうかを明記します。
        </AccordionItem>
        <AccordionItem value="migration" title="今の予約データは移せますか">
          作例の回答です。移行できる形式と、サポートの範囲を書きます。
        </AccordionItem>
        <AccordionItem value="cancel" title="解約はいつでもできますか">
          作例の回答です。解約の手順と、データの扱いを書きます。
        </AccordionItem>
      </Accordion>
    </div>
  </section>
);

export const CtaSection = () => (
  <section className={styles["c-lp-cta"]}>
    <div className={styles["c-lp-cta__inner"]}>
      <h2 className={styles["c-lp-cta__title"]}>
        まずは無料で試してみませんか
      </h2>
      <p className={styles["c-lp-cta__lead"]}>
        ページの最後では、次に押すボタンを1つに絞って置きます。
      </p>
      <div className={styles["c-lp-cta__actions"]}>
        <Button size="lg" variant="inverse" icon="arrow-right">
          無料で始める
        </Button>
      </div>
    </div>
  </section>
);
