import { Badge } from "../../components/Badge/Badge.jsx";
import { Breadcrumb } from "../../components/Breadcrumb/Breadcrumb.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card, CardGrid } from "../../components/Card/Card.jsx";
import { Footer } from "../../components/Footer/Footer.jsx";
import { Header } from "../../components/Header/Header.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import { Link } from "../../components/Link/Link.jsx";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "../../components/Table/Table.jsx";
import { Phrase } from "./shared.jsx";
import styles from "./Themes.module.css";

/* Corporate theme: the current trustworthy blue primary.
 * The skeleton is a whole site frame, unlike the other
 * themes: a Header with navigation, a breadcrumb and page
 * title, even business cards, figures beside a company
 * profile table, a dated news list, and a large Footer.
 * Information is easy to find and nothing drifts. Copy and
 * figures are samples. Styles live only in
 * Themes.module.css; this file uses class names only. */

const navItems = [
  { value: "business", label: "事業紹介", href: "#" },
  { value: "company", label: "会社情報", href: "#" },
  { value: "news", label: "お知らせ", href: "#" },
  { value: "recruit", label: "採用情報", href: "#" },
];

export const CorporateHeaderSection = () => (
  <section className={styles["c-corp-head"]}>
    <Header
      logo="会社名（作例）"
      items={navItems}
      current="business"
      action={<Button icon="mail">お問い合わせ</Button>}
    />
    <div className={styles["c-corp-head__inner"]}>
      <Breadcrumb
        items={[
          { label: "ホーム", href: "#" },
          { label: "事業紹介", href: "#" },
          { label: "事業一覧" },
        ]}
      />
      <div className={styles["c-corp-head__title-block"]}>
        <h2 className={styles["c-corp-head__title"]}>
          <Phrase>事業を通じて、</Phrase>
          <Phrase>社会へ。</Phrase>
        </h2>
        <p className={styles["c-corp-head__lead"]}>
          会社が何をしているのかを、最初の一文で伝えます。
          事業・会社情報・お知らせへ、迷わず進める導線にします。
        </p>
      </div>
    </div>
  </section>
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
  <section className={styles["c-corp-section"]}>
    <div className={styles["c-corp-section__inner"]}>
      <div className={styles["c-corp-heading"]}>
        <p className={styles["c-corp-heading__label"]}>Business</p>
        <h2 className={styles["c-corp-heading__title"]}>
          <Phrase>事業紹介</Phrase>
        </h2>
        <p className={styles["c-corp-heading__lead"]}>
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
            <span className={styles["c-corp-business__more"]}>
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
  <section className={styles["c-corp-section"]}>
    <div className={styles["c-corp-section__inner"]}>
      <div className={styles["c-corp-heading"]}>
        <p className={styles["c-corp-heading__label"]}>Company</p>
        <h2 className={styles["c-corp-heading__title"]}>
          <Phrase>会社情報</Phrase>
        </h2>
        <p className={styles["c-corp-heading__lead"]}>
          数値と会社概要はすべて作例です。実物を載せるときは時点と出典を添えます。
        </p>
      </div>
      <div className={styles["c-corp-figures"]}>
        {figures.map((figure) => (
          <div key={figure.label} className={styles["c-corp-figures__item"]}>
            <p className={styles["c-corp-figures__value"]}>{figure.value}</p>
            <p className={styles["c-corp-figures__label"]}>{figure.label}</p>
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
  <section className={styles["c-corp-section"]}>
    <div className={styles["c-corp-section__inner"]}>
      <div className={styles["c-corp-heading"]}>
        <p className={styles["c-corp-heading__label"]}>News</p>
        <h2 className={styles["c-corp-heading__title"]}>
          <Phrase>お知らせ</Phrase>
        </h2>
      </div>
      <ul className={styles["c-corp-news"]}>
        {news.map((item) => (
          <li key={item.title} className={styles["c-corp-news__item"]}>
            <p className={styles["c-corp-news__date"]}>{item.date}</p>
            <Badge label={item.tag} variant="info" />
            <p className={styles["c-corp-news__title"]}>{item.title}</p>
            <span className={styles["c-corp-news__chevron"]} aria-hidden="true">
              <Icon name="chevron-right" size={18} />
            </span>
          </li>
        ))}
      </ul>
      <p className={styles["c-corp-news__more"]}>
        <Link href="#" icon="arrow-right">
          お知らせ一覧を見る
        </Link>
      </p>
    </div>
  </section>
);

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
  <section className={styles["c-corp-closing"]}>
    <div className={styles["c-corp-section__inner"]}>
      <div className={styles["c-corp-entry"]}>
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
      className={styles["c-corp-footer"]}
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

export const CorporateOverview = () => (
  <div className={`${styles["c-theme"]} ${styles["c-theme--corporate"]}`}>
    <CorporateHeaderSection />
    <CorporateBusinessSection />
    <CorporateCompanySection />
    <CorporateNewsSection />
    <CorporateFooterSection />
  </div>
);
