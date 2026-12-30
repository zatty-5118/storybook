import {
  Title,
  Subtitle,
  Description,
  Stories,
} from "@storybook/addon-docs/blocks";
import {
  BrandOverview,
  BrandHeroSection,
  BrandWorldSection,
  BrandCraftSection,
  BrandVoicesSection,
  BrandCtaSection,
} from "./Brand.jsx";
import styles from "./Themes.module.css";

/* Show code carries the full section markup, with the existing
 * components visible as components, so a section can be copied
 * as it is shown. Class names are written plainly here. */

const patternDescription = [
  "ブランドサイトを、既存コンポーネントの組み合わせで組んだ作例です。全体と各セクションの順に載せています。",
  "",
  "世界観を覚えてもらうブランドサイトで使います。必要なセクションだけを写して、作例の文言と数値を差し替えます。人名・数値はすべて作例です。",
  "",
  "プライマリーは深い墨色に金茶の差し色で、見出しは既存の明朝トークンを使います。余白を大きく取り、図版を主役にし、見出しは左寄せで番号と英字ラベルと細い罫線を添えます。コンテンツの面は最大1200px、文章の面は最大720pxです。上部ツールバーのPC／SPでレイアウトを切り替えられ、SPでは列が縦に積み重なります。",
].join("\n");

const meta = {
  title: "Patterns/ブランド",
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
      <BrandOverview />
    </div>
  ),
  "ブランドサイト全体を通しで見る形です。\n高さを出した枠の中でスクロールします。ヒーロー、世界観、こだわり、事例、CTAの順に並びます。\n各セクションの組み方は下の個別ストーリーに載せています。上部ツールバーのPC／SPでレイアウトを切り替えられます。",
  `export const BrandOverview = () => (
  <div className="c-theme c-theme--brand">
    <BrandHeroSection />
    <BrandWorldSection />
    <BrandCraftSection />
    <BrandVoicesSection />
    <BrandCtaSection />
  </div>
);`,
);

export const Hero = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--brand"]}`}>
      <BrandHeroSection />
    </div>
  ),
  "ページの最初に置く世界観の面です。\n淡色の面に英字ラベルと罫線、明朝体の大きな見出しを左寄せで置きます。CTAは主と副の2つまで置きます。\n広い幅では図版が少しだけ見出しの下へ入り込み、狭い幅では重なりを外して縦に積みます。図版は角丸のない16:9の面にキャプションを添える形です。",
  `import { Avatar } from "../../components/Avatar/Avatar.jsx";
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

export const BrandHeroSection = () => (
  <section className={"c-theme-hero"}>
    <div className={"c-theme-hero__inner"}>
      <Eyebrow label="Brand（作例）" />
      <div className={"c-theme-hero__grid"}>
        <div className={"c-theme-hero__body"}>
          <h2 className={"c-theme-hero__title"}>
            <span className={"c-theme-hero__title-phrase"}>
              静けさに、
            </span>
            <br />
            <span className={"c-theme-hero__title-phrase"}>
              かたちを。
            </span>
          </h2>
          <p className={"c-theme-hero__lead"}>
            ブランドの世界観を伝える紹介文を置きます。
            商品の説明より先に、どんな時間を届けるのかを伝えます。
          </p>
          <div className={"c-theme-hero__actions"}>
            <Button size="lg" icon="arrow-right">
              コレクションを見る
            </Button>
            <Button size="lg" variant="outline">
              ブランドについて
            </Button>
          </div>
        </div>
        <figure className={"c-theme-hero__figure"}>
          <div className={"c-theme-hero__visual"} aria-hidden="true">
            <Icon name="sun" size={32} />
          </div>
          <figcaption className={"c-theme-hero__caption"}>
            Fig. 01 — キービジュアル（16:9、作例）
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--brand"><BrandHeroSection /></div> */`,
);

export const World = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--brand"]}`}>
      <BrandWorldSection />
    </div>
  ),
  "世界観を短い文章で伝える形です。\n文章の面は最大720pxに収め、説明を増やさず言葉と余白の比率で空気を作ります。",
  `import { Avatar } from "../../components/Avatar/Avatar.jsx";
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

export const BrandWorldSection = () => (
  <section className={"c-theme-section"}>
    <div className={"c-theme-section__inner-narrow"}>
      <SectionHeading
        index="01"
        eyebrow="World"
        title={
          <>
            <Phrase>余白のなかで、</Phrase>
            <Phrase>素材が語る</Phrase>
          </>
        }
        lead="世界観の文章は短く置き、読み手の想像に委ねます。説明を増やすより、言葉と余白の比率で空気を作ります。"
      />
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--brand"><BrandWorldSection /></div> */`,
);

