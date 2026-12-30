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
import styles from "./LpDark.module.css";

/* LP section examples on a dark ground: near-black fields,
 * thin large type, and oversized numerals. No glow and no
 * gradients; the colour field and the whitespace do the
 * work. Copy matches the editorial variant (LpSections.jsx)
 * for comparison. Styles live only in LpDark.module.css;
 * this file uses class names only. */

const SectionHeading = ({ label, title, lead }) => (
  <div className={styles["c-lp-dark-heading"]}>
    <p className={styles["c-lp-dark-heading__label"]}>{label}</p>
    <h2 className={styles["c-lp-dark-heading__title"]}>{title}</h2>
    {lead ? <p className={styles["c-lp-dark-heading__lead"]}>{lead}</p> : null}
  </div>
);

export const HeroSection = () => (
  <section className={styles["c-lp-dark-hero"]}>
    <div className={styles["c-lp-dark-hero__inner"]}>
      <div className={styles["c-lp-dark-hero__body"]}>
        <p className={styles["c-lp-dark-hero__label"]}>
          Service Introduction（作例）
        </p>
        <h2 className={styles["c-lp-dark-hero__title"]}>
          <span className={styles["c-lp-dark-hero__title-phrase"]}>
            毎日の業務を、
          </span>
          <br />
          <span className={styles["c-lp-dark-hero__title-phrase"]}>
            もっと軽く。
          </span>
        </h2>
        <p className={styles["c-lp-dark-hero__lead"]}>{heroLead}</p>
        <div className={styles["c-lp-dark-hero__actions"]}>
          <Button size="lg" icon="arrow-right">
            無料で始める
          </Button>
          <Button size="lg" variant="outline">
            資料を見る
          </Button>
        </div>
        <p className={styles["c-lp-dark-hero__note"]}>{heroNote}</p>
      </div>
      <div className={styles["c-lp-dark-hero__visual"]} aria-hidden="true">
        <Icon name="calendar" size={40} />
        <span className={styles["c-lp-dark-hero__caption"]}>
          画面イメージ（16:9、作例）
        </span>
      </div>
    </div>
  </section>
);

export const FeaturesSection = () => (
  <section className={styles["c-lp-dark-section"]}>
    <div className={styles["c-lp-dark-section__inner"]}>
      <SectionHeading
        label="Features"
        title="現場の手間を減らす3つの仕組み"
        lead="特徴は3件前後に絞り、機能名ではなく得られる結果で書きます。"
      />
      <div className={styles["c-lp-dark-features"]}>
        {features.map((feature) => (
          <article key={feature.title} className={styles["c-lp-dark-feature"]}>
            <span className={styles["c-lp-dark-feature__icon"]}>
              <Icon name={feature.icon} size={28} />
            </span>
            <h3 className={styles["c-lp-dark-feature__title"]}>
              {feature.title}
            </h3>
            <p className={styles["c-lp-dark-feature__description"]}>
              {feature.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const StepsSection = () => (
  <section className={styles["c-lp-dark-section"]}>
    <div className={styles["c-lp-dark-section__inner"]}>
      <SectionHeading
        label="How It Works"
        title="始めるまで3ステップ"
        lead="申込から利用開始までの手順と、かかる手間を先に見せます。"
      />
      <ol className={styles["c-lp-dark-steps"]}>
        {steps.map((step, index) => (
          <li key={step.title} className={styles["c-lp-dark-step"]}>
            <p className={styles["c-lp-dark-step__number"]}>
              {String(index + 1).padStart(2, "0")}
            </p>
            <div className={styles["c-lp-dark-step__body"]}>
              <h3 className={styles["c-lp-dark-step__title"]}>{step.title}</h3>
              <p className={styles["c-lp-dark-step__description"]}>
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export const PricingSection = () => (
  <section className={styles["c-lp-dark-section"]}>
    <div className={styles["c-lp-dark-section__inner"]}>
      <SectionHeading
        label="Pricing"
        title="店舗の規模に合わせた料金"
        lead="価格は作例です。税込・税抜の別と、無料期間の条件を必ず添えます。"
      />
      <div className={styles["c-lp-dark-plans"]}>
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={
              plan.recommended
                ? `${styles["c-lp-dark-plan"]} ${styles["c-lp-dark-plan--recommended"]}`
                : styles["c-lp-dark-plan"]
            }
          >
            <div className={styles["c-lp-dark-plan__head"]}>
              <h3 className={styles["c-lp-dark-plan__name"]}>{plan.name}</h3>
              {plan.recommended ? (
                <Badge label="おすすめ" variant="success" />
              ) : null}
            </div>
            <p className={styles["c-lp-dark-plan__price"]}>{plan.price}</p>
            <p className={styles["c-lp-dark-plan__description"]}>
              {plan.description}
            </p>
            <div className={styles["c-lp-dark-plan__action"]}>
              <Button variant={plan.recommended ? "primary" : "outline"}>
                このプランで始める
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const TestimonialsSection = () => (
  <section className={styles["c-lp-dark-section"]}>
    <div className={styles["c-lp-dark-section__inner"]}>
      <SectionHeading
        label="Voices"
        title="使っている人の声"
        lead="人名と肩書きは作例です。実在の声を載せるときは許可と出典を確認します。"
      />
      <div className={styles["c-lp-dark-voices"]}>
        {testimonials.map((item) => (
          <figure key={item.name} className={styles["c-lp-dark-voice"]}>
            <blockquote className={styles["c-lp-dark-voice__quote"]}>
              {item.quote}
            </blockquote>
            <figcaption className={styles["c-lp-dark-person"]}>
              <Avatar name={item.name} color={item.color} />
              <div>
                <p className={styles["c-lp-dark-person__name"]}>{item.name}</p>
                <p className={styles["c-lp-dark-person__role"]}>{item.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export const StatsSection = () => (
  <section className={styles["c-lp-dark-section"]}>
    <div className={styles["c-lp-dark-section__inner"]}>
      <SectionHeading
        label="Results"
        title="数字で見る導入の効果"
        lead="数値はすべて作例です。実績を載せるときは集計期間と母数を添えます。"
      />
      <div className={styles["c-lp-dark-stats"]}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles["c-lp-dark-stats__item"]}>
            <p className={styles["c-lp-dark-stats__value"]}>{stat.value}</p>
            <p className={styles["c-lp-dark-stats__label"]}>{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const FaqSection = () => (
  <section className={styles["c-lp-dark-section"]}>
    <div className={styles["c-lp-dark-section__inner-narrow"]}>
      <SectionHeading
        label="FAQ"
        title="よくある質問"
        lead="申込前に多い疑問へ先に答え、問い合わせの手間を減らします。"
      />
      <div className={styles["c-lp-dark-faq"]}>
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
  <section className={styles["c-lp-dark-cta"]}>
    <div className={styles["c-lp-dark-cta__inner"]}>
      <p className={styles["c-lp-dark-cta__label"]}>Get Started</p>
      <h2 className={styles["c-lp-dark-cta__title"]}>
        <span className={styles["c-lp-dark-cta__title-phrase"]}>
          まずは無料で
        </span>
        <br />
        <span className={styles["c-lp-dark-cta__title-phrase"]}>
          試してみませんか
        </span>
      </h2>
      <p className={styles["c-lp-dark-cta__lead"]}>
        ページの最後では、次に押すボタンを1つに絞って置きます。
      </p>
      <div className={styles["c-lp-dark-cta__actions"]}>
        <Button size="lg" variant="inverse" icon="arrow-right">
          無料で始める
        </Button>
      </div>
    </div>
  </section>
);
