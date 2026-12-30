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
} from "./LpBento.jsx";
import cssSource from "./LpBento.module.css?raw";

const patternDescription = [
  "商品・サービスのLPで使うセクションの組み合わせ作例、Bentoグリッド候補です。",
  "",
  "新しい部品ではなく、既存のAccordion・Button・Avatar・Badge・Iconを組み合わせています。均等な列にせず、大小混在のタイルに組む形です。大きなタイルに画面イメージや実績の数字を置き、小さなタイルに機能を1つずつ置くことで、最初に目が行く場所を1つに絞ります。文言と数値は編集誌風のLPセクションと揃えてあるため、見た目だけを見比べられます。必要なセクションだけを写して、作例の文言と数値を差し替えて使います。",
  "",
  "コンテンツの面は最大1200px、文章の面は最大720pxです。狭い幅ではタイルが縦に積み重なり、ページ全体は横スクロールしません。",
].join("\n");

const meta = {
  title: "Patterns/LPセクション Bento",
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
  "ページの最初に置く訴求の面です。\n見出しとCTAを中央に置き、その下に画面イメージの大タイルと実績・機能の小タイルをモザイク状に並べます。ヒーローと実績が1つの面として読める形です。\n数値は作例であり、実績ではありません。",
  "<HeroSection />",
);

export const Features = story(
  () => <FeaturesSection />,
  "特徴を大小混在のタイルで並べる形です。\nいちばん伝えたい1件を大きなタイルにして画面イメージを添え、残りは小タイルに置きます。余った面には実績の数字を入れて、タイルの大きさの差そのもので優先順位を示します。\nアイコンはIconコンポーネントを使います。",
  "<FeaturesSection />",
);

export const Steps = story(
  () => <StepsSection />,
  "申込から利用開始までの流れです。\n淡いタイルに大きな番号を置いて3つ並べます。手順は3つ前後にまとめ、各段で必要な手間を見せます。\n番号は順序そのものを表すため、装飾として増やしません。",
  "<StepsSection />",
);

export const Pricing = story(
  () => <PricingSection />,
  "料金プランをタイルで比べる形です。\n推奨プランは色を塗ったタイルにして、広い幅では上下に少し大きく見せます。\n価格は作例であり、税込・税抜の別と無料期間の条件を必ず添えます。",
  "<PricingSection />",
);

export const Testimonials = story(
  () => <TestimonialsSection />,
  "導入事例と利用者の声です。\n1件目を大きな淡色タイルにして引用を大きく置き、残りは小タイルに置きます。人名は山田・佐藤・鈴木の作例であり、実在の声ではありません。\n実物を載せるときは本人の許可と出典を確認します。",
  "<TestimonialsSection />",
);

export const Stats = story(
  () => <StatsSection />,
  "導入効果を数値で示す形です。\n代表の数字を色付きの大タイルに置き、残りを小タイルに分けます。数値はすべて作例であり、実績ではありません。\n実物を載せるときは集計期間と母数を添えます。",
  "<StatsSection />",
);

export const Faq = story(
  () => <FaqSection />,
  "よくある質問をAccordionで開閉する形です。\n淡い角丸のパネルの中に入れて、タイルの世界観に合わせます。申込前に多い疑問へ先に答えます。\n文章の面は最大720pxに収めます。",
  "<FaqSection />",
);

export const CtaBand = story(
  () => <CtaSection />,
  "ページの最後に置くCTAの帯です。\n画面いっぱいの帯ではなく、余白の中に角丸のパネルとして置きます。次に押すボタンは1つに絞ります。\nヒーローの主CTAと同じ文言にそろえます。",
  "<CtaSection />",
);
