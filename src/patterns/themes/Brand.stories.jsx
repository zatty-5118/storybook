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
  "プライマリーは深い墨色に金茶の差し色で、見出しは既存の明朝トークンを使います。骨格は他のテーマと違い、セクションの区切りも番号ラベルも罫線も色の帯も置きません。大きな図版と短い言葉が非対称にずれながら流れ、余白で間を作ります。料金もFAQも置かず、最後は静かな導線1つだけです。コンテンツの面は最大1200pxです。上部ツールバーのPC／SPでレイアウトを切り替えられ、SPではずれを弱めて縦に積みます。"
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
  "ブランドサイト全体を通しで見る形です。\n高さを出した枠の中でスクロールします。区切りのない流れの中で、図版と言葉がずれながら続きます。\n各セクションの組み方は下の個別ストーリーに載せています。上部ツールバーのPC／SPでレイアウトを切り替えられます。",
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
  "ページの最初に置く世界観の面です。\nブランド名と明朝体の大きな見出し、縦書きの英字ラベル、右へ寄せた縦長の図版で構成します。見出しは図版の上へ少し重なり、導線はリンク1つだけです。\nボタンで急がせず、世界観のまま読み進めてもらう形です。SPでは縦書きラベルを消し、重なりを外します。",
  `import { Avatar } from "../../components/Avatar/Avatar.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import { Link } from "../../components/Link/Link.jsx";

const Phrase = ({ children }) => (
  <span className="c-theme-phrase">{children}</span>
);

export const BrandHeroSection = () => (
  <section className={"c-brand-hero"}>
    <div className={"c-brand-hero__inner"}>
      <p className={"c-brand-hero__mark"}>Atelier（作例）</p>
      <p className={"c-brand-hero__side"} aria-hidden="true">
        Spring Collection
      </p>
      <h2 className={"c-brand-hero__title"}>
        <Phrase>静けさに、</Phrase>
        <br />
        <Phrase>かたちを。</Phrase>
      </h2>
      <figure className={"c-brand-hero__figure"}>
        <div className={"c-brand-hero__visual"} aria-hidden="true">
          <Icon name="sun" size={32} />
        </div>
        <figcaption className={"c-brand-caption"}>
          キービジュアル（3:4、作例）
        </figcaption>
      </figure>
      <p className={"c-brand-hero__lead"}>
        商品の説明より先に、
        <br />
        どんな時間を届けるのかを。
      </p>
      <p className={"c-brand-hero__link"}>
        <Link href="#" icon="arrow-right">
          コレクションを見る
        </Link>
      </p>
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
  "世界観を短い文章で伝える形です。\n見出しも罫線も置かず、狭い文章の列と右へ寄せた大きな図版だけを余白でつなぎます。\n説明を増やさず、言葉と余白の比率で空気を作ります。",
  `import { Avatar } from "../../components/Avatar/Avatar.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import { Link } from "../../components/Link/Link.jsx";

const Phrase = ({ children }) => (
  <span className="c-theme-phrase">{children}</span>
);

