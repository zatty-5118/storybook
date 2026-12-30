import {
  Title,
  Subtitle,
  Description,
  Stories,
} from "@storybook/addon-docs/blocks";
import {
  CampaignOverview,
  CampaignHeroSection,
  CampaignBenefitsSection,
  CampaignStepsSection,
  CampaignPricingSection,
  CampaignFaqSection,
  CampaignCtaSection,
} from "./Campaign.jsx";
import styles from "./Themes.module.css";

/* Show code carries the full section markup, with the existing
 * components visible as components, so a section can be copied
 * as it is shown. Class names are written plainly here. */

const patternDescription = [
  "キャンペーンページを、既存コンポーネントの組み合わせで組んだ作例です。全体と各セクションの順に載せています。",
  "",
  "期間限定の申込・購入へつなぐキャンペーンページで使います。必要なセクションだけを写して、作例の文言と数値を差し替えます。価格・期限・数値はすべて作例です。",
  "",
  "プライマリーは強い赤で、期限と特典の数字を大きく見せ、CTAをページの要所に繰り返し置きます。見出しは左寄せで番号と英字ラベルと細い罫線を添え、箱で囲むのは料金だけです。コンテンツの面は最大1200px、文章の面は最大720pxです。上部ツールバーのPC／SPでレイアウトを切り替えられ、SPでは列が縦に積み重なります。",
].join("\n");

const meta = {
  title: "Patterns/キャンペーン",
  tags: ["autodocs"],
  /* PC/SP follows the toolbar, not the window: the frame is
   * given the layout width (1248px for PC, 375px for SP) and
   * scrolls sideways inside a narrow screen, so choosing PC
   * on a phone still shows the PC layout. The sb-layout-*
   * classes mark the chosen layout, like Header and Footer;
   * the frame styles live in storybook-only.css. */
  decorators: [
    (Story, context) => {
      const isSP = context.globals.deviceType === "sp";
      return (
        <div
          className={
            isSP
              ? "sb-pattern-scroll sb-layout-sp"
              : "sb-pattern-scroll sb-layout-pc"
          }
        >
          <div className={isSP ? "sb-pattern-frame-sp" : "sb-pattern-frame-pc"}>
            <Story />
          </div>
        </div>
      );
    },
  ],
  parameters: {
    docs: {
      description: {
        component: patternDescription,
      },
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Description />
          <Stories />
        </>
      ),
    },
  },
};

export default meta;

const story = (render, description, code, language = "jsx") => ({
  render,
  parameters: {
    docs: {
      description: { story: description },
      source: { code, language },
    },
  },
});

export const Overview = story(
  () => (
    <div className="sb-pattern-overview">
      <CampaignOverview />
    </div>
  ),
  "キャンペーンページ全体を通しで見る形です。\n高さを出した枠の中でスクロールします。ヒーロー、特典、流れ、料金・条件、FAQ、CTAの順に並びます。\n各セクションの組み方は下の個別ストーリーに載せています。上部ツールバーのPC／SPでレイアウトを切り替えられます。",
  `export const CampaignOverview = () => (
  <div className="c-theme c-theme--campaign">
    <CampaignHeroSection />
    <CampaignBenefitsSection />
    <CampaignStepsSection />
    <CampaignPricingSection />
    <CampaignFaqSection />
    <CampaignCtaSection />
  </div>
);`,
);

