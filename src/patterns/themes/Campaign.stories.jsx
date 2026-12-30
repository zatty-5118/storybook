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
  "期間限定の特典で申込へつなぐキャンペーンページで使います。必要なセクションだけを写して、作例の文言と数値を差し替えます。価格・期限・条件はすべて作例です。",
  "",
  "プライマリーは強い赤です。骨格は他のテーマと違い、申込へ急がせる形にします。上部に期限の帯、中央寄せのヒーローに打ち消し価格と特典価格、特典はクーポン券、流れは矢印でつなぎ、料金は打ち消し線と大きな数字、CTAは途中に繰り返し置き、下部には固定バーが付きます。注意書きまで含めて条件を明記します。コンテンツの面は最大1200px、文章の面は最大720pxです。上部ツールバーのPC／SPでレイアウトを切り替えられ、SPでは列が縦に積み重なります。"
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
  "キャンペーンページ全体を通しで見る形です。\n高さを出した枠の中でスクロールし、下部の固定バーが枠の下に貼り付いたまま残ります。\n各セクションの組み方は下の個別ストーリーに載せています。上部ツールバーのPC／SPでレイアウトを切り替えられます。",
  `export const CampaignOverview = () => (
  <div className="c-theme c-theme--campaign">
    <CampaignHeroSection />
    <CampaignBenefitsSection />
    <CampaignStepsSection />
    <CampaignPricingSection />
    <CampaignFaqSection />
    <CampaignCtaSection />
    <CampaignStickyBar />
  </div>
);`,
);

export const Hero = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--campaign"]}`}>
      <CampaignHeroSection />
    </div>
  ),
  "ページの最初に置く申込の面です。\n最上部に期限の帯を置き、中央寄せで見出し、打ち消し線の通常価格から特典価格への流れ、CTAと条件の注記を並べます。\n期限と得する金額を最初に見せるのが要点です。",
  `import { Accordion, AccordionItem } from "../../components/Accordion/Accordion.jsx";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";

const Phrase = ({ children }) => (
  <span className="c-theme-phrase">{children}</span>
);

export const CampaignHeroSection = () => (
  <section className={"c-camp-hero"}>
    <p className={"c-camp-deadline-band"}>
      <Icon name="calendar" size={20} />
      <span>
        申込期限は<strong>1月31日まで</strong>（作例）
      </span>
      <span className={"c-camp-deadline-band__rest"}>
        あと12日
      </span>
    </p>
    <div className={"c-camp-hero__inner"}>
      <Badge label="期間限定キャンペーン（作例）" variant="error" />
      <h2 className={"c-camp-hero__title"}>
        <Phrase>今だけ、</Phrase>
        <Phrase>初月無料。</Phrase>
      </h2>
      <p className={"c-camp-hero__offer"}>
        <span className={"c-camp-price__before"}>月額 5,980円</span>
        <span className={"c-camp-hero__arrow"} aria-hidden="true">
          <Icon name="arrow-right" size={28} />
        </span>
        <span className={"c-camp-hero__price"}>
          初月 <strong>0円</strong>
        </span>
      </p>
      <p className={"c-camp-hero__lead"}>
        対象プランの初月利用料と初期費用が無料になります（作例の条件です）。
      </p>
      <div className={"c-camp-cta-row"}>
        <Button size="lg" icon="arrow-right">
          無料で始める
        </Button>
      </div>
      <p className={"c-camp-note"}>
        クレジットカード不要・いつでも解約できます（作例の文言です）
      </p>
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
  "特典をクーポン券の形で見せる形です。\n破線の切り取りと、右側の半券に金額を大きく置きます。特典の直後にもCTAを繰り返します。",
  `import { Accordion, AccordionItem } from "../../components/Accordion/Accordion.jsx";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";