export const BrandWorldSection = () => (
  <section className={"c-brand-flow"}>
    <div className={"c-brand-flow__inner"}>
      <div className={"c-brand-world__text"}>
        <h2 className={"c-brand-world__title"}>
          <Phrase>余白のなかで、</Phrase>
          <br />
          <Phrase>素材が語る</Phrase>
        </h2>
        <p className={"c-brand-body"}>
          世界観の文章は短く置き、読み手の想像に委ねます。
          説明を増やすより、言葉と余白の比率で空気を作ります。
        </p>
      </div>
      <figure className={"c-brand-world__figure"}>
        <div className={"c-brand-world__visual"} aria-hidden="true">
          <Icon name="moon" size={32} />
        </div>
        <figcaption className={"c-brand-caption"}>
          工房の様子（16:9、作例）
        </figcaption>
      </figure>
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
  "こだわりを、図版と文章の行で交互にずらして並べる形です。\n番号も罫線もカードの枠も使わず、行ごとに左右と寄せを変えて格子に揃えないのが要点です。\nアイコンはIconコンポーネントを使います。",
  `import { Avatar } from "../../components/Avatar/Avatar.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import { Link } from "../../components/Link/Link.jsx";

const Phrase = ({ children }) => (
  <span className="c-theme-phrase">{children}</span>
);

const crafts = [
  {
    icon: "sun",
    title: "素材を選ぶ",
    description: "産地と作り手が見える素材だけを使います（作例）。",
    caption: "素材（4:3、作例）",
  },
  {
    icon: "settings",
    title: "手で仕上げる",
    description: "最後の仕上げは人の手で行い、個体差を残します（作例）。",
    caption: "仕上げの工程（4:3、作例）",
  },
  {
    icon: "refresh",
    title: "長く使える形",
    description: "修理を受け付け、使い続ける前提で設計します（作例）。",
    caption: "修理の様子（4:3、作例）",
  },
];

export const BrandCraftSection = () => (
  <section className={"c-brand-flow"}>
    <div className={"c-brand-flow__inner"}>
      <h2 className={"c-brand-craft__title"}>
        <Phrase>こだわりは、</Phrase>
        <Phrase>3つだけ</Phrase>
      </h2>
      <div className={"c-brand-craft__rows"}>
        {crafts.map((craft) => (
          <article key={craft.title} className={"c-brand-craft__row"}>
            <figure className={"c-brand-craft__figure"}>
              <div
                className={"c-brand-craft__visual"}
                aria-hidden="true"
              >
                <Icon name={craft.icon} size={28} />
              </div>
              <figcaption className={"c-brand-caption"}>
                {craft.caption}
              </figcaption>
            </figure>
            <div className={"c-brand-craft__text"}>
              <h3 className={"c-brand-craft__name"}>{craft.title}</h3>
              <p className={"c-brand-body"}>{craft.description}</p>
            </div>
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
  "愛用者の声です。\n最初の声を大きく置き、残りは寄せを変えて漂わせます。話者はAvatarと人名のキャプションとして下へ添えます。人名は山田・佐藤・鈴木の作例であり、実在の声ではありません。",
  `import { Avatar } from "../../components/Avatar/Avatar.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import { Link } from "../../components/Link/Link.jsx";

const Phrase = ({ children }) => (
  <span className="c-theme-phrase">{children}</span>
);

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
    color: "amber",
    quote: "部屋に置くだけで、空気が少し静かになります。",
  },
  {
    name: "鈴木さん",
    role: "愛用者（作例）",
    color: "blue",
    quote: "贈り物に選んで、相手にも喜ばれました。",
  },
];

export const BrandVoicesSection = () => (
  <section className={"c-brand-flow"}>
    <div className={"c-brand-flow__inner"}>
      <h2 className={"c-brand-voices__title"}>
        <Phrase>使っている人の、</Phrase>
        <Phrase>声</Phrase>
      </h2>
      <p className={"c-brand-voices__note"}>
        人名と肩書きは作例です。実在の声を載せるときは許可と出典を確認します。
      </p>
      <div className={"c-brand-voices__list"}>
        {voices.map((item) => (
          <figure key={item.name} className={"c-brand-voice"}>
            <blockquote className={"c-brand-voice__quote"}>
              {item.quote}
            </blockquote>
            <figcaption className={"c-brand-person"}>
              <Avatar name={item.name} color={item.color} />
              <div>
                <p className={"c-brand-person__name"}>{item.name}</p>
                <p className={"c-brand-person__role"}>{item.role}</p>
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
  "ページの最後に置く静かな導線です。\n色の帯は使わず、白地の中央に金茶の点と明朝体の見出しとリンク1つだけを置きます。",
  `import { Avatar } from "../../components/Avatar/Avatar.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import { Link } from "../../components/Link/Link.jsx";

const Phrase = ({ children }) => (
  <span className="c-theme-phrase">{children}</span>
);

export const BrandCtaSection = () => (
  <section className={"c-brand-closing"}>
    <div className={"c-brand-closing__inner"}>
      <p className={"c-brand-closing__dot"} aria-hidden="true" />
      <h2 className={"c-brand-closing__title"}>
        <Phrase>新しい季節の</Phrase>
        <br />
        <Phrase>コレクションへ</Phrase>
      </h2>
      <p className={"c-brand-body"}>
        最後は導線を1つだけ、静かに置きます。
      </p>
      <p className={"c-brand-closing__link"}>
        <Link href="#" icon="arrow-right">
          コレクションを見る
        </Link>
      </p>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--brand"><BrandCtaSection /></div> */`,
);
