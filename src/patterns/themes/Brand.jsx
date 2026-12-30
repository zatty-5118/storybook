import { Avatar } from "../../components/Avatar/Avatar.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import { Eyebrow, SectionHeading, Phrase } from "./shared.jsx";
import styles from "./Themes.module.css";

const padIndex = (index) => String(index + 1).padStart(2, "0");

/* Brand theme: deep ink primary with a gold-brown accent,
 * serif headings from the existing font tokens, wide
 * whitespace and the figure as the lead. Copy and names are
 * samples. Styles live only in Themes.module.css. */

export const BrandHeroSection = () => (
  <section className={styles["c-theme-hero"]}>
    <div className={styles["c-theme-hero__inner"]}>
      <Eyebrow label="Brand（作例）" />
      <div className={styles["c-theme-hero__grid"]}>
        <div className={styles["c-theme-hero__body"]}>
          <h2 className={styles["c-theme-hero__title"]}>
            <span className={styles["c-theme-hero__title-phrase"]}>
              静けさに、
            </span>
            <br />
            <span className={styles["c-theme-hero__title-phrase"]}>
              かたちを。
            </span>
          </h2>
          <p className={styles["c-theme-hero__lead"]}>
            ブランドの世界観を伝える紹介文を置きます。
            商品の説明より先に、どんな時間を届けるのかを伝えます。
          </p>
          <div className={styles["c-theme-hero__actions"]}>
            <Button size="lg" icon="arrow-right">
              コレクションを見る
            </Button>
            <Button size="lg" variant="outline">
              ブランドについて
            </Button>
          </div>
        </div>
        <figure className={styles["c-theme-hero__figure"]}>
          <div className={styles["c-theme-hero__visual"]} aria-hidden="true">
            <Icon name="sun" size={32} />
          </div>
          <figcaption className={styles["c-theme-hero__caption"]}>
            Fig. 01 — キービジュアル（16:9、作例）
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
);

export const BrandWorldSection = () => (
  <section className={styles["c-theme-section"]}>
    <div className={styles["c-theme-section__inner-narrow"]}>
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
  <section className={styles["c-theme-section"]}>
    <div className={styles["c-theme-section__inner"]}>
      <SectionHeading
        index="02"
        eyebrow="Craft"
        title={<Phrase>こだわりの3つ</Phrase>}
        lead="こだわりは3件前後に絞り、番号と罫線だけで区切ります。"
      />
      <div className={styles["c-theme-index"]}>
        {crafts.map((craft, index) => (
          <article key={craft.title} className={styles["c-theme-index__item"]}>
            <p className={styles["c-theme-index__number"]}>{padIndex(index)}</p>
            <h3 className={styles["c-theme-index__title"]}>
              <span className={styles["c-theme-index__icon"]}>
                <Icon name={craft.icon} size={20} />
              </span>
              {craft.title}
            </h3>
            <p className={styles["c-theme-index__description"]}>
              {craft.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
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
  <section className={styles["c-theme-section"]}>
    <div className={styles["c-theme-section__inner"]}>
      <SectionHeading
        index="03"
        eyebrow="Voices"
        title={<Phrase>使っている人の声</Phrase>}
        lead="人名と肩書きは作例です。実在の声を載せるときは許可と出典を確認します。"
      />
      <div className={styles["c-theme-voices"]}>
        {voices.map((item) => (
          <figure key={item.name} className={styles["c-theme-voice"]}>
            <blockquote className={styles["c-theme-voice__quote"]}>
              {item.quote}
            </blockquote>
            <figcaption className={styles["c-theme-person"]}>
              <Avatar name={item.name} color={item.color} />
              <div>
                <p className={styles["c-theme-person__name"]}>{item.name}</p>
                <p className={styles["c-theme-person__role"]}>{item.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export const BrandCtaSection = () => (
  <section className={styles["c-theme-cta"]}>
    <div className={styles["c-theme-cta__inner"]}>
      <Eyebrow index="04" label="Collection" inverse />
      <h2 className={styles["c-theme-cta__title"]}>
        <span className={styles["c-theme-cta__title-phrase"]}>
          新しい季節の
        </span>
        <br />
        <span className={styles["c-theme-cta__title-phrase"]}>
          コレクションへ
        </span>
      </h2>
      <p className={styles["c-theme-cta__lead"]}>
        最後は導線を1つに絞り、世界観のまま次へ進めます。
      </p>
      <div className={styles["c-theme-cta__actions"]}>
        <Button size="lg" variant="inverse" icon="arrow-right">
          コレクションを見る
        </Button>
      </div>
    </div>
  </section>
);

export const BrandOverview = () => (
  <div className={`${styles["c-theme"]} ${styles["c-theme--brand"]}`}>
    <BrandHeroSection />
    <BrandWorldSection />
    <BrandCraftSection />
    <BrandVoicesSection />
    <BrandCtaSection />
  </div>
);
