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
  "新しい部品ではなく、既存のAccordion・Button・Avatar・Badge・Iconを組み合わせています。編集誌風に、見出しは左寄せで小さな英字ラベルと細い罫線を添え、項目はカードの枠ではなく番号と罫線で区切ります。余白を大きく取り、文字そのものが絵になる構成です。必要なセクションだけを写して、作例の文言と数値を差し替えて使います。",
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
  "ページの最初に置く訴求の面です。\n英字ラベルと罫線の下に大きな見出しを左寄せで置き、誰のどの手間がどう減るかを伝えます。CTAは主と副の2つまで置きます。\n画像は角丸のない16:9の面に図版キャプションを添える形で、実物では画面イメージや写真へ差し替えます。",
  "<HeroSection />",
);

export const Features = story(
  () => <FeaturesSection />,
  "特徴を番号付きの索引として並べる形です。\nカードの枠は使わず、01・02・03の番号と罫線だけで区切ります。3件前後に絞り、機能名ではなく得られる結果で書きます。\nアイコンはIconコンポーネントを使います。",
  "<FeaturesSection />",
);

export const Steps = story(
  () => <StepsSection />,
  "申込から利用開始までの流れです。\n罫線で区切った横一列の行に、大きな番号を添えて並べます。手順は3つ前後にまとめ、各段で必要な手間を見せます。\n番号は順序そのものを表すため、装飾として増やしません。",
  "<StepsSection />",
);

export const Pricing = story(
  () => <PricingSection />,
  "料金プランを罫線の列で比べる形です。\nカードの枠は使わず、推奨プランは1つだけ太い罫線とバッジと価格の色で示します。\n価格は作例であり、税込・税抜の別と無料期間の条件を必ず添えます。",
  "<PricingSection />",
);

export const Testimonials = story(
  () => <TestimonialsSection />,
  "導入事例と利用者の声です。\n声は明朝体の引用として大きく置き、話者はキャプションのように下へ添えます。人名は山田・佐藤・鈴木の作例であり、実在の声ではありません。\n実物を載せるときは本人の許可と出典を確認します。",
  "<TestimonialsSection />",
);

export const Stats = story(
  () => <StatsSection />,
  "導入効果を数値で示す形です。\n数字は大きく左寄せで置き、罫線と小さなラベルで区切ります。数値はすべて作例であり、実績ではありません。\n実物を載せるときは集計期間と母数を添えます。",
  "<StatsSection />",
);

export const Faq = story(
  () => <FaqSection />,
  "よくある質問をAccordionで開閉する形です。\n申込前に多い疑問へ先に答えます。\n文章の面は最大720pxに収めます。",
  "<FaqSection />",
);

export const CtaBand = story(
  () => <CtaSection />,
  "ページの最後に置くCTAの帯です。\n中央寄せにせず、英字ラベルと罫線と大きな見出しを左寄せで置きます。次に押すボタンは1つに絞ります。\nヒーローの主CTAと同じ文言にそろえます。",
  "<CtaSection />",
);
