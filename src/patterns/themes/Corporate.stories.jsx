import {
  Title,
  Subtitle,
  Description,
  Stories,
} from "@storybook/addon-docs/blocks";
import {
  CorporateOverview,
  CorporateHeaderSection,
  CorporateBusinessSection,
  CorporateCompanySection,
  CorporateNewsSection,
  CorporateFooterSection,
} from "./Corporate.jsx";
import styles from "./Themes.module.css";

/* Show code carries the full section markup, with the existing
 * components visible as components, so a section can be copied
 * as it is shown. Class names are written plainly here. */

const patternDescription = [
  "コーポレートサイトを、既存コンポーネントの組み合わせで組んだ作例です。全体と各セクションの順に載せています。",
  "",
  "会社と事業を伝えるコーポレートサイトで使います。必要なセクションだけを写して、作例の文言と数値を差し替えます。人名・数値はすべて作例です。",
  "",
  "プライマリーは信頼の青です。骨格は他のテーマと違い、サイトの枠そのものを持ちます。Headerとパンくずとページタイトル、均等な事業カード、数字のパネルと会社概要の表、日付付きのお知らせリスト、採用と問い合わせの入口、大きなFooterの順です。見出しは英字ラベルと題名の左寄せで毎回同じ形にし、情報を探しやすくします。コンテンツの面は最大1200pxです。上部ツールバーのPC／SPでレイアウトを切り替えられ、SPではナビがハンバーガーメニューになり、列が縦に積み重なります。"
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
  "コーポレートサイト全体を通しで見る形です。\n高さを出した枠の中でスクロールします。HeaderからFooterまで、サイトの枠を通しで確認できます。\n各セクションの組み方は下の個別ストーリーに載せています。上部ツールバーのPC／SPでレイアウトを切り替えられます。",
  `export const CorporateOverview = () => (
  <div className="c-theme c-theme--corporate">
    <CorporateHeaderSection />
    <CorporateBusinessSection />
    <CorporateCompanySection />
    <CorporateNewsSection />
    <CorporateFooterSection />
  </div>
);`,
);

export const Header = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--corporate"]}`}>
      <CorporateHeaderSection />
    </div>
  ),
  "サイトの枠の上部です。\nHeaderコンポーネントのロゴとナビと問い合わせボタン、その下にBreadcrumbと、左に青い縦線を付けたページタイトルを置きます。\n現在地とページの主題が最初に分かる形です。SPではナビがハンバーガーメニューになります。",
  `import { Badge } from "../../components/Badge/Badge.jsx";
import { Breadcrumb } from "../../components/Breadcrumb/Breadcrumb.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card, CardGrid } from "../../components/Card/Card.jsx";
import { Footer } from "../../components/Footer/Footer.jsx";
import { Header } from "../../components/Header/Header.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import { Link } from "../../components/Link/Link.jsx";
import {

const Phrase = ({ children }) => (
  <span className="c-theme-phrase">{children}</span>
);

const navItems = [
  { value: "business", label: "事業紹介", href: "#" },
  { value: "company", label: "会社情報", href: "#" },
  { value: "news", label: "お知らせ", href: "#" },
  { value: "recruit", label: "採用情報", href: "#" },
];

export const CorporateHeaderSection = () => (
  <section className={"c-corp-head"}>
    <Header
      logo="会社名（作例）"
      items={navItems}
      current="business"
      action={<Button icon="mail">お問い合わせ</Button>}
    />
    <div className={"c-corp-head__inner"}>
      <Breadcrumb
        items={[
          { label: "ホーム", href: "#" },
          { label: "事業紹介", href: "#" },
          { label: "事業一覧" },
        ]}
      />
      <div className={"c-corp-head__title-block"}>
        <h2 className={"c-corp-head__title"}>
          <Phrase>事業を通じて、</Phrase>
          <Phrase>社会へ。</Phrase>
        </h2>
        <p className={"c-corp-head__lead"}>
          会社が何をしているのかを、最初の一文で伝えます。
          事業・会社情報・お知らせへ、迷わず進める導線にします。
        </p>
      </div>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--corporate"><CorporateHeaderSection /></div> */`,
);

