import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import {
  LpOverview,
  HeroSection,
  FeaturesSection,
  StepsSection,
  PricingSection,
  TestimonialsSection,
  StatsSection,
  FaqSection,
  CtaSection,
} from "./LpSections.jsx";
import cssSource from "./LpSections.module.css?raw";

/* Show code carries the full section markup, with the existing
 * components visible as components, so a section can be copied
 * as it is shown. Class names are written plainly here; the
 * styles themselves are in the CSS story at the end. */

const patternDescription = [
  "商品・サービスのLPを、既存コンポーネントの組み合わせで組んだ作例です。全体、各セクション、CSSの順に載せています。",
  "",
  "申込・問い合わせ・購入へつなぐLPで使います。必要なセクションだけを写して、作例の文言と数値を差し替えます。人名・価格・実績数値はすべて作例です。",
  "",
  "編集誌風に、見出しは左寄せで番号と英字ラベルと細い罫線を添え、項目は番号と罫線で区切ります。箱で囲むのは料金だけ、色の面はヒーローの淡色と最後のCTAの帯だけ、重なりはヒーローの画像と見出しの1か所だけに絞ります。余白はセクション間・見出しと本文の間・要素同士の3段階を全セクションで守り、コンテンツの面は最大1200px、文章の面は最大720pxです。狭い幅では列が縦に積み重なり、横スクロールしません。",
].join("\n");

