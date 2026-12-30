import {
  Title,
  Subtitle,
  Description,
  Stories,
} from "@storybook/addon-docs/blocks";
import {
  CorporateOverview,
  CorporateHeroSection,
  CorporateBusinessSection,
  CorporateFiguresSection,
  CorporateNewsSection,
  CorporateCtaSection,
} from "./Corporate.jsx";
import styles from "./Themes.module.css";

/* Show code carries the full section markup, with the existing
 * components visible as components, so a section can be copied
 * as it is shown. Class names are written plainly here. */

const patternDescription = [
  "コーポレートサイトを、既存コンポーネントの組み合わせで組んだ作例です。全体と各セクションの順に載せています。",
  "",
  "会社・事業・お知らせ・採用を伝えるコーポレートサイトで使います。必要なセクションだけを写して、作例の文言と数値を差し替えます。数値・日付はすべて作例です。",
  "",
  "プライマリーは信頼の青で、白地に罫線で情報を整理し、見出しは左寄せで番号と英字ラベルと細い罫線を添えます。コンテンツの面は最大1200px、文章の面は最大720pxです。上部ツールバーのPC／SPでレイアウトを切り替えられ、SPでは列が縦に積み重なります。",
].join("\n");

const meta = {
  title: "Patterns/コーポレート",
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
      <CorporateOverview />
    </div>
  ),
  "コーポレートサイト全体を通しで見る形です。\n高さを出した枠の中でスクロールします。ヒーロー、事業紹介、数字で見る会社、お知らせ、採用・問い合わせへの導線の順に並びます。\n各セクションの組み方は下の個別ストーリーに載せています。上部ツールバーのPC／SPでレイアウトを切り替えられます。",
  `export const CorporateOverview = () => (
  <div className="c-theme c-theme--corporate">
    <CorporateHeroSection />
    <CorporateBusinessSection />
    <CorporateFiguresSection />
    <CorporateNewsSection />
    <CorporateCtaSection />
  </div>
);`,
);

export const Hero = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--corporate"]}`}>
      <CorporateHeroSection />
    </div>
  ),
  "ページの最初に置く会社の顔です。\n淡色の面に英字ラベルと罫線、大きな見出しを左寄せで置き、会社が何をしているのかを最初の一文で伝えます。CTAは主と副の2つまで置きます。\n広い幅では図版が少しだけ見出しの下へ入り込み、狭い幅では重なりを外して縦に積みます。",
  `import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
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

export const CorporateHeroSection = () => (
  <section className={"c-theme-hero"}>
    <div className={"c-theme-hero__inner"}>
      <Eyebrow label="Corporate（作例）" />
      <div className={"c-theme-hero__grid"}>
        <div className={"c-theme-hero__body"}>
          <h2 className={"c-theme-hero__title"}>
            <span className={"c-theme-hero__title-phrase"}>
              事業を通じて、
            </span>
            <br />
            <span className={"c-theme-hero__title-phrase"}>
              社会へ。
            </span>
          </h2>
          <p className={"c-theme-hero__lead"}>
            会社が何をしているのかを、最初の一文で伝える紹介文を置きます。
            事業・実績・お知らせへ迷わず進める導線にします。
          </p>
          <div className={"c-theme-hero__actions"}>
            <Button size="lg" icon="arrow-right">
              事業紹介を見る
            </Button>
            <Button size="lg" variant="outline">
              会社概要
            </Button>
          </div>
        </div>
        <figure className={"c-theme-hero__figure"}>
          <div className={"c-theme-hero__visual"} aria-hidden="true">
            <Icon name="globe" size={32} />
          </div>
          <figcaption className={"c-theme-hero__caption"}>
            Fig. 01 — 本社イメージ（16:9、作例）
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--corporate"><CorporateHeroSection /></div> */`,
);

export const Business = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--corporate"]}`}>
      <CorporateBusinessSection />
    </div>
  ),
  "事業を番号付きの索引として並べる形です。\nカードの枠は使わず、01・02・03の番号と罫線だけで区切り、各事業の詳細ページへつなぎます。\nアイコンはIconコンポーネントを使います。",
  `import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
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

const businesses = [
  {
    icon: "settings",
    title: "事業A（作例）",
    description: "事業の内容と、誰の課題を解くのかを2行で書きます。",
  },
  {
    icon: "globe",
    title: "事業B（作例）",
    description: "事業の内容と、提供範囲を2行で書きます。",
  },
  {
    icon: "bell",
    title: "事業C（作例）",
    description: "事業の内容と、強みを2行で書きます。",
  },
];

export const CorporateBusinessSection = () => (
  <section className={"c-theme-section"}>
    <div className={"c-theme-section__inner"}>
      <SectionHeading
        index="01"
        eyebrow="Business"
        title={<Phrase>事業紹介</Phrase>}
        lead="事業は番号と罫線で区切り、各事業の詳細ページへつなぎます。"
      />
      <div className={"c-theme-index"}>
        {businesses.map((business, index) => (
          <article
            key={business.title}
            className={"c-theme-index__item"}
          >
            <p className={"c-theme-index__number"}>{padIndex(index)}</p>
            <h3 className={"c-theme-index__title"}>
              <span className={"c-theme-index__icon"}>
                <Icon name={business.icon} size={20} />
              </span>
              {business.title}
            </h3>
            <p className={"c-theme-index__description"}>
              {business.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--corporate"><CorporateBusinessSection /></div> */`,
);