export const Business = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--corporate"]}`}>
      <CorporateBusinessSection />
    </div>
  ),
  "事業紹介です。\n事業は均等なCardで並べ、カード全体が詳細ページへのリンクになります。\nブランドテーマのようにずらさず、揃えて並べるのがコーポレートの骨格です。",
  `import { Badge } from "../../components/Badge/Badge.jsx";
import { Breadcrumb } from "../../components/Breadcrumb/Breadcrumb.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card, CardGrid } from "../../components/Card/Card.jsx";
import { Footer } from "../../components/Footer/Footer.jsx";
import { Header } from "../../components/Header/Header.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import { Link } from "../../components/Link/Link.jsx";
import {

const Phrase = ({ children }) => (
  <span className="c-theme-phrase">{children}</span>
);

const businesses = [
  {
    title: "事業A（作例）",
    description: "事業の内容と、誰の課題を解くのかを2行で書きます。",
    icon: "settings",
  },
  {
    title: "事業B（作例）",
    description: "事業の内容と、提供範囲を2行で書きます。",
    icon: "globe",
  },
  {
    title: "事業C（作例）",
    description: "事業の内容と、強みを2行で書きます。",
    icon: "bell",
  },
];

export const CorporateBusinessSection = () => (
  <section className={"c-corp-section"}>
    <div className={"c-corp-section__inner"}>
      <div className={"c-corp-heading"}>
        <p className={"c-corp-heading__label"}>Business</p>
        <h2 className={"c-corp-heading__title"}>
          <Phrase>事業紹介</Phrase>
        </h2>
        <p className={"c-corp-heading__lead"}>
          事業は均等なカードで並べ、各事業の詳細ページへつなぎます。
        </p>
      </div>
      <CardGrid>
        {businesses.map((business) => (
          <Card
            key={business.title}
            title={business.title}
            description={business.description}
            href="#"
          >
            <span className={"c-corp-business__more"}>
              <Icon name={business.icon} size={18} />
              詳しく見る
              <Icon name="arrow-right" size={18} />
            </span>
          </Card>
        ))}
      </CardGrid>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--corporate"><CorporateBusinessSection /></div> */`,
);

export const Company = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--corporate"]}`}>
      <CorporateCompanySection />
    </div>
  ),
  "会社情報です。\n数字は淡色のパネルに罫線で区切って並べ、会社概要はTableコンポーネントの表組みにします。\n数値と概要は作例であり、実物を載せるときは時点と出典を添えます。",
  `import { Badge } from "../../components/Badge/Badge.jsx";
import { Breadcrumb } from "../../components/Breadcrumb/Breadcrumb.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card, CardGrid } from "../../components/Card/Card.jsx";
import { Footer } from "../../components/Footer/Footer.jsx";
import { Header } from "../../components/Header/Header.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import { Link } from "../../components/Link/Link.jsx";
import {

const Phrase = ({ children }) => (
  <span className="c-theme-phrase">{children}</span>
);

const figures = [
  { value: "1998年", label: "設立（作例）" },
  { value: "480名", label: "従業員・連結（作例）" },
  { value: "12か所", label: "拠点・国内と海外（作例）" },
  { value: "96億円", label: "売上・前年度（作例）" },
];

const profile = [
  { term: "会社名", value: "株式会社サンプル（作例）" },
  { term: "設立", value: "1998年4月（作例）" },
  { term: "資本金", value: "3億円（作例）" },
  { term: "代表者", value: "山田 太郎（作例）" },
  { term: "所在地", value: "東京都千代田区（作例）" },
  { term: "事業内容", value: "事業A・事業B・事業C（作例）" },
];

export const CorporateCompanySection = () => (
  <section className={"c-corp-section"}>
    <div className={"c-corp-section__inner"}>
      <div className={"c-corp-heading"}>
        <p className={"c-corp-heading__label"}>Company</p>
        <h2 className={"c-corp-heading__title"}>
          <Phrase>会社情報</Phrase>
        </h2>
        <p className={"c-corp-heading__lead"}>
          数値と会社概要はすべて作例です。実物を載せるときは時点と出典を添えます。
        </p>
      </div>
      <div className={"c-corp-figures"}>
        {figures.map((figure) => (
          <div key={figure.label} className={"c-corp-figures__item"}>
            <p className={"c-corp-figures__value"}>{figure.value}</p>
            <p className={"c-corp-figures__label"}>{figure.label}</p>
          </div>
        ))}
      </div>
      <Table caption="会社概要（作例）" striped>
        <TableHead>
          <TableRow>
            <TableHeaderCell>項目</TableHeaderCell>
            <TableHeaderCell>内容</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {profile.map((row) => (
            <TableRow key={row.term}>
              <TableCell>{row.term}</TableCell>
              <TableCell>{row.value}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--corporate"><CorporateCompanySection /></div> */`,
);

