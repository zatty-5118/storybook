import { Accordion, AccordionItem } from "../../components/Accordion/Accordion.jsx";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import { Eyebrow, SectionHeading, Phrase } from "./shared.jsx";
import styles from "./Themes.module.css";

const padIndex = (index) => String(index + 1).padStart(2, "0");

/* Campaign theme: a strong red primary, the deadline and the
 * offer figures at hero scale, and the CTA repeated through
 * the page. This absorbs the former LP sections. Copy,
 * prices and figures are samples. Styles live only in
 * Themes.module.css. */

export const CampaignHeroSection = () => (
  <section className={styles["c-theme-hero"]}>
    <div className={styles["c-theme-hero__inner"]}>
      <Eyebrow label="Campaign（作例）" />
      <div className={styles["c-theme-hero__grid"]}>
        <div className={styles["c-theme-hero__body"]}>
          <h2 className={styles["c-theme-hero__title"]}>
            <span className={styles["c-theme-hero__title-phrase"]}>
              今だけ、
            </span>
            <br />
            <span className={styles["c-theme-hero__title-phrase"]}>
              初月無料。
            </span>
          </h2>
          <p className={styles["c-theme-deadline"]}>
            <span className={styles["c-theme-deadline__value"]}>
              1月31日まで
            </span>
            <span className={styles["c-theme-deadline__label"]}>
              申込期限（作例）。期限と条件は最初に見せます。
            </span>
          </p>
          <div className={styles["c-theme-hero__actions"]}>
            <Button size="lg" icon="arrow-right">
              無料で始める
            </Button>
            <Button size="lg" variant="outline">
              条件を見る
            </Button>
          </div>
          <p className={styles["c-theme-hero__note"]}>
            クレジットカード不要・いつでも解約できます（作例の文言です）
          </p>
        </div>
        <figure className={styles["c-theme-hero__figure"]}>
          <div className={styles["c-theme-hero__visual"]} aria-hidden="true">
            <Icon name="calendar" size={32} />
          </div>
          <figcaption className={styles["c-theme-hero__caption"]}>
            Fig. 01 — キャンペーンイメージ（16:9、作例）
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
);

const benefits = [
  {
    icon: "calendar",
    title: "初月の利用料が無料",
    description: "対象プランの初月分を無料にします（作例の条件です）。",
  },
  {
    icon: "bell",
    title: "初期費用も無料",
    description: "導入時の設定サポートまで含みます（作例の条件です）。",
  },
  {
    icon: "search",
    title: "解約はいつでも可能",
    description: "無料期間中の解約でも料金はかかりません（作例）。",
  },
];

export const CampaignBenefitsSection = () => (
  <section className={styles["c-theme-section"]}>
    <div className={styles["c-theme-section__inner"]}>
      <SectionHeading
        index="01"
        eyebrow="Benefits"
        title={
          <>
            <Phrase>特典は</Phrase>
            <Phrase>3つ</Phrase>
          </>
        }
        lead="特典は3件前後に絞り、番号と罫線だけで区切ります。条件の細部は料金・条件の節にまとめます。"
      />
      <div className={styles["c-theme-index"]}>
        {benefits.map((benefit, index) => (
          <article key={benefit.title} className={styles["c-theme-index__item"]}>
            <p className={styles["c-theme-index__number"]}>{padIndex(index)}</p>
            <h3 className={styles["c-theme-index__title"]}>
              <span className={styles["c-theme-index__icon"]}>
                <Icon name={benefit.icon} size={20} />
              </span>
              {benefit.title}
            </h3>
            <p className={styles["c-theme-index__description"]}>
              {benefit.description}
            </p>
          </article>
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

export const CampaignStepsSection = () => (
  <section className={styles["c-theme-section"]}>
    <div className={styles["c-theme-section__inner"]}>
      <SectionHeading
        index="02"
        eyebrow="How It Works"
        title={<Phrase>始めるまで3ステップ</Phrase>}
        lead="申込から利用開始までの手順と、かかる手間を先に見せます。"
      />
      <ol className={styles["c-theme-steps"]}>
        {steps.map((step, index) => (
          <li key={step.title} className={styles["c-theme-steps__item"]}>
            <p className={styles["c-theme-steps__number"]}>{padIndex(index)}</p>
            <div className={styles["c-theme-steps__body"]}>
              <h3 className={styles["c-theme-steps__title"]}>{step.title}</h3>
              <p className={styles["c-theme-steps__description"]}>
                {step.description}
              </p>
            </div>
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

export const CampaignPricingSection = () => (
  <section className={styles["c-theme-section"]}>
    <div className={styles["c-theme-section__inner"]}>
      <SectionHeading
        index="03"
        eyebrow="Pricing"
        title={
          <>
            <Phrase>料金と</Phrase>
            <Phrase>条件</Phrase>
          </>
        }
        lead="価格は作例です。箱で囲むのは料金だけにし、推奨プランは1つだけ影とバッジと価格の色で示します。無料の条件と期限、税込・税抜の別を必ず添えます。"
      />
      <div className={styles["c-theme-plans"]}>
        {plans.map((plan) => (
          <Card
            key={plan.name}
            title={plan.name}
            description={plan.description}
            variant={plan.recommended ? "shadow" : "outline"}
            className={
              plan.recommended
                ? `${styles["c-theme-plan"]} ${styles["c-theme-plan--recommended"]}`
                : styles["c-theme-plan"]
            }
          >
            <div className={styles["c-theme-plan__detail"]}>
              {plan.recommended ? (
                <Badge label="おすすめ" variant="info" />
              ) : null}
              <p className={styles["c-theme-plan__price"]}>{plan.price}</p>
              <Button variant={plan.recommended ? "primary" : "outline"}>
                このプランで始める
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export const CampaignFaqSection = () => (
  <section className={styles["c-theme-section"]}>
    <div className={styles["c-theme-section__inner-narrow"]}>
      <SectionHeading
        index="04"
        eyebrow="FAQ"
        title={<Phrase>よくある質問</Phrase>}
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

export const CampaignCtaSection = () => (
  <section className={styles["c-theme-cta"]}>
    <div className={styles["c-theme-cta__inner"]}>
      <Eyebrow index="05" label="Get Started" inverse />
      <h2 className={styles["c-theme-cta__title"]}>
        <span className={styles["c-theme-cta__title-phrase"]}>
          期限の前に、
        </span>
        <br />
        <span className={styles["c-theme-cta__title-phrase"]}>
          まずは無料で
        </span>
      </h2>
      <p className={styles["c-theme-cta__lead"]}>
        ページの最後では、次に押すボタンを1つに絞って置きます。期限は作例です。
      </p>
      <div className={styles["c-theme-cta__actions"]}>
        <Button size="lg" variant="inverse" icon="arrow-right">
          無料で始める
        </Button>
      </div>
    </div>
  </section>
);

export const CampaignOverview = () => (
  <div className={`${styles["c-theme"]} ${styles["c-theme--campaign"]}`}>
    <CampaignHeroSection />
    <CampaignBenefitsSection />
    <CampaignStepsSection />
    <CampaignPricingSection />
    <CampaignFaqSection />
    <CampaignCtaSection />
  </div>
);
