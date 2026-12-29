import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import {
  HeroSection,
  FeaturesSection,
  StepsSection,
  PricingSection,
  TestimonialsSection,
  StatsSection,
  FaqSection,
  CtaSection,
} from "./LpSections.jsx";
import cssSource from "./LpSections.module.css?raw";

const patternDescription = [
  "商品・サービスのLPで使うセクションの組み合わせ作例です。",
  "",
  "新しい部品ではなく、既存のCard・Accordion・Button・Avatar・Badge・Iconを組み合わせています。必要なセクションだけを写して、作例の文言と数値を差し替えて使います。",
  "",
  "コンテンツの面は最大1200px、文章の面は最大720pxです。狭い幅では列が縦に積み重なり、ページ全体は横スクロールしません。",
].join("\n");

const meta = {
  title: "Patterns/LPセクション",
  tags: ["autodocs"],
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
          <Heading>CSS</Heading>
          <Source code={cssSource} language="css" />
        </>
      ),
    },
  },
};

export default meta;

const story = (render, description, code) => ({
  render,
  parameters: {
    docs: {
      description: { story: description },
      source: { code, language: "jsx" },
    },
  },
});

export const Hero = story(
  () => <HeroSection />,
  "ページの最初に置く訴求の面です。\n誰のどの手間がどう減るかを見出しで伝え、CTAは主と副の2つまで置きます。\n画像は16:9の面で、実物では画面イメージや写真へ差し替えます。",
  "<HeroSection />",
);

export const Features = story(
  () => <FeaturesSection />,
  "特徴をCardで並べる形です。\n3件前後に絞り、機能名ではなく得られる結果で書きます。\nアイコンはIconコンポーネントを使います。",
  "<FeaturesSection />",
);

export const Steps = story(
  () => <StepsSection />,
  "申込から利用開始までの流れです。\n手順は3つ前後にまとめ、各段で必要な手間を見せます。\n番号は順序そのものを表すため、装飾として増やしません。",
  "<StepsSection />",
);

export const Pricing = story(
  () => <PricingSection />,
  "料金プランをCardで比べる形です。\n推奨プランは1つだけ影とバッジで示します。\n価格は作例であり、税込・税抜の別と無料期間の条件を必ず添えます。",
  "<PricingSection />",
);

export const Testimonials = story(
  () => <TestimonialsSection />,
  "導入事例と利用者の声です。\n人名は山田・佐藤・鈴木の作例であり、実在の声ではありません。\n実物を載せるときは本人の許可と出典を確認します。",
  "<TestimonialsSection />",
);

export const Stats = story(
  () => <StatsSection />,
  "導入効果を数値で示す形です。\n数値はすべて作例であり、実績ではありません。\n実物を載せるときは集計期間と母数を添えます。",
  "<StatsSection />",
);

export const Faq = story(
  () => <FaqSection />,
  "よくある質問をAccordionで開閉する形です。\n申込前に多い疑問へ先に答えます。\n文章の面は最大720pxに収めます。",
  "<FaqSection />",
);

export const CtaBand = story(
  () => <CtaSection />,
  "ページの最後に置くCTAの帯です。\n次に押すボタンは1つに絞ります。\nヒーローの主CTAと同じ文言にそろえます。",
  "<CtaSection />",
);