const meta = {
  title: "Patterns/LPセクション",
  tags: ["autodocs"],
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
          <Heading>CSS</Heading>
          <Source code={cssSource} language="css" />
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

const eyebrowCode = `const Eyebrow = ({ index, label, inverse = false }) => (
  <p className={inverse ? "c-lp-eyebrow c-lp-eyebrow--inverse" : "c-lp-eyebrow"}>
    <span className="c-lp-eyebrow__label">
      {index ? \`\${index} — \` : null}
      {label}
    </span>
    <span className="c-lp-eyebrow__rule" aria-hidden="true" />
  </p>
);

const SectionHeading = ({ index, eyebrow, title, lead }) => (
  <div className="c-lp-heading">
    <Eyebrow index={index} label={eyebrow} />
    <h2 className="c-lp-heading__title">{title}</h2>
    {lead ? <p className="c-lp-heading__lead">{lead}</p> : null}
  </div>
);`;

export const Overview = story(
  () => (
    <div className="sb-lp-overview">
      <LpOverview />
    </div>
  ),
  "LP全体を通しで見る形です。\n高さを出した枠の中でスクロールします。ヒーロー、特徴、使い方の流れ、料金、導入事例、数値の実績、FAQ、CTAの帯の順に並び、色の面は最初と最後だけ、箱は料金だけに絞ってあります。\n各セクションの組み方は下の個別ストーリーに、配置と余白と罫線のCSSは最後のCSSストーリーに載せています。",
  `import {
  HeroSection,
  FeaturesSection,
  StepsSection,
  PricingSection,
  TestimonialsSection,
  StatsSection,
  FaqSection,
  CtaSection,
} from "./LpSections.jsx";

export const LpOverview = () => (
  <div className="c-lp">
    <HeroSection />
    <FeaturesSection />
    <StepsSection />
    <PricingSection />
    <TestimonialsSection />
    <StatsSection />
    <FaqSection />
    <CtaSection />
  </div>
);`,
);

export const Hero = story(
  () => <HeroSection />,
  "ページの最初に置く訴求の面です。\n淡色の面に英字ラベルと罫線、大きな見出しを左寄せで置き、誰のどの手間がどう減るかを伝えます。CTAは主と副の2つまで置きます。\n広い幅では画像が少しだけ見出しの下へ入り込む重なりが、ページで唯一の見せ場です。狭い幅では重なりを外して縦に積みます。画像は角丸のない16:9の面に図版キャプションを添える形で、実物では画面イメージや写真へ差し替えます。",
  `import { Button } from "../../components/Button/Button.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";

${eyebrowCode}

export const HeroSection = () => (
  <section className="c-lp-hero">
    <div className="c-lp-hero__inner">
      <Eyebrow label="Service Introduction（作例）" />
      <div className="c-lp-hero__grid">
        <div className="c-lp-hero__body">
          <h2 className="c-lp-hero__title">
            <span className="c-lp-hero__title-phrase">毎日の業務を、</span>
            <br />
            <span className="c-lp-hero__title-phrase">もっと軽く。</span>
          </h2>
          <p className="c-lp-hero__lead">
            予約・顧客・売上をひとつの画面で管理できるサービスの紹介文を置きます。
            誰の、どの手間が、どう減るかを最初に伝えます。
          </p>
          <div className="c-lp-hero__actions">
            <Button size="lg" icon="arrow-right">
              無料で始める
            </Button>
            <Button size="lg" variant="outline">
              資料を見る
            </Button>
          </div>
          <p className="c-lp-hero__note">
            クレジットカード不要・いつでも解約できます（作例の文言です）
          </p>
        </div>
        <figure className="c-lp-hero__figure">
          <div className="c-lp-hero__visual" aria-hidden="true">
            <Icon name="calendar" size={32} />
          </div>
          <figcaption className="c-lp-hero__caption">
            Fig. 01 — 画面イメージ（16:9、作例）
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
);`,
);

export const Features = story(
  () => <FeaturesSection />,
  "特徴を番号付きの索引として並べる形です。\nカードの枠は使わず、01・02・03の番号と罫線だけで区切ります。3件前後に絞り、機能名ではなく得られる結果で書きます。\nアイコンはIconコンポーネントを使います。",
  `import { Icon } from "../../components/Icon/Icon.jsx";

${eyebrowCode}

const padIndex = (index) => String(index + 1).padStart(2, "0");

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
  <section className="c-lp-section">
    <div className="c-lp-section__inner">
      <SectionHeading
        index="01"
        eyebrow="Features"
        title={
          <>
            <span className="c-lp-heading__title-phrase">現場の手間を</span>
            <span className="c-lp-heading__title-phrase">
              減らす3つの仕組み
            </span>
          </>
        }
        lead="特徴は3件前後に絞り、機能名ではなく得られる結果で書きます。枠で囲わず、番号と罫線だけで区切ります。"
      />
      <div className="c-lp-index">
        {features.map((feature, index) => (
          <article key={feature.title} className="c-lp-index__item">
            <p className="c-lp-index__number">{padIndex(index)}</p>
            <h3 className="c-lp-index__title">
              <span className="c-lp-index__icon">
                <Icon name={feature.icon} size={20} />
              </span>
              {feature.title}
            </h3>
            <p className="c-lp-index__description">{feature.description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);`,
);

export const Steps = story(
  () => <StepsSection />,
  "申込から利用開始までの流れです。\n罫線で区切った横一列の行に、大きな番号を添えて並べます。手順は3つ前後にまとめ、各段で必要な手間を見せます。\n番号は順序そのものを表すため、装飾として増やしません。",
  `${eyebrowCode}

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

export const StepsSection = () => (
  <section className="c-lp-section">
    <div className="c-lp-section__inner">
      <SectionHeading
        index="02"
        eyebrow="How It Works"
        title={
          <span className="c-lp-heading__title-phrase">
            始めるまで3ステップ
          </span>
        }
        lead="申込から利用開始までの手順と、かかる手間を先に見せます。"
      />
      <ol className="c-lp-steps">
        {steps.map((step, index) => (
          <li key={step.title} className="c-lp-steps__item">
            <p className="c-lp-steps__number">{padIndex(index)}</p>
            <div className="c-lp-steps__body">
              <h3 className="c-lp-steps__title">{step.title}</h3>
              <p className="c-lp-steps__description">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);`,
);

export const Pricing = story(
  () => <PricingSection />,
  "料金プランをCardの箱で比べる形です。\n箱で囲むのはページ全体で料金だけにし、推奨プランは1つだけ太い上罫線と影とバッジと価格の色で示します。\n価格は作例であり、税込・税抜の別と無料期間の条件を必ず添えます。",
  `import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";

${eyebrowCode}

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
  <section className="c-lp-section">
    <div className="c-lp-section__inner">
      <SectionHeading
        index="03"
        eyebrow="Pricing"
        title={
          <>
            <span className="c-lp-heading__title-phrase">店舗の規模に</span>
            <span className="c-lp-heading__title-phrase">合わせた料金</span>
          </>
        }
        lead="価格は作例です。箱で囲むのは料金だけにし、推奨プランは1つだけ影とバッジと価格の色で示します。税込・税抜の別と、無料期間の条件を必ず添えます。"
      />
      <div className="c-lp-plans">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            title={plan.name}
            description={plan.description}
            variant={plan.recommended ? "shadow" : "outline"}
            className={
              plan.recommended ? "c-lp-plan c-lp-plan--recommended" : "c-lp-plan"
            }
          >
            <div className="c-lp-plan__detail">
              {plan.recommended ? (
                <Badge label="おすすめ" variant="info" />
              ) : null}
              <p className="c-lp-plan__price">{plan.price}</p>
              <Button variant={plan.recommended ? "primary" : "outline"}>
                このプランで始める
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  </section>
);`,
);

export const Testimonials = story(
  () => <TestimonialsSection />,
  "導入事例と利用者の声です。\n声は明朝体の引用として大きく置き、話者はAvatarと人名のキャプションとして下へ添えます。人名は山田・佐藤・鈴木の作例であり、実在の声ではありません。\n実物を載せるときは本人の許可と出典を確認します。",
  `import { Avatar } from "../../components/Avatar/Avatar.jsx";

${eyebrowCode}

const testimonials = [
  {
    name: "山田さん",
    role: "美容室オーナー（作例）",
    color: "blue",
    quote: "予約の電話対応が減って、接客に集中できる時間が増えました。",
  },
  {
    name: "佐藤さん",
    role: "整体院 院長（作例）",
    color: "purple",
    quote: "リマインドのおかげで、無断キャンセルが目に見えて減りました。",
  },
  {
    name: "鈴木さん",
    role: "カフェ店長（作例）",
    color: "amber",
    quote: "設定はその日のうちに終わり、翌日から予約を受け付けられました。",
  },
];

export const TestimonialsSection = () => (
  <section className="c-lp-section">
    <div className="c-lp-section__inner">
      <SectionHeading
        index="04"
        eyebrow="Voices"
        title={
          <span className="c-lp-heading__title-phrase">使っている人の声</span>
        }
        lead="人名と肩書きは作例です。実在の声を載せるときは許可と出典を確認します。"
      />
      <div className="c-lp-voices">
        {testimonials.map((item) => (
          <figure key={item.name} className="c-lp-voice">
            <blockquote className="c-lp-voice__quote">
              {item.quote}
            </blockquote>
            <figcaption className="c-lp-person">
              <Avatar name={item.name} color={item.color} />
              <div>
                <p className="c-lp-person__name">{item.name}</p>
                <p className="c-lp-person__role">{item.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);`,
);

export const Stats = story(
  () => <StatsSection />,
  "導入効果を数値で示す形です。\n数字は大きく左寄せで置き、罫線と小さなラベルで区切ります。数値はすべて作例であり、実績ではありません。\n実物を載せるときは集計期間と母数を添えます。",
  `${eyebrowCode}

const stats = [
  { value: "1,200店舗", label: "導入店舗数（作例）" },
  { value: "98%", label: "継続利用率（作例）" },
  { value: "月20時間", label: "削減できた事務時間（作例）" },
  { value: "4.6 / 5.0", label: "利用者満足度（作例）" },
];

export const StatsSection = () => (
  <section className="c-lp-section">
    <div className="c-lp-section__inner">
      <SectionHeading
        index="05"
        eyebrow="Results"
        title={
          <>
            <span className="c-lp-heading__title-phrase">数字で見る</span>
            <span className="c-lp-heading__title-phrase">導入の効果</span>
          </>
        }
        lead="数値はすべて作例です。実績を載せるときは集計期間と母数を添えます。"
      />
      <div className="c-lp-stats">
        {stats.map((stat) => (
          <div key={stat.label} className="c-lp-stats__item">
            <p className="c-lp-stats__value">{stat.value}</p>
            <p className="c-lp-stats__label">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);`,
);

export const Faq = story(
  () => <FaqSection />,
  "よくある質問をAccordionで開閉する形です。\n申込前に多い疑問へ先に答え、最初から1件目を開いておきます。\n文章の面は最大720pxに収めます。",
  `import {
  Accordion,
  AccordionItem,
} from "../../components/Accordion/Accordion.jsx";

${eyebrowCode}

export const FaqSection = () => (
  <section className="c-lp-section">
    <div className="c-lp-section__inner-narrow">
      <SectionHeading
        index="06"
        eyebrow="FAQ"
        title={
          <span className="c-lp-heading__title-phrase">よくある質問</span>
        }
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
);`,
);

export const CtaBand = story(
  () => <CtaSection />,
  "ページの最後に置くCTAの帯です。\n色の面はヒーローとここの2か所だけにし、中央寄せにせず英字ラベルと罫線と大きな見出しを左寄せで置きます。次に押すボタンは1つに絞ります。\nヒーローの主CTAと同じ文言にそろえます。",
  `import { Button } from "../../components/Button/Button.jsx";

${eyebrowCode}

export const CtaSection = () => (
  <section className="c-lp-cta">
    <div className="c-lp-cta__inner">
      <Eyebrow index="07" label="Get Started" inverse />
      <h2 className="c-lp-cta__title">
        <span className="c-lp-cta__title-phrase">まずは無料で</span>
        <br />
        <span className="c-lp-cta__title-phrase">試してみませんか</span>
      </h2>
      <p className="c-lp-cta__lead">
        ページの最後では、次に押すボタンを1つに絞って置きます。
      </p>
      <div className="c-lp-cta__actions">
        <Button size="lg" variant="inverse" icon="arrow-right">
          無料で始める
        </Button>
      </div>
    </div>
  </section>
);`,
);

/* The CSS story itself is a plain pre, not the docs Source
 * block: Source needs the docs theme context (other
 * components only use it inside their docs page), so
 * rendering it in a story canvas can fail reading the theme
 * fonts. For the same reason this story is kept out of the
 * docs Stories list (!autodocs) and carries no docs.source:
 * in the docs page the CSS appears once, at the end, as a
 * Heading plus Source, exactly like the other components.
 * The frame and its height cap are Storybook-only (sb-). */
export const Css = {
  name: "CSS",
  tags: ["!autodocs"],
  render: () => (
    <pre className="sb-lp-css-source">
      <code>{cssSource}</code>
    </pre>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "LP全体の配置と余白と罫線を持つCSSです。\n部品自体の見た目は各コンポーネントのCSSが持ち、ここでは左寄せ見出しの型、箱を料金だけに絞る配置、色の面2か所、ヒーローの重なり、余白の3段階だけを決めます。\n見出しの大きさは入れ物の幅を基準にし、狭い枠の中でもはみ出しません。",
      },
    },
  },
};
