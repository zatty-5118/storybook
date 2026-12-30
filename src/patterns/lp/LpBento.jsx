import { Accordion, AccordionItem } from "../../components/Accordion/Accordion.jsx";
import { Avatar } from "../../components/Avatar/Avatar.jsx";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Icon } from "../../components/Icon/Icon.jsx";
import {
  faqs,
  features,
  heroLead,
  heroNote,
  plans,
  stats,
  steps,
  testimonials,
} from "./LpContent.js";
import styles from "./LpBento.module.css";

/* LP section examples in a bento-grid style: tiles of mixed
 * sizes instead of even columns. A large tile carries the
 * visual or a headline figure, small tiles carry single
 * features, so the eye lands on one thing first. Copy matches
 * the editorial variant (LpSections.jsx) for comparison.
 * Styles live only in LpBento.module.css; class names only. */

const SectionHeading = ({ badge, title, lead }) => (
  <div className={styles["c-lp-bento-heading"]}>
    <Badge label={badge} variant="info" />
    <h2 className={styles["c-lp-bento-heading__title"]}>{title}</h2>
    {lead ? <p className={styles["c-lp-bento-heading__lead"]}>{lead}</p> : null}
  </div>
);

const HeroTitle = () => (
  <h2 className={styles["c-lp-bento-hero__title"]}>
    <span className={styles["c-lp-bento-hero__title-phrase"]}>
      毎日の業務を、
    </span>
    <br />
    <span className={styles["c-lp-bento-hero__title-phrase"]}>
      もっと軽く。
    </span>
  </h2>
);

export const HeroSection = () => (
  <section className={styles["c-lp-bento-hero"]}>
    <div className={styles["c-lp-bento-hero__inner"]}>
      <div className={styles["c-lp-bento-hero__body"]}>
        <Badge label="Service Introduction（作例）" variant="info" />
        <HeroTitle />
        <p className={styles["c-lp-bento-hero__lead"]}>{heroLead}</p>
        <div className={styles["c-lp-bento-hero__actions"]}>
          <Button size="lg" icon="arrow-right">
            無料で始める
          </Button>
          <Button size="lg" variant="outline">
            資料を見る
          </Button>
        </div>
        <p className={styles["c-lp-bento-hero__note"]}>{heroNote}</p>
      </div>
      <div className={styles["c-lp-bento-hero__mosaic"]}>
        <div
          className={`${styles["c-lp-bento-tile"]} ${styles["c-lp-bento-tile--visual"]}`}
          aria-hidden="true"
        >
          <Icon name="calendar" size={40} />
          <span className={styles["c-lp-bento-tile__caption"]}>
            画面イメージ（作例）
          </span>
        </div>
        <div
          className={`${styles["c-lp-bento-tile"]} ${styles["c-lp-bento-tile--primary"]}`}
        >
          <p className={styles["c-lp-bento-tile__value"]}>{stats[0].value}</p>
          <p className={styles["c-lp-bento-tile__label"]}>{stats[0].label}</p>
        </div>
        <div className={styles["c-lp-bento-tile"]}>
          <p className={styles["c-lp-bento-tile__value"]}>{stats[1].value}</p>
          <p className={styles["c-lp-bento-tile__label"]}>{stats[1].label}</p>
        </div>
        <div className={styles["c-lp-bento-tile"]}>
          <span className={styles["c-lp-bento-tile__icon"]}>
            <Icon name="bell" size={24} />
          </span>
          <p className={styles["c-lp-bento-tile__label"]}>
            {features[1].title}
          </p>
        </div>
      </div>
    </div>
  </section>
);

