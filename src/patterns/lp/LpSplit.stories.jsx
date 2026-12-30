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
} from "./LpSplit.jsx";
import cssSource from "./LpSplit.module.css?raw";

const patternDescription = [
  "商品・サービスのLPで使うセクションの組み合わせ作例、非対称スプリット候補です。",
  "",
  "新しい部品ではなく、既存のAccordion・Button・Avatar・Badge・Iconを組み合わせています。ヒーローの画像を枠から少しはみ出させて見出しと重ね、特徴は左右交互に置き、料金はおすすめプランだけ拡大して色を反転させる形です。文言と数値は編集誌風のLPセクションと揃えてあるため、見た目だけを見比べられます。必要なセクションだけを写して、作例の文言と数値を差し替えて使います。",
  "",
  "コンテンツの面は最大1200px、文章の面は最大720pxです。重なりやずらしは広い幅でのみ効き、狭い幅では縦に積み重なってページ全体は横スクロールしません。",
].join("\n");

const meta = {
  title: "Patterns/LPセクション 非対称",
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
  "ページの最初に置く訴求の面です。\n広い幅では画像が右端まではみ出し、大きな見出しがその上に重なります。誰のどの手間がどう減るかを伝え、CTAは主と副の2つまで置きます。\n狭い幅では重なりを解いて、文と画像を縦に積みます。",
  "<HeroSection />",
);

export const Features = story(
  () => <FeaturesSection />,
  "特徴を左右交互の行で並べる形です。\n文と画像の左右を1件ごとに入れ替え、画像のほうを広く取ります。3件前後に絞り、機能名ではなく得られる結果で書きます。\nアイコンはIconコンポーネントを使います。",
  "<FeaturesSection />",
);

export const Steps = story(
  () => <StepsSection />,
  "申込から利用開始までの流れです。\n広い幅では行が階段状に右へずれていき、進む向きそのものを見せます。手順は3つ前後にまとめ、各段で必要な手間を見せます。\n狭い幅ではずれを解いて左端に揃えます。",
  "<StepsSection />",
);

export const Pricing = story(
  () => <PricingSection />,
  "料金プランを比べる形です。\nおすすめプランだけ拡大して色を反転させ、両脇のプランより一段大きく見せます。\n価格は作例であり、税込・税抜の別と無料期間の条件を必ず添えます。",
  "<PricingSection />",
);

export const Testimonials = story(
  () => <TestimonialsSection />,
  "導入事例と利用者の声です。\n広い幅では真ん中のカードだけ一段下げて、均等な並びを崩します。人名は山田・佐藤・鈴木の作例であり、実在の声ではありません。\n実物を載せるときは本人の許可と出典を確認します。",
  "<TestimonialsSection />",
);

export const Stats = story(
  () => <StatsSection />,
  "導入効果を数値で示す形です。\n代表の数字だけを大きく置き、残りは小さく並べて大小の差で優先順位を示します。数値はすべて作例であり、実績ではありません。\n実物を載せるときは集計期間と母数を添えます。",
  "<StatsSection />",
);

export const Faq = story(
  () => <FaqSection />,
  "よくある質問をAccordionで開閉する形です。\n見出しを左、質問を右に分けて置きます。申込前に多い疑問へ先に答えます。\n狭い幅では見出しの下に質問が積み重なります。",
  "<FaqSection />",
);

export const CtaBand = story(
  () => <CtaSection />,
  "ページの最後に置くCTAの帯です。\n大きな見出しを左に置き、ボタンは右下へ落として非対称に締めます。次に押すボタンは1つに絞ります。\nヒーローの主CTAと同じ文言にそろえます。",
  "<CtaSection />",
);
