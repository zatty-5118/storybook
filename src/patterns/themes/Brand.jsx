import { Avatar } from "../../components/Avatar/Avatar.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import { Link } from "../../components/Link/Link.jsx";
import { Phrase } from "./shared.jsx";
import styles from "./Themes.module.css";

/* Brand theme: deep ink primary with a gold-brown accent.
 * The skeleton is deliberately unlike the other themes: no
 * section dividers, no numbered labels, no rules and no
 * colour bands. Large figures and short serif phrases drift
 * past each other at uneven offsets, and whitespace does the
 * separating. Copy and names are samples. Styles live only
 * in Themes.module.css; this file uses class names only. */

export const BrandHeroSection = () => (
  <section className={styles["c-brand-hero"]}>
    <div className={styles["c-brand-hero__inner"]}>
      <p className={styles["c-brand-hero__mark"]}>Atelier（作例）</p>
      <p className={styles["c-brand-hero__side"]} aria-hidden="true">
        Spring Collection
      </p>
      <h2 className={styles["c-brand-hero__title"]}>
        <Phrase>静けさに、</Phrase>
        <br />
        <Phrase>かたちを。</Phrase>
      </h2>
      <figure className={styles["c-brand-hero__figure"]}>
        <div className={styles["c-brand-hero__visual"]} aria-hidden="true">
          <Icon name="sun" size={32} />
        </div>
        <figcaption className={styles["c-brand-caption"]}>
          キービジュアル（3:4、作例）
        </figcaption>
      </figure>
      <p className={styles["c-brand-hero__lead"]}>
        商品の説明より先に、
        <br />
        どんな時間を届けるのかを。
      </p>
      <p className={styles["c-brand-hero__link"]}>
        <Link href="#" icon="arrow-right">
          コレクションを見る
        </Link>
      </p>
    </div>
  </section>
);

export const BrandWorldSection = () => (
  <section className={styles["c-brand-flow"]}>
    <div className={styles["c-brand-flow__inner"]}>
      <div className={styles["c-brand-world__text"]}>
        <h2 className={styles["c-brand-world__title"]}>
          <Phrase>余白のなかで、</Phrase>
          <br />
          <Phrase>素材が語る</Phrase>
        </h2>
        <p className={styles["c-brand-body"]}>
          世界観の文章は短く置き、読み手の想像に委ねます。
          説明を増やすより、言葉と余白の比率で空気を作ります。
        </p>
      </div>
      <figure className={styles["c-brand-world__figure"]}>
        <div className={styles["c-brand-world__visual"]} aria-hidden="true">
          <Icon name="moon" size={32} />
        </div>
        <figcaption className={styles["c-brand-caption"]}>
          工房の様子（16:9、作例）
        </figcaption>
      </figure>
    </div>
  </section>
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
  <section className={styles["c-brand-flow"]}>
    <div className={styles["c-brand-flow__inner"]}>
      <h2 className={styles["c-brand-craft__title"]}>
        <Phrase>こだわりは、</Phrase>
        <Phrase>3つだけ</Phrase>
      </h2>
      <div className={styles["c-brand-craft__rows"]}>
        {crafts.map((craft) => (
          <article key={craft.title} className={styles["c-brand-craft__row"]}>
            <figure className={styles["c-brand-craft__figure"]}>
              <div
                className={styles["c-brand-craft__visual"]}
                aria-hidden="true"
              >
                <Icon name={craft.icon} size={28} />
              </div>
              <figcaption className={styles["c-brand-caption"]}>
                {craft.caption}
              </figcaption>
            </figure>
            <div className={styles["c-brand-craft__text"]}>
              <h3 className={styles["c-brand-craft__name"]}>{craft.title}</h3>
              <p className={styles["c-brand-body"]}>{craft.description}</p>
            </div>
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
  <section className={styles["c-brand-flow"]}>
    <div className={styles["c-brand-flow__inner"]}>
      <h2 className={styles["c-brand-voices__title"]}>
        <Phrase>使っている人の、</Phrase>
        <Phrase>声</Phrase>
      </h2>
      <p className={styles["c-brand-voices__note"]}>
        人名と肩書きは作例です。実在の声を載せるときは許可と出典を確認します。
      </p>
      <div className={styles["c-brand-voices__list"]}>
        {voices.map((item) => (
          <figure key={item.name} className={styles["c-brand-voice"]}>
            <blockquote className={styles["c-brand-voice__quote"]}>
              {item.quote}
            </blockquote>
            <figcaption className={styles["c-brand-person"]}>
              <Avatar name={item.name} color={item.color} />
              <div>
                <p className={styles["c-brand-person__name"]}>{item.name}</p>
                <p className={styles["c-brand-person__role"]}>{item.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export const BrandCtaSection = () => (
  <section className={styles["c-brand-closing"]}>
    <div className={styles["c-brand-closing__inner"]}>
      <p className={styles["c-brand-closing__dot"]} aria-hidden="true" />
      <h2 className={styles["c-brand-closing__title"]}>
        <Phrase>新しい季節の</Phrase>
        <br />
        <Phrase>コレクションへ</Phrase>
      </h2>
      <p className={styles["c-brand-body"]}>
        最後は導線を1つだけ、静かに置きます。
      </p>
      <p className={styles["c-brand-closing__link"]}>
        <Link href="#" icon="arrow-right">
          コレクションを見る
        </Link>
      </p>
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