export const Craft = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--brand"]}`}>
      <BrandCraftSection />
    </div>
  ),
  "こだわりを番号付きの索引として並べる形です。\nカードの枠は使わず、01・02・03の番号と罫線だけで区切ります。番号と英字ラベルには金茶の差し色を使います。\nアイコンはIconコンポーネントを使います。",
  `import { Avatar } from "../../components/Avatar/Avatar.jsx";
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

const crafts = [
  {
    icon: "sun",
    title: "素材を選ぶ",
    description: "産地と作り手が見える素材だけを使います（作例）。",
  },
  {
    icon: "settings",
    title: "手で仕上げる",
    description: "最後の仕上げは人の手で行い、個体差を残します（作例）。",
  },
  {
    icon: "refresh",
    title: "長く使える形",
    description: "修理を受け付け、使い続ける前提で設計します（作例）。",
  },
];

export const BrandCraftSection = () => (
  <section className={"c-theme-section"}>
    <div className={"c-theme-section__inner"}>
      <SectionHeading
        index="02"
        eyebrow="Craft"
        title={<Phrase>こだわりの3つ</Phrase>}
        lead="こだわりは3件前後に絞り、番号と罫線だけで区切ります。"
      />
      <div className={"c-theme-index"}>
        {crafts.map((craft, index) => (
          <article key={craft.title} className={"c-theme-index__item"}>
            <p className={"c-theme-index__number"}>{padIndex(index)}</p>
            <h3 className={"c-theme-index__title"}>
              <span className={"c-theme-index__icon"}>
                <Icon name={craft.icon} size={20} />
              </span>
              {craft.title}
            </h3>
            <p className={"c-theme-index__description"}>
              {craft.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--brand"><BrandCraftSection /></div> */`,
);

export const Voices = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--brand"]}`}>
      <BrandVoicesSection />
    </div>
  ),
  "愛用者の声です。\n声は明朝体の引用として大きく置き、話者はAvatarと人名のキャプションとして下へ添えます。人名は山田・佐藤・鈴木の作例であり、実在の声ではありません。",
  `import { Avatar } from "../../components/Avatar/Avatar.jsx";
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

const voices = [
  {
    name: "山田さん",
    role: "愛用者（作例）",
    color: "blue",
    quote: "使うたびに、作り手の手の跡が見える気がします。",
  },
  {
    name: "佐藤さん",
    role: "愛用者（作例）",
    color: "purple",
    quote: "部屋に置くだけで、空気が少し静かになります。",
  },
  {
    name: "鈴木さん",
    role: "愛用者（作例）",
    color: "amber",
    quote: "贈り物に選んで、相手にも喜ばれました。",
  },
];

export const BrandVoicesSection = () => (
  <section className={"c-theme-section"}>
    <div className={"c-theme-section__inner"}>
      <SectionHeading
        index="03"
        eyebrow="Voices"
        title={<Phrase>使っている人の声</Phrase>}
        lead="人名と肩書きは作例です。実在の声を載せるときは許可と出典を確認します。"
      />
      <div className={"c-theme-voices"}>
        {voices.map((item) => (
          <figure key={item.name} className={"c-theme-voice"}>
            <blockquote className={"c-theme-voice__quote"}>
              {item.quote}
            </blockquote>
            <figcaption className={"c-theme-person"}>
              <Avatar name={item.name} color={item.color} />
              <div>
                <p className={"c-theme-person__name"}>{item.name}</p>
                <p className={"c-theme-person__role"}>{item.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--brand"><BrandVoicesSection /></div> */`,
);

export const Cta = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--brand"]}`}>
      <BrandCtaSection />
    </div>
  ),
  "ページの最後に置くCTAの帯です。\n墨色の面に英字ラベルと罫線と大きな見出しを左寄せで置き、次に押すボタンは1つに絞ります。",
  `import { Avatar } from "../../components/Avatar/Avatar.jsx";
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

export const BrandCtaSection = () => (
  <section className={"c-theme-cta"}>
    <div className={"c-theme-cta__inner"}>
      <Eyebrow index="04" label="Collection" inverse />
      <h2 className={"c-theme-cta__title"}>
        <span className={"c-theme-cta__title-phrase"}>
          新しい季節の
        </span>
        <br />
        <span className={"c-theme-cta__title-phrase"}>
          コレクションへ
        </span>
      </h2>
      <p className={"c-theme-cta__lead"}>
        最後は導線を1つに絞り、世界観のまま次へ進めます。
      </p>
      <div className={"c-theme-cta__actions"}>
        <Button size="lg" variant="inverse" icon="arrow-right">
          コレクションを見る
        </Button>
      </div>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--brand"><BrandCtaSection /></div> */`,
);
