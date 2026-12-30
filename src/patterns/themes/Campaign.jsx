import { Accordion, AccordionItem } from "../../components/Accordion/Accordion.jsx";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import { Phrase } from "./shared.jsx";
import styles from "./Themes.module.css";

/* Campaign theme: a strong red primary. The skeleton is
 * built to move the reader to apply, unlike the other
 * themes: a deadline band on top, a centred hero with the
 * offer price, coupon tickets for the benefits, steps joined
 * by arrows, struck-through prices, the CTA repeated through
 * the page and a sticky bar at the bottom, with the notes
 * spelled out. This absorbs the former LP sections. Copy,
 * prices and figures are samples. Styles live only in
 * Themes.module.css; this file uses class names only. */

export const CampaignHeroSection = () => (
  <section className={styles["c-camp-hero"]}>
    <p className={styles["c-camp-deadline-band"]}>
      <Icon name="calendar" size={20} />
      <span>
        申込期限は<strong>1月31日まで</strong>（作例）
      </span>
      <span className={styles["c-camp-deadline-band__rest"]}>
        あと12日
      </span>
    </p>
    <div className={styles["c-camp-hero__inner"]}>
      <Badge label="期間限定キャンペーン（作例）" variant="error" />
      <h2 className={styles["c-camp-hero__title"]}>
        <Phrase>今だけ、</Phrase>
        <Phrase>初月無料。</Phrase>
      </h2>
      <p className={styles["c-camp-hero__offer"]}>
        <span className={styles["c-camp-price__before"]}>月額 5,980円</span>
        <span className={styles["c-camp-hero__arrow"]} aria-hidden="true">
          <Icon name="arrow-right" size={28} />
        </span>
        <span className={styles["c-camp-hero__price"]}>
          初月 <strong>0円</strong>
        </span>
      </p>
      <p className={styles["c-camp-hero__lead"]}>
        対象プランの初月利用料と初期費用が無料になります（作例の条件です）。
      </p>
      <div className={styles["c-camp-cta-row"]}>
        <Button size="lg" icon="arrow-right">
          無料で始める
        </Button>
      </div>
      <p className={styles["c-camp-note"]}>
        クレジットカード不要・いつでも解約できます（作例の文言です）
      </p>
    </div>
  </section>
);

const benefits = [
  {
    title: "初月の利用料が無料",
    description: "対象プランの初月分を無料にします（作例の条件です）。",
    value: "0円",
    valueLabel: "初月",
  },
  {
    title: "初期費用も無料",
    description: "導入時の設定サポートまで含みます（作例の条件です）。",
    value: "0円",
    valueLabel: "初期費用",
  },
  {
    title: "解約はいつでも可能",
    description: "無料期間中の解約でも料金はかかりません（作例）。",
    value: "0円",
    valueLabel: "解約金",
  },
];