export const FeaturesSection = () => (
  <section className={styles["c-lp-bento-section"]}>
    <div className={styles["c-lp-bento-section__inner"]}>
      <SectionHeading
        badge="Features"
        title={
          <>
            <span className={styles["c-lp-bento-heading__title-phrase"]}>
              現場の手間を
            </span>
            <span className={styles["c-lp-bento-heading__title-phrase"]}>
              減らす
            </span>
            <span className={styles["c-lp-bento-heading__title-phrase"]}>
              3つの仕組み
            </span>
          </>
        }
        lead="特徴は3件前後に絞り、機能名ではなく得られる結果で書きます。いちばん伝えたい1件を大きなタイルに置きます。"
      />
      <div className={styles["c-lp-bento-grid"]}>
        <article
          className={`${styles["c-lp-bento-tile"]} ${styles["c-lp-bento-tile--large"]}`}
        >
          <span className={styles["c-lp-bento-tile__icon"]}>
            <Icon name={features[0].icon} size={28} />
          </span>
          <h3 className={styles["c-lp-bento-tile__title"]}>
            {features[0].title}
          </h3>
          <p className={styles["c-lp-bento-tile__description"]}>
            {features[0].description}
          </p>
          <div
            className={styles["c-lp-bento-tile__visual"]}
            aria-hidden="true"
          >
            <Icon name="calendar" size={32} />
          </div>
        </article>
        <article
          className={`${styles["c-lp-bento-tile"]} ${styles["c-lp-bento-tile--dark"]}`}
        >
          <span className={styles["c-lp-bento-tile__icon"]}>
            <Icon name={features[1].icon} size={28} />
          </span>
          <h3 className={styles["c-lp-bento-tile__title"]}>
            {features[1].title}
          </h3>
          <p className={styles["c-lp-bento-tile__description"]}>
            {features[1].description}
          </p>
        </article>
        <article className={styles["c-lp-bento-tile"]}>
          <span className={styles["c-lp-bento-tile__icon"]}>
            <Icon name={features[2].icon} size={28} />
          </span>
          <h3 className={styles["c-lp-bento-tile__title"]}>
            {features[2].title}
          </h3>
          <p className={styles["c-lp-bento-tile__description"]}>
            {features[2].description}
          </p>
        </article>
        <div
          className={`${styles["c-lp-bento-tile"]} ${styles["c-lp-bento-tile--wide"]} ${styles["c-lp-bento-tile--soft"]}`}
        >
          <p className={styles["c-lp-bento-tile__value"]}>{stats[2].value}</p>
          <p className={styles["c-lp-bento-tile__label"]}>{stats[2].label}</p>
        </div>
      </div>
    </div>
  </section>
);