export const News = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--corporate"]}`}>
      <CorporateNewsSection />
    </div>
  ),
  "お知らせです。\n日付と分類のBadgeと題名と矢印を罫線の行で並べ、最後に一覧へのリンクを右へ置きます。\nSPでは題名が2行目へ回ります。",
  `import { Badge } from "../../components/Badge/Badge.jsx";
import { Breadcrumb } from "../../components/Breadcrumb/Breadcrumb.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card, CardGrid } from "../../components/Card/Card.jsx";
import { Footer } from "../../components/Footer/Footer.jsx";
import { Header } from "../../components/Header/Header.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import { Link } from "../../components/Link/Link.jsx";
import {

const Phrase = ({ children }) => (
  <span className="c-theme-phrase">{children}</span>
);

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
  {
    date: "2026.11.15",
    tag: "お知らせ",
    title: "本社移転のお知らせ（作例）",
  },
];

export const CorporateNewsSection = () => (
  <section className={"c-corp-section"}>
    <div className={"c-corp-section__inner"}>
      <div className={"c-corp-heading"}>
        <p className={"c-corp-heading__label"}>News</p>
        <h2 className={"c-corp-heading__title"}>
          <Phrase>お知らせ</Phrase>
        </h2>
      </div>
      <ul className={"c-corp-news"}>
        {news.map((item) => (
          <li key={item.title} className={"c-corp-news__item"}>
            <p className={"c-corp-news__date"}>{item.date}</p>
            <Badge label={item.tag} variant="info" />
            <p className={"c-corp-news__title"}>{item.title}</p>
            <span className={"c-corp-news__chevron"} aria-hidden="true">
              <Icon name="chevron-right" size={18} />
            </span>
          </li>
        ))}
      </ul>
      <p className={"c-corp-news__more"}>
        <Link href="#" icon="arrow-right">
          お知らせ一覧を見る
        </Link>
      </p>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--corporate"><CorporateNewsSection /></div> */`,
);

export const Footer = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--corporate"]}`}>
      <CorporateFooterSection />
    </div>
  ),
  "ページの最後です。\n採用と問い合わせの入口カードを並べ、その下にFooterコンポーネントでサイトマップと著作権表示をまとめます。\nSPではフッターのリンク列がアコーディオンになります。",
  `import { Badge } from "../../components/Badge/Badge.jsx";
import { Breadcrumb } from "../../components/Breadcrumb/Breadcrumb.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card, CardGrid } from "../../components/Card/Card.jsx";
import { Footer } from "../../components/Footer/Footer.jsx";
import { Header } from "../../components/Header/Header.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import { Link } from "../../components/Link/Link.jsx";
import {

const footerColumns = [
  {
    title: "事業紹介",
    links: [
      { label: "事業A", href: "#" },
      { label: "事業B", href: "#" },
      { label: "事業C", href: "#" },
    ],
  },
  {
    title: "会社情報",
    links: [
      { label: "会社概要", href: "#" },
      { label: "沿革", href: "#" },
      { label: "アクセス", href: "#" },
    ],
  },
  {
    title: "その他",
    links: [
      { label: "お知らせ", href: "#" },
      { label: "採用情報", href: "#" },
      { label: "お問い合わせ", href: "#" },
    ],
  },
];

export const CorporateFooterSection = () => (
  <section className={"c-corp-closing"}>
    <div className={"c-corp-section__inner"}>
      <div className={"c-corp-entry"}>
        <Card
          title="採用情報"
          description="一緒に働く仲間を募集しています（作例）。"
          variant="filled"
        >
          <Button icon="arrow-right">採用情報を見る</Button>
        </Card>
        <Card
          title="お問い合わせ"
          description="事業やサービスについての相談を受け付けています（作例）。"
          variant="filled"
        >
          <Button variant="outline" icon="mail">
            お問い合わせ
          </Button>
        </Card>
      </div>
    </div>
    <Footer
      className="c-corp-footer"
      logo="会社名（作例）"
      description="事業を通じて、社会へ。会社の説明文を短く置きます（作例）。"
      columns={footerColumns}
      copyright="© 2026 会社名（作例）"
      legal={[
        { label: "プライバシーポリシー", href: "#" },
        { label: "サイトマップ", href: "#" },
      ]}
    />
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--corporate"><CorporateFooterSection /></div> */`,
);