export const CampaignBenefitsSection = () => (
  <section className={styles["c-camp-section"]}>
    <div className={styles["c-camp-section__inner"]}>
      <div className={styles["c-camp-heading"]}>
        <Badge label="Benefits" variant="error" />
        <h2 className={styles["c-camp-heading__title"]}>
          <Phrase>特典は</Phrase>
          <Phrase>3つ</Phrase>
        </h2>
        <p className={styles["c-camp-heading__lead"]}>
          特典はクーポンの形で見せ、金額の得を一目で伝えます。条件の細部は料金・条件の節にまとめます。
        </p>
      </div>
      <div className={styles["c-camp-coupons"]}>
        {benefits.map((benefit) => (
          <article key={benefit.title} className={styles["c-camp-coupon"]}>
            <div className={styles["c-camp-coupon__body"]}>
              <h3 className={styles["c-camp-coupon__title"]}>
                {benefit.title}
              </h3>
              <p className={styles["c-camp-coupon__description"]}>
                {benefit.description}
              </p>
            </div>
            <div className={styles["c-camp-coupon__stub"]}>
              <p className={styles["c-camp-coupon__value-label"]}>
                {benefit.valueLabel}
              </p>
              <p className={styles["c-camp-coupon__value"]}>{benefit.value}</p>
            </div>
          </article>
        ))}
      </div>
      <div className={styles["c-camp-cta-row"]}>
        <Button size="lg" icon="arrow-right">
          無料で始める
        </Button>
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

export const CampaignStepsSection = () => (
  <section className={styles["c-camp-section"]}>
    <div className={styles["c-camp-section__inner"]}>
      <div className={styles["c-camp-heading"]}>
        <Badge label="How It Works" variant="error" />
        <h2 className={styles["c-camp-heading__title"]}>
          <Phrase>始めるまで</Phrase>
          <Phrase>3ステップ</Phrase>
        </h2>
        <p className={styles["c-camp-heading__lead"]}>
          申込から利用開始までの手順と、かかる手間を先に見せます。
        </p>
      </div>
      <ol className={styles["c-camp-steps"]}>
        {steps.map((step, index) => (
          <li key={step.title} className={styles["c-camp-steps__item"]}>
            <p className={styles["c-camp-steps__number"]}>{index + 1}</p>
            <h3 className={styles["c-camp-steps__title"]}>{step.title}</h3>
            <p className={styles["c-camp-steps__description"]}>
              {step.description}
            </p>
            {index < steps.length - 1 ? (
              <span className={styles["c-camp-steps__arrow"]} aria-hidden="true">
                <Icon name="arrow-right" size={24} />
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const plans = [
  {
    name: "ライト",
    before: "月額 2,980円",
    price: "初月 0円",
    after: "2か月目から月額 2,980円（税込、作例）",
    description: "まずは予約管理だけ始めたい店舗向けです。",
    recommended: false,
  },
  {
    name: "スタンダード",
    before: "月額 5,980円",
    price: "初月 0円",
    after: "2か月目から月額 5,980円（税込、作例）",
    description: "リマインド送信と顧客管理まで使える基本プランです。",
    recommended: true,
  },
  {
    name: "プロ",
    before: "月額 11,980円",
    price: "初月 0円",
    after: "2か月目から月額 11,980円（税込、作例）",
    description: "複数店舗と権限管理が必要な事業者向けです。",
    recommended: false,
  },
];

export const CampaignPricingSection = () => (
  <section className={styles["c-camp-section"]}>
    <div className={styles["c-camp-section__inner"]}>
      <div className={styles["c-camp-heading"]}>
        <Badge label="Pricing" variant="error" />
        <h2 className={styles["c-camp-heading__title"]}>
          <Phrase>料金と</Phrase>
          <Phrase>条件</Phrase>
        </h2>
        <p className={styles["c-camp-heading__lead"]}>
          価格は作例です。通常価格に打ち消し線を引き、キャンペーン価格を大きく見せます。無料の条件と期限、税込・税抜の別を必ず添えます。
        </p>
      </div>
      <div className={styles["c-camp-plans"]}>
        {plans.map((plan) => (
          <Card
            key={plan.name}
            title={plan.name}
            description={plan.description}
            variant={plan.recommended ? "shadow" : "outline"}
            className={
              plan.recommended
                ? `${styles["c-camp-plan"]} ${styles["c-camp-plan--recommended"]}`
                : styles["c-camp-plan"]
            }
          >
            <div className={styles["c-camp-plan__detail"]}>
              {plan.recommended ? <Badge label="おすすめ" /> : null}
              <p className={styles["c-camp-price__before"]}>{plan.before}</p>
              <p className={styles["c-camp-plan__price"]}>{plan.price}</p>
              <p className={styles["c-camp-note"]}>{plan.after}</p>
              <Button variant={plan.recommended ? "primary" : "outline"}>
                このプランで始める
              </Button>
            </div>
          </Card>
        ))}
      </div>
      <ul className={styles["c-camp-notes"]}>
        <li>※ 価格と条件はすべて作例です。</li>
        <li>※ 無料期間の終了後は、通常料金が自動で請求されます（作例）。</li>
        <li>※ 期限までに申し込んだ場合に限ります（作例）。</li>
      </ul>
    </div>
  </section>
);

export const CampaignFaqSection = () => (
  <section className={styles["c-camp-section"]}>
    <div className={styles["c-camp-section__inner-narrow"]}>
      <div className={styles["c-camp-heading"]}>
        <Badge label="FAQ" variant="error" />
        <h2 className={styles["c-camp-heading__title"]}>
          <Phrase>よくある質問</Phrase>
        </h2>
        <p className={styles["c-camp-heading__lead"]}>
          申込前に多い疑問へ先に答え、問い合わせの手間を減らします。
        </p>
      </div>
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
      <div className={styles["c-camp-cta-row"]}>
        <Button size="lg" icon="arrow-right">
          無料で始める
        </Button>
      </div>
    </div>
  </section>
);

export const CampaignCtaSection = () => (
  <section className={styles["c-camp-closing"]}>
    <div className={styles["c-camp-closing__inner"]}>
      <p className={styles["c-camp-closing__deadline"]}>
        申込期限 1月31日まで（作例）
      </p>
      <h2 className={styles["c-camp-closing__title"]}>
        <Phrase>期限の前に、</Phrase>
        <Phrase>まずは無料で</Phrase>
      </h2>
      <div className={styles["c-camp-cta-row"]}>
        <Button size="lg" variant="inverse" icon="arrow-right">
          無料で始める
        </Button>
      </div>
      <ul className={styles["c-camp-notes"]}>
        <li>※ 価格と条件はすべて作例です。</li>
        <li>※ 無料期間中の解約でも料金はかかりません（作例）。</li>
      </ul>
    </div>
  </section>
);

export const CampaignStickyBar = () => (
  <div className={styles["c-camp-sticky"]}>
    <p className={styles["c-camp-sticky__text"]}>
      <strong>初月無料</strong>は1月31日まで（作例）
    </p>
    <Button icon="arrow-right">無料で始める</Button>
  </div>
);

export const CampaignOverview = () => (
  <div className={`${styles["c-theme"]} ${styles["c-theme--campaign"]}`}>
    <CampaignHeroSection />
    <CampaignBenefitsSection />
    <CampaignStepsSection />
    <CampaignPricingSection />
    <CampaignFaqSection />
    <CampaignCtaSection />
    <CampaignStickyBar />
  </div>
);