export const StepsSection = () => (
  <section className={styles["c-lp-bento-section"]}>
    <div className={styles["c-lp-bento-section__inner"]}>
      <SectionHeading
        badge="How It Works"
        title={
          <>
            <span className={styles["c-lp-bento-heading__title-phrase"]}>
              始めるまで
            </span>
            <span className={styles["c-lp-bento-heading__title-phrase"]}>
              3ステップ
            </span>
          </>
        }
        lead="申込から利用開始までの手順と、かかる手間を先に見せます。"
      />
      <ol className={styles["c-lp-bento-steps"]}>
        {steps.map((step, index) => (
          <li key={step.title} className={styles["c-lp-bento-step"]}>
            <p className={styles["c-lp-bento-step__number"]} aria-hidden="true">
              {index + 1}
            </p>
            <h3 className={styles["c-lp-bento-step__title"]}>{step.title}</h3>
            <p className={styles["c-lp-bento-step__description"]}>
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export const PricingSection = () => (
  <section className={styles["c-lp-bento-section"]}>
    <div className={styles["c-lp-bento-section__inner"]}>
      <SectionHeading
        badge="Pricing"
        title={
          <>
            <span className={styles["c-lp-bento-heading__title-phrase"]}>
              店舗の規模に
            </span>
            <span className={styles["c-lp-bento-heading__title-phrase"]}>
              合わせた料金
            </span>
          </>
        }
        lead="価格は作例です。税込・税抜の別と、無料期間の条件を必ず添えます。"
      />
      <div className={styles["c-lp-bento-plans"]}>
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={
              plan.recommended
                ? `${styles["c-lp-bento-plan"]} ${styles["c-lp-bento-plan--recommended"]}`
                : styles["c-lp-bento-plan"]
            }
          >
            <div className={styles["c-lp-bento-plan__head"]}>
              <h3 className={styles["c-lp-bento-plan__name"]}>{plan.name}</h3>
              {plan.recommended ? (
                <Badge label="おすすめ" variant="success" />
              ) : null}
            </div>
            <p className={styles["c-lp-bento-plan__price"]}>{plan.price}</p>
            <p className={styles["c-lp-bento-plan__description"]}>
              {plan.description}
            </p>
            <div className={styles["c-lp-bento-plan__action"]}>
              <Button variant={plan.recommended ? "inverse" : "outline"}>
                このプランで始める
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const Person = ({ item }) => (
  <figcaption className={styles["c-lp-bento-person"]}>
    <Avatar name={item.name} color={item.color} />
    <div>
      <p className={styles["c-lp-bento-person__name"]}>{item.name}</p>
      <p className={styles["c-lp-bento-person__role"]}>{item.role}</p>
    </div>
  </figcaption>
);

export const TestimonialsSection = () => (
  <section className={styles["c-lp-bento-section"]}>
    <div className={styles["c-lp-bento-section__inner"]}>
      <SectionHeading
        badge="Voices"
        title={
          <>
            <span className={styles["c-lp-bento-heading__title-phrase"]}>
              使っている
            </span>
            <span className={styles["c-lp-bento-heading__title-phrase"]}>
              人の声
            </span>
          </>
        }
        lead="人名と肩書きは作例です。実在の声を載せるときは許可と出典を確認します。"
      />
      <div className={styles["c-lp-bento-grid"]}>
        <figure
          className={`${styles["c-lp-bento-tile"]} ${styles["c-lp-bento-tile--large"]} ${styles["c-lp-bento-tile--soft"]}`}
        >
          <blockquote className={styles["c-lp-bento-voice__quote-large"]}>
            {testimonials[0].quote}
          </blockquote>
          <Person item={testimonials[0]} />
        </figure>
        {testimonials.slice(1).map((item, index) => (
          <figure
            key={item.name}
            className={
              index === 1
                ? `${styles["c-lp-bento-tile"]} ${styles["c-lp-bento-tile--full"]}`
                : styles["c-lp-bento-tile"]
            }
          >
            <blockquote className={styles["c-lp-bento-voice__quote"]}>
              {item.quote}
            </blockquote>
            <Person item={item} />
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export const StatsSection = () => (
  <section className={styles["c-lp-bento-section"]}>
    <div className={styles["c-lp-bento-section__inner"]}>
      <SectionHeading
        badge="Results"
        title={
          <>
            <span className={styles["c-lp-bento-heading__title-phrase"]}>
              数字で見る
            </span>
            <span className={styles["c-lp-bento-heading__title-phrase"]}>
              導入の効果
            </span>
          </>
        }
        lead="数値はすべて作例です。実績を載せるときは集計期間と母数を添えます。"
      />
      <div className={styles["c-lp-bento-grid"]}>
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={
              index === 0
                ? `${styles["c-lp-bento-tile"]} ${styles["c-lp-bento-tile--wide"]} ${styles["c-lp-bento-tile--primary"]}`
                : index >= 2
                  ? `${styles["c-lp-bento-tile"]} ${styles["c-lp-bento-tile--half"]}`
                  : styles["c-lp-bento-tile"]
            }
          >
            <p className={styles["c-lp-bento-tile__value"]}>{stat.value}</p>
            <p className={styles["c-lp-bento-tile__label"]}>{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const FaqSection = () => (
  <section className={styles["c-lp-bento-section"]}>
    <div className={styles["c-lp-bento-section__inner-narrow"]}>
      <SectionHeading
        badge="FAQ"
        title={
          <span className={styles["c-lp-bento-heading__title-phrase"]}>
            よくある質問
          </span>
        }
        lead="申込前に多い疑問へ先に答え、問い合わせの手間を減らします。"
      />
      <div className={styles["c-lp-bento-faq"]}>
        <Accordion defaultOpen={["trial"]}>
          {faqs.map((faq) => (
            <AccordionItem key={faq.value} value={faq.value} title={faq.title}>
              {faq.answer}
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  </section>
);

export const CtaSection = () => (
  <section className={styles["c-lp-bento-cta"]}>
    <div className={styles["c-lp-bento-cta__panel"]}>
      <h2 className={styles["c-lp-bento-cta__title"]}>
        <span className={styles["c-lp-bento-cta__title-phrase"]}>
          まずは無料で
        </span>
        <br />
        <span className={styles["c-lp-bento-cta__title-phrase"]}>
          試してみませんか
        </span>
      </h2>
      <p className={styles["c-lp-bento-cta__lead"]}>
        ページの最後では、次に押すボタンを1つに絞って置きます。
      </p>
      <div className={styles["c-lp-bento-cta__actions"]}>
        <Button size="lg" variant="inverse" icon="arrow-right">
          無料で始める
        </Button>
      </div>
    </div>
  </section>
);