const Phrase = ({ children }) => (
  <span className="c-theme-phrase">{children}</span>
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
  <section className={"c-camp-section"}>
    <div className={"c-camp-section__inner"}>
      <div className={"c-camp-heading"}>
        <Badge label="Benefits" variant="error" />
        <h2 className={"c-camp-heading__title"}>
          <Phrase>特典は</Phrase>
          <Phrase>3つ</Phrase>
        </h2>
        <p className={"c-camp-heading__lead"}>
          特典はクーポンの形で見せ、金額の得を一目で伝えます。条件の細部は料金・条件の節にまとめます。
        </p>
      </div>
      <div className={"c-camp-coupons"}>
        {benefits.map((benefit) => (
          <article key={benefit.title} className={"c-camp-coupon"}>
            <div className={"c-camp-coupon__body"}>
              <h3 className={"c-camp-coupon__title"}>
                {benefit.title}
              </h3>
              <p className={"c-camp-coupon__description"}>
                {benefit.description}
              </p>
            </div>
            <div className={"c-camp-coupon__stub"}>
              <p className={"c-camp-coupon__value-label"}>
                {benefit.valueLabel}
              </p>
              <p className={"c-camp-coupon__value"}>{benefit.value}</p>
            </div>
          </article>
        ))}
      </div>
      <div className={"c-camp-cta-row"}>
        <Button size="lg" icon="arrow-right">
          無料で始める
        </Button>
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
  "申込から利用開始までの流れです。\n番号の丸を付けた箱を矢印でつなぎます。SPでは縦に積み、矢印は下向きになります。",
  `import { Accordion, AccordionItem } from "../../components/Accordion/Accordion.jsx";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";

const Phrase = ({ children }) => (
  <span className="c-theme-phrase">{children}</span>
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
  <section className={"c-camp-section"}>
    <div className={"c-camp-section__inner"}>
      <div className={"c-camp-heading"}>
        <Badge label="How It Works" variant="error" />
        <h2 className={"c-camp-heading__title"}>
          <Phrase>始めるまで</Phrase>
          <Phrase>3ステップ</Phrase>
        </h2>
        <p className={"c-camp-heading__lead"}>
          申込から利用開始までの手順と、かかる手間を先に見せます。
        </p>
      </div>
      <ol className={"c-camp-steps"}>
        {steps.map((step, index) => (
          <li key={step.title} className={"c-camp-steps__item"}>
            <p className={"c-camp-steps__number"}>{index + 1}</p>
            <h3 className={"c-camp-steps__title"}>{step.title}</h3>
            <p className={"c-camp-steps__description"}>
              {step.description}
            </p>
            {index < steps.length - 1 ? (
              <span className={"c-camp-steps__arrow"} aria-hidden="true">
                <Icon name="arrow-right" size={24} />
              </span>
            ) : null}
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
  "料金と条件です。\n通常価格に打ち消し線を引き、キャンペーン価格を赤く大きく見せます。推奨プランは赤い枠とバッジで示し、注意書きを下に明記します。価格は作例です。",
  `import { Accordion, AccordionItem } from "../../components/Accordion/Accordion.jsx";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";

const Phrase = ({ children }) => (
  <span className="c-theme-phrase">{children}</span>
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
  <section className={"c-camp-section"}>
    <div className={"c-camp-section__inner"}>
      <div className={"c-camp-heading"}>
        <Badge label="Pricing" variant="error" />
        <h2 className={"c-camp-heading__title"}>
          <Phrase>料金と</Phrase>
          <Phrase>条件</Phrase>
        </h2>
        <p className={"c-camp-heading__lead"}>
          価格は作例です。通常価格に打ち消し線を引き、キャンペーン価格を大きく見せます。無料の条件と期限、税込・税抜の別を必ず添えます。
        </p>
      </div>
      <div className={"c-camp-plans"}>
        {plans.map((plan) => (
          <Card
            key={plan.name}
            title={plan.name}
            description={plan.description}
            variant={plan.recommended ? "shadow" : "outline"}
            className={
              plan.recommended
                ? \`\${"c-camp-plan"} \${"c-camp-plan--recommended"}\`
                : "c-camp-plan"
            }
          >
            <div className={"c-camp-plan__detail"}>
              {plan.recommended ? <Badge label="おすすめ" /> : null}
              <p className={"c-camp-price__before"}>{plan.before}</p>
              <p className={"c-camp-plan__price"}>{plan.price}</p>
              <p className={"c-camp-note"}>{plan.after}</p>
              <Button variant={plan.recommended ? "primary" : "outline"}>
                このプランで始める
              </Button>
            </div>
          </Card>
        ))}
      </div>
      <ul className={"c-camp-notes"}>
        <li>※ 価格と条件はすべて作例です。</li>
        <li>※ 無料期間の終了後は、通常料金が自動で請求されます（作例）。</li>
        <li>※ 期限までに申し込んだ場合に限ります（作例）。</li>
      </ul>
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
  "よくある質問です。\nAccordionで開閉し、直後にもCTAを置いて申込へ戻します。",
  `import { Accordion, AccordionItem } from "../../components/Accordion/Accordion.jsx";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";

const Phrase = ({ children }) => (
  <span className="c-theme-phrase">{children}</span>
);

export const CampaignFaqSection = () => (
  <section className={"c-camp-section"}>
    <div className={"c-camp-section__inner-narrow"}>
      <div className={"c-camp-heading"}>
        <Badge label="FAQ" variant="error" />
        <h2 className={"c-camp-heading__title"}>
          <Phrase>よくある質問</Phrase>
        </h2>
        <p className={"c-camp-heading__lead"}>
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
      <div className={"c-camp-cta-row"}>
        <Button size="lg" icon="arrow-right">
          無料で始める
        </Button>
      </div>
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
  "ページの最後のCTAの帯です。\n赤い面の中央に期限のピルと大きな見出しとボタンを置き、注意書きを添えます。全体表示では、この下に固定バーが貼り付きます。",
  `import { Accordion, AccordionItem } from "../../components/Accordion/Accordion.jsx";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";

const Phrase = ({ children }) => (
  <span className="c-theme-phrase">{children}</span>
);

export const CampaignCtaSection = () => (
  <section className={"c-camp-closing"}>
    <div className={"c-camp-closing__inner"}>
      <p className={"c-camp-closing__deadline"}>
        申込期限 1月31日まで（作例）
      </p>
      <h2 className={"c-camp-closing__title"}>
        <Phrase>期限の前に、</Phrase>
        <Phrase>まずは無料で</Phrase>
      </h2>
      <div className={"c-camp-cta-row"}>
        <Button size="lg" variant="inverse" icon="arrow-right">
          無料で始める
        </Button>
      </div>
      <ul className={"c-camp-notes"}>
        <li>※ 価格と条件はすべて作例です。</li>
        <li>※ 無料期間中の解約でも料金はかかりません（作例）。</li>
      </ul>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--campaign"><CampaignCtaSection /></div> */`,
);