export const Hero = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--campaign"]}`}>
      <CampaignHeroSection />
    </div>
  ),
  "ページの最初に置く訴求の面です。\n淡色の面に英字ラベルと罫線、大きな見出しと期限を左寄せで置きます。期限と条件は最初に見せ、CTAは主と副の2つまで置きます。\n広い幅では図版が少しだけ見出しの下へ入り込み、狭い幅では重なりを外して縦に積みます。",
  `import { Accordion, AccordionItem } from "../../components/Accordion/Accordion.jsx";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";

const Eyebrow = ({ index, label, inverse = false }) => (
  <p className={inverse ? "c-theme-eyebrow c-theme-eyebrow--inverse" : "c-theme-eyebrow"}>
    <span className="c-theme-eyebrow__label">
      {index ? \`\${index} — \` : null}
      {label}
    </span>
    <span className="c-theme-eyebrow__rule" aria-hidden="true" />
  </p>
);

const SectionHeading = ({ index, eyebrow, title, lead }) => (
  <div className="c-theme-heading">
    <Eyebrow index={index} label={eyebrow} />
    <h2 className="c-theme-heading__title">{title}</h2>
    {lead ? <p className="c-theme-heading__lead">{lead}</p> : null}
  </div>
);

const Phrase = ({ children }) => (
  <span className="c-theme-heading__title-phrase">{children}</span>
);

const padIndex = (index) => String(index + 1).padStart(2, "0");

export const CampaignHeroSection = () => (
  <section className={"c-theme-hero"}>
    <div className={"c-theme-hero__inner"}>
      <Eyebrow label="Campaign（作例）" />
      <div className={"c-theme-hero__grid"}>
        <div className={"c-theme-hero__body"}>
          <h2 className={"c-theme-hero__title"}>
            <span className={"c-theme-hero__title-phrase"}>
              今だけ、
            </span>
            <br />
            <span className={"c-theme-hero__title-phrase"}>
              初月無料。
            </span>
          </h2>
          <p className={"c-theme-deadline"}>
            <span className={"c-theme-deadline__value"}>
              1月31日まで
            </span>
            <span className={"c-theme-deadline__label"}>
              申込期限（作例）。期限と条件は最初に見せます。
            </span>
          </p>
          <div className={"c-theme-hero__actions"}>
            <Button size="lg" icon="arrow-right">
              無料で始める
            </Button>
            <Button size="lg" variant="outline">
              条件を見る
            </Button>
          </div>
          <p className={"c-theme-hero__note"}>
            クレジットカード不要・いつでも解約できます（作例の文言です）
          </p>
        </div>
        <figure className={"c-theme-hero__figure"}>
          <div className={"c-theme-hero__visual"} aria-hidden="true">
            <Icon name="calendar" size={32} />
          </div>
          <figcaption className={"c-theme-hero__caption"}>
            Fig. 01 — キャンペーンイメージ（16:9、作例）
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--campaign"><CampaignHeroSection /></div> */`,
);

export const Benefits = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--campaign"]}`}>
      <CampaignBenefitsSection />
    </div>
  ),
  "特典を番号付きの索引として並べる形です。\nカードの枠は使わず、01・02・03の番号と罫線だけで区切ります。条件の細部は料金・条件の節にまとめます。\nアイコンはIconコンポーネントを使います。",
  `import { Accordion, AccordionItem } from "../../components/Accordion/Accordion.jsx";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";

const Eyebrow = ({ index, label, inverse = false }) => (
  <p className={inverse ? "c-theme-eyebrow c-theme-eyebrow--inverse" : "c-theme-eyebrow"}>
    <span className="c-theme-eyebrow__label">
      {index ? \`\${index} — \` : null}
      {label}
    </span>
    <span className="c-theme-eyebrow__rule" aria-hidden="true" />
  </p>
);

const SectionHeading = ({ index, eyebrow, title, lead }) => (
  <div className="c-theme-heading">
    <Eyebrow index={index} label={eyebrow} />
    <h2 className="c-theme-heading__title">{title}</h2>
    {lead ? <p className="c-theme-heading__lead">{lead}</p> : null}
  </div>
);

const Phrase = ({ children }) => (
  <span className="c-theme-heading__title-phrase">{children}</span>
);

const padIndex = (index) => String(index + 1).padStart(2, "0");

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
  <section className={"c-theme-section"}>
    <div className={"c-theme-section__inner"}>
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
      <div className={"c-theme-index"}>
        {benefits.map((benefit, index) => (
          <article key={benefit.title} className={"c-theme-index__item"}>
            <p className={"c-theme-index__number"}>{padIndex(index)}</p>
            <h3 className={"c-theme-index__title"}>
              <span className={"c-theme-index__icon"}>
                <Icon name={benefit.icon} size={20} />
              </span>
              {benefit.title}
            </h3>
            <p className={"c-theme-index__description"}>
              {benefit.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--campaign"><CampaignBenefitsSection /></div> */`,
);

