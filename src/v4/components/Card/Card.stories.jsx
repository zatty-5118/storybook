import {
  Title,
  Subtitle,
  Description,
  Primary,
  Controls,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Card } from "./Card.jsx";
import cssText from "./Card.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "ひとまとまりの情報を、面として分けて示すための部品です。",
  "一覧で並べる時は、同じ役割のカードの見た目を揃えます。",
  "",
  "見出しを主役にし、補足と行動はその下に置きます。",
  "カード全体を押せる場合は、行き先が分かる見出しにします。",
  "押せる範囲の中に、別の押せる要素を入れ子にしません。",
  "",
  "種類は影、枠線、面の色で分けます。",
  "選択中の状態は、色だけでなく印の形でも示します。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と影と速さは、Foundationsのトークンを参照します。",
].join("\n");

const cardCode = ({
  variant = "elevated",
  layout = "vertical",
  title = "デザインの土台を整える",
  description = "色と余白と文字の決めを先に揃えると、画面ごとのばらつきが減ります。",
  meta = "ガイドライン",
  showImage = true,
  actionLabel = "詳しく見る",
  href = "",
  selected = false,
  disabled = false,
} = {}) =>
  [
    "<Card",
    `  variant=${JSON.stringify(variant)}`,
    `  layout=${JSON.stringify(layout)}`,
    `  title=${JSON.stringify(title)}`,
    `  description=${JSON.stringify(description)}`,
    `  meta=${JSON.stringify(meta)}`,
    `  showImage={${showImage}}`,
    `  actionLabel=${JSON.stringify(actionLabel)}`,
    `  href=${JSON.stringify(href)}`,
    `  selected={${selected}}`,
    `  disabled={${disabled}}`,
    "/>",
  ].join("\n");

const rowStyle = {
  alignItems: "start",
  display: "flex",
  flexWrap: "wrap",
  fontFamily: sansFamily,
  gap: "24px",
};

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
  justifyItems: "start",
  width: "100%",
};

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: componentDescription,
      },
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Description />
          <Primary />
          <Controls />
          <Stories />
          <Heading>CSS</Heading>
          <Source code={cssText} language="css" />
        </>
      ),
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["elevated", "outlined", "filled"],
      description: "カードの種類です。影、枠線、面の色で分けます。",
    },
    layout: {
      control: "radio",
      options: ["vertical", "horizontal"],
      description: "画像と本文の並びです。",
    },
    title: {
      control: "text",
      description: "カードの見出しです。",
    },
    description: {
      control: "text",
      description: "見出しの下に置く説明です。",
    },
    meta: {
      control: "text",
      description: "分類や日付など、見出しの上に置く補足です。",
    },
    showImage: {
      control: "boolean",
      description: "画像の面を表示します。",
    },
    actionLabel: {
      control: "text",
      description: "行き先や行動を示す文言です。",
    },
    href: {
      control: "text",
      description: "カード全体の行き先です。空の場合はリンクにしません。",
    },
    selected: {
      control: "boolean",
      description: "選択中の状態です。",
    },
    disabled: {
      control: "boolean",
      description: "選べない状態です。",
    },
    state: {
      control: false,
      table: { disable: true },
    },
  },
  args: {
    variant: "elevated",
    layout: "vertical",
    title: "デザインの土台を整える",
    description: "色と余白と文字の決めを先に揃えると、画面ごとのばらつきが減ります。",
    meta: "ガイドライン",
    showImage: true,
    actionLabel: "詳しく見る",
    href: "/guidelines",
    selected: false,
    disabled: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで種類と並びと文言を切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => cardCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={rowStyle}>
      <Card variant="elevated" title="影で分ける" href="/guidelines" />
      <Card variant="outlined" title="枠線で分ける" href="/guidelines" />
      <Card variant="filled" title="面の色で分ける" href="/guidelines" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "影は重なりを示す時に使います。\n枠線は面の色が近い時に使います。\n面の色は背景と分けたい時に使います。\n同じ一覧の中では種類を混ぜません。",
      },
      source: {
        code: [
          cardCode({ variant: "elevated", title: "影で分ける", href: "/guidelines" }),
          cardCode({ variant: "outlined", title: "枠線で分ける", href: "/guidelines" }),
          cardCode({ variant: "filled", title: "面の色で分ける", href: "/guidelines" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Layout = {
  render: () => (
    <div style={sectionStyle}>
      <Card layout="vertical" title="画像を上に置く" href="/guidelines" />
      <Card layout="horizontal" title="画像を左に置く" href="/guidelines" />
      <Card
        layout="vertical"
        title="画像なしで文字だけ"
        showImage={false}
        href="/guidelines"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "並べる一覧では画像を上に置く形を基本にします。\n横に長い一覧では画像を左に置きます。\n画像が無い場合は、無理に面を作らず文字だけにします。",
      },
      source: {
        code: [
          cardCode({ layout: "vertical", title: "画像を上に置く", href: "/guidelines" }),
          cardCode({ layout: "horizontal", title: "画像を左に置く", href: "/guidelines" }),
          cardCode({
            layout: "vertical",
            title: "画像なしで文字だけ",
            showImage: false,
            href: "/guidelines",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={rowStyle}>
      <Card title="通常" href="/guidelines" />
      <Card title="ホバー" href="/guidelines" state="hover" />
      <Card title="フォーカス" href="/guidelines" state="focus" />
      <Card title="選択中" href="/guidelines" selected />
      <Card title="無効" href="/guidelines" disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "押せるカードは、ホバーとフォーカスで分かるようにします。\nフォーカスの輪郭は消しません。\n選択中は色だけでなく印の形でも示します。\n無効は押せないことを色と薄さで示します。",
      },
      source: {
        code: [
          cardCode({ title: "通常", href: "/guidelines" }),
          cardCode({ title: "選択中", href: "/guidelines", selected: true }),
          cardCode({ title: "無効", href: "/guidelines", disabled: true }),
          "",
          "// ホバーとフォーカスはCSSの疑似クラスで表します。",
          "// 詳細はDocs末尾のCSSを参照してください。",
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
