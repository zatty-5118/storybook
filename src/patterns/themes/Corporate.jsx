import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import { Eyebrow, SectionHeading, Phrase } from "./shared.jsx";
import styles from "./Themes.module.css";

const padIndex = (index) => String(index + 1).padStart(2, "0");

/* Corporate theme: the current trustworthy blue primary,
 * white ground with hairline rules, information organised
 * left-aligned. Copy and figures are samples. Styles live
 * only in Themes.module.css. */

export const CorporateHeroSection = () => (
  <section className={styles["c-theme-hero"]}>
    <div className={styles["c-theme-hero__inner"]}>
      <Eyebrow label="Corporate（作例）" />
      <div className={styles["c-theme-hero__grid"]}>
        <div className={styles["c-theme-hero__body"]}>
          <h2 className={styles["c-theme-hero__title"]}>
            <span className={styles["c-theme-hero__title-phrase"]}>
              事業を通じて、
            </span>
            <br />
            <span className={styles["c-theme-hero__title-phrase"]}>
              社会へ。
            </span>
          </h2>
          <p className={styles["c-theme-hero__lead"]}>
            会社が何をしているのかを、最初の一文で伝える紹介文を置きます。
            事業・実績・お知らせへ迷わず進める導線にします。
          </p>
          <div className={styles["c-theme-hero__actions"]}>
            <Button size="lg" icon="arrow-right">
              事業紹介を見る
            </Button>
            <Button size="lg" variant="outline">
              会社概要
            </Button>
          </div>
        </div>
        <figure className={styles["c-theme-hero__figure"]}>
          <div className={styles["c-theme-hero__visual"]} aria-hidden="true">
            <Icon name="globe" size={32} />
          </div>
          <figcaption className={styles["c-theme-hero__caption"]}>
            Fig. 01 — 本社イメージ（16:9、作例）
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
);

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
  <section className={styles["c-theme-section"]}>
    <div className={styles["c-theme-section__inner"]}>
      <SectionHeading
        index="01"
        eyebrow="Business"
        title={<Phrase>事業紹介</Phrase>}
        lead="事業は番号と罫線で区切り、各事業の詳細ページへつなぎます。"
      />
      <div className={styles["c-theme-index"]}>
        {businesses.map((business, index) => (
          <article
            key={business.title}
            className={styles["c-theme-index__item"]}
          >
            <p className={styles["c-theme-index__number"]}>{padIndex(index)}</p>
            <h3 className={styles["c-theme-index__title"]}>
              <span className={styles["c-theme-index__icon"]}>
                <Icon name={business.icon} size={20} />
              </span>
              {business.title}
            </h3>
            <p className={styles["c-theme-index__description"]}>
              {business.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const figures = [
  { value: "設立 1998年", label: "創業（作例）" },
  { value: "従業員 480名", label: "連結（作例）" },
  { value: "拠点 12か所", label: "国内・海外（作例）" },
  { value: "売上 96億円", label: "前年度（作例）" },
];

export const CorporateFiguresSection = () => (
  <section className={styles["c-theme-section"]}>
    <div className={styles["c-theme-section__inner"]}>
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
      <div className={styles["c-theme-stats"]}>
        {figures.map((figure) => (
          <div key={figure.label} className={styles["c-theme-stats__item"]}>
            <p className={styles["c-theme-stats__value"]}>{figure.value}</p>
            <p className={styles["c-theme-stats__label"]}>{figure.label}</p>
          </div>
        ))}
      </div>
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
];

export const CorporateNewsSection = () => (
  <section className={styles["c-theme-section"]}>
    <div className={styles["c-theme-section__inner"]}>
      <SectionHeading
        index="03"
        eyebrow="News"
        title={<Phrase>お知らせ</Phrase>}
        lead="日付と分類と題名だけを罫線の行で並べ、一覧ページへつなぎます。"
      />
      <ul className={styles["c-theme-news"]}>
        {news.map((item) => (
          <li key={item.title} className={styles["c-theme-news__item"]}>
            <p className={styles["c-theme-news__date"]}>{item.date}</p>
            <Badge label={item.tag} variant="info" />
            <p className={styles["c-theme-news__title"]}>{item.title}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export const CorporateCtaSection = () => (
  <section className={styles["c-theme-cta"]}>
    <div className={styles["c-theme-cta__inner"]}>
      <Eyebrow index="04" label="Recruit / Contact" inverse />
      <h2 className={styles["c-theme-cta__title"]}>
        <span className={styles["c-theme-cta__title-phrase"]}>
          一緒に働く、
        </span>
        <br />
        <span className={styles["c-theme-cta__title-phrase"]}>
          相談する
        </span>
      </h2>
      <p className={styles["c-theme-cta__lead"]}>
        採用と問い合わせの導線を、最後に並べて置きます。
      </p>
      <div className={styles["c-theme-cta__actions"]}>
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

export const CorporateOverview = () => (
  <div className={`${styles["c-theme"]} ${styles["c-theme--corporate"]}`}>
    <CorporateHeroSection />
    <CorporateBusinessSection />
    <CorporateFiguresSection />
    <CorporateNewsSection />
    <CorporateCtaSection />
  </div>
);