export const Steps = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--campaign"]}`}>
      <CampaignStepsSection />
    </div>
  ),
  "申込から利用開始までの流れです。\n罫線で区切った横一列の行に、大きな番号を添えて並べます。手順は3つ前後にまとめます。",
  `import { Accordion, AccordionItem } from "../../components/Accordion/Accordion.jsx";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";

const Eyebrow = ({ index, label, inverse = false }) => (
  <p className={inverse ? "c-theme-eyebrow c-theme-eyebrow--inverse" : "c-theme-eyebrow"}>
    <span className="c-theme-eyebrow__label">
      {index ? \`\${index} — \` : null}
      {label}
    </span>
    <span className="c-theme-eyebrow__rule" aria-hidden="true" />
  </p>
);

const SectionHeading = ({ index, eyebrow, title, lead }) => (
  <div className="c-theme-heading">
    <Eyebrow index={index} label={eyebrow} />
    <h2 className="c-theme-heading__title">{title}</h2>
    {lead ? <p className="c-theme-heading__lead">{lead}</p> : null}
  </div>
);

const Phrase = ({ children }) => (
  <span className="c-theme-heading__title-phrase">{children}</span>
);

const padIndex = (index) => String(index + 1).padStart(2, "0");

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
  <section className={"c-theme-section"}>
    <div className={"c-theme-section__inner"}>
      <SectionHeading
        index="02"
        eyebrow="How It Works"
        title={<Phrase>始めるまで3ステップ</Phrase>}
        lead="申込から利用開始までの手順と、かかる手間を先に見せます。"
      />
      <ol className={"c-theme-steps"}>
        {steps.map((step, index) => (
          <li key={step.title} className={"c-theme-steps__item"}>
            <p className={"c-theme-steps__number"}>{padIndex(index)}</p>
            <div className={"c-theme-steps__body"}>
              <h3 className={"c-theme-steps__title"}>{step.title}</h3>
              <p className={"c-theme-steps__description"}>
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--campaign"><CampaignStepsSection /></div> */`,
);

export const Pricing = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--campaign"]}`}>
      <CampaignPricingSection />
    </div>
  ),
  "料金プランをCardの箱で比べる形です。\n箱で囲むのはページ全体で料金だけにし、推奨プランは1つだけ太い上罫線と影とバッジと価格の色で示します。\n価格は作例であり、無料の条件と期限、税込・税抜の別を必ず添えます。",
  `import { Accordion, AccordionItem } from "../../components/Accordion/Accordion.jsx";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";

const Eyebrow = ({ index, label, inverse = false }) => (
  <p className={inverse ? "c-theme-eyebrow c-theme-eyebrow--inverse" : "c-theme-eyebrow"}>
    <span className="c-theme-eyebrow__label">
      {index ? \`\${index} — \` : null}
      {label}
    </span>
    <span className="c-theme-eyebrow__rule" aria-hidden="true" />
  </p>
);

const SectionHeading = ({ index, eyebrow, title, lead }) => (
  <div className="c-theme-heading">
    <Eyebrow index={index} label={eyebrow} />
    <h2 className="c-theme-heading__title">{title}</h2>
    {lead ? <p className="c-theme-heading__lead">{lead}</p> : null}
  </div>
);

const Phrase = ({ children }) => (
  <span className="c-theme-heading__title-phrase">{children}</span>
);

const padIndex = (index) => String(index + 1).padStart(2, "0");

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
  <section className={"c-theme-section"}>
    <div className={"c-theme-section__inner"}>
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
      <div className={"c-theme-plans"}>
        {plans.map((plan) => (
          <Card
            key={plan.name}
            title={plan.name}
            description={plan.description}
            variant={plan.recommended ? "shadow" : "outline"}
            className={
              plan.recommended
                ? "c-theme-plan c-theme-plan--recommended"
                : "c-theme-plan"
            }
          >
            <div className={"c-theme-plan__detail"}>
              {plan.recommended ? (
                <Badge label="おすすめ" variant="info" />
              ) : null}
              <p className={"c-theme-plan__price"}>{plan.price}</p>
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

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--campaign"><CampaignPricingSection /></div> */`,
);