export const Figures = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--corporate"]}`}>
      <CorporateFiguresSection />
    </div>
  ),
  "会社の規模を数値で示す形です。\n数字は大きく左寄せで置き、罫線と小さなラベルで区切ります。数値はすべて作例であり、実績ではありません。\n実物を載せるときは時点と出典を添えます。",
  `import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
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

const figures = [
  { value: "設立 1998年", label: "創業（作例）" },
  { value: "従業員 480名", label: "連結（作例）" },
  { value: "拠点 12か所", label: "国内・海外（作例）" },
  { value: "売上 96億円", label: "前年度（作例）" },
];

export const CorporateFiguresSection = () => (
  <section className={"c-theme-section"}>
    <div className={"c-theme-section__inner"}>
      <SectionHeading
        index="02"
        eyebrow="Company in Numbers"
        title={
          <>
            <Phrase>数字で見る</Phrase>
            <Phrase>会社</Phrase>
          </>
        }
        lead="数値はすべて作例です。実物を載せるときは時点と出典を添えます。"
      />
      <div className={"c-theme-stats"}>
        {figures.map((figure) => (
          <div key={figure.label} className={"c-theme-stats__item"}>
            <p className={"c-theme-stats__value"}>{figure.value}</p>
            <p className={"c-theme-stats__label"}>{figure.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--corporate"><CorporateFiguresSection /></div> */`,
);

export const News = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--corporate"]}`}>
      <CorporateNewsSection />
    </div>
  ),
  "お知らせを日付と分類と題名の行で並べる形です。\n分類はBadgeコンポーネントを使い、罫線で区切って一覧ページへつなぎます。日付と題名は作例です。",
  `import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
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

const news = [
  {
    date: "2026.12.20",
    tag: "お知らせ",
    title: "年末年始の営業日について（作例）",
  },
  {
    date: "2026.12.10",
    tag: "プレスリリース",
    title: "新サービスの提供を開始しました（作例）",
  },
  {
    date: "2026.11.28",
    tag: "採用",
    title: "新卒採用のエントリー受付を開始しました（作例）",
  },
];

export const CorporateNewsSection = () => (
  <section className={"c-theme-section"}>
    <div className={"c-theme-section__inner"}>
      <SectionHeading
        index="03"
        eyebrow="News"
        title={<Phrase>お知らせ</Phrase>}
        lead="日付と分類と題名だけを罫線の行で並べ、一覧ページへつなぎます。"
      />
      <ul className={"c-theme-news"}>
        {news.map((item) => (
          <li key={item.title} className={"c-theme-news__item"}>
            <p className={"c-theme-news__date"}>{item.date}</p>
            <Badge label={item.tag} variant="info" />
            <p className={"c-theme-news__title"}>{item.title}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--corporate"><CorporateNewsSection /></div> */`,
);

export const Cta = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--corporate"]}`}>
      <CorporateCtaSection />
    </div>
  ),
  "ページの最後に置く採用・問い合わせへの導線です。\n青の面に英字ラベルと罫線と大きな見出しを左寄せで置き、導線を2つ並べます。",
  `import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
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

export const CorporateCtaSection = () => (
  <section className={"c-theme-cta"}>
    <div className={"c-theme-cta__inner"}>
      <Eyebrow index="04" label="Recruit / Contact" inverse />
      <h2 className={"c-theme-cta__title"}>
        <span className={"c-theme-cta__title-phrase"}>
          一緒に働く、
        </span>
        <br />
        <span className={"c-theme-cta__title-phrase"}>
          相談する
        </span>
      </h2>
      <p className={"c-theme-cta__lead"}>
        採用と問い合わせの導線を、最後に並べて置きます。
      </p>
      <div className={"c-theme-cta__actions"}>
        <Button size="lg" variant="inverse" icon="arrow-right">
          採用情報を見る
        </Button>
        <Button size="lg" variant="inverse">
          お問い合わせ
        </Button>
      </div>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--corporate"><CorporateCtaSection /></div> */`,
);