export const Faq = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--campaign"]}`}>
      <CampaignFaqSection />
    </div>
  ),
  "よくある質問をAccordionで開閉する形です。\n申込前に多い疑問へ先に答え、最初から1件目を開いておきます。\n文章の面は最大720pxに収めます。",
  `import { Accordion, AccordionItem } from "../../components/Accordion/Accordion.jsx";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";

const Eyebrow = ({ index, label, inverse = false }) => (
  <p className={inverse ? "c-theme-eyebrow c-theme-eyebrow--inverse" : "c-theme-eyebrow"}>
    <span className="c-theme-eyebrow__label">
      {index ? \`\${index} — \` : null}
      {label}
    </span>
    <span className="c-theme-eyebrow__rule" aria-hidden="true" />
  </p>
);

const SectionHeading = ({ index, eyebrow, title, lead }) => (
  <div className="c-theme-heading">
    <Eyebrow index={index} label={eyebrow} />
    <h2 className="c-theme-heading__title">{title}</h2>
    {lead ? <p className="c-theme-heading__lead">{lead}</p> : null}
  </div>
);

const Phrase = ({ children }) => (
  <span className="c-theme-heading__title-phrase">{children}</span>
);

const padIndex = (index) => String(index + 1).padStart(2, "0");

export const CampaignFaqSection = () => (
  <section className={"c-theme-section"}>
    <div className={"c-theme-section__inner-narrow"}>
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

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--campaign"><CampaignFaqSection /></div> */`,
);

export const Cta = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--campaign"]}`}>
      <CampaignCtaSection />
    </div>
  ),
  "ページの最後に置くCTAの帯です。\n赤の面に英字ラベルと罫線と大きな見出しを左寄せで置き、次に押すボタンは1つに絞ります。\nヒーローの主CTAと同じ文言にそろえます。",
  `import { Accordion, AccordionItem } from "../../components/Accordion/Accordion.jsx";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";

const Eyebrow = ({ index, label, inverse = false }) => (
  <p className={inverse ? "c-theme-eyebrow c-theme-eyebrow--inverse" : "c-theme-eyebrow"}>
    <span className="c-theme-eyebrow__label">
      {index ? \`\${index} — \` : null}
      {label}
    </span>
    <span className="c-theme-eyebrow__rule" aria-hidden="true" />
  </p>
);

const SectionHeading = ({ index, eyebrow, title, lead }) => (
  <div className="c-theme-heading">
    <Eyebrow index={index} label={eyebrow} />
    <h2 className="c-theme-heading__title">{title}</h2>
    {lead ? <p className="c-theme-heading__lead">{lead}</p> : null}
  </div>
);

const Phrase = ({ children }) => (
  <span className="c-theme-heading__title-phrase">{children}</span>
);

const padIndex = (index) => String(index + 1).padStart(2, "0");

export const CampaignCtaSection = () => (
  <section className={"c-theme-cta"}>
    <div className={"c-theme-cta__inner"}>
      <Eyebrow index="05" label="Get Started" inverse />
      <h2 className={"c-theme-cta__title"}>
        <span className={"c-theme-cta__title-phrase"}>
          期限の前に、
        </span>
        <br />
        <span className={"c-theme-cta__title-phrase"}>
          まずは無料で
        </span>
      </h2>
      <p className={"c-theme-cta__lead"}>
        ページの最後では、次に押すボタンを1つに絞って置きます。期限は作例です。
      </p>
      <div className={"c-theme-cta__actions"}>
        <Button size="lg" variant="inverse" icon="arrow-right">
          無料で始める
        </Button>
      </div>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--campaign"><CampaignCtaSection /></div> */`,
);
