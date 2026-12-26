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
import { Tooltip } from "./Tooltip.jsx";
import cssText from "./Tooltip.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "操作や項目の近くに、短い補足を重ねて示す部品です。",
  "普段は隠しておき、必要なときだけ確認できる場合に使います。",
  "",
  "マウスを重ねたときと、フォーカスを受けたときに表示します。",
  "Escapeキーで閉じられます。",
  "押せる範囲は44px以上にします。",
  "表示する位置は、placementで上と下と左と右から選びます。",
  "",
  "操作に必要な情報は、ツールチップの中だけに置きません。",
  "長い説明やリンクや操作を含む場合は、ページの中に示します。",
  "タッチ操作だけでは開けない形にしません。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と影と速さは、Foundationsのトークンを参照します。",
].join("\n");

const tooltipCode = ({
  label = "補足を見る",
  content = "入力した内容は、送信するまで保存されません。",
  placement = "top",
  variant = "dark",
  defaultOpen = false,
  showArrow = true,
  showIcon = true,
} = {}) =>
  [
    "<Tooltip",
    `  label=${JSON.stringify(label)}`,
    `  content=${JSON.stringify(content)}`,
    `  placement=${JSON.stringify(placement)}`,
    `  variant=${JSON.stringify(variant)}`,
    `  defaultOpen={${defaultOpen}}`,
    `  showArrow={${showArrow}}`,
    `  showIcon={${showIcon}}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "flex",
  flexWrap: "wrap",
  fontFamily: sansFamily,
  gap: "64px 96px",
  justifyContent: "center",
  padding: "64px 96px",
};

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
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
    label: { control: "text", description: "開くボタンの文言です。" },
    content: { control: "text", description: "補足の文です。" },
    placement: {
      control: "select",
      options: ["top", "bottom", "left", "right"],
      description: "表示する位置です。",
    },
    variant: {
      control: "select",
      options: ["dark", "light"],
      description: "補足の見た目です。",
    },
    defaultOpen: {
      control: "boolean",
      description: "最初から表示している状態です。",
    },
    showArrow: {
      control: "boolean",
      description: "対象を指す小さな矢印を表示するかどうかです。",
    },
    showIcon: {
      control: "boolean",
      description: "ボタンのアイコンを表示するかどうかです。",
    },
  },
  args: {
    label: "補足を見る",
    content: "入力した内容は、送信するまで保存されません。",
    placement: "top",
    variant: "dark",
    defaultOpen: false,
    showArrow: true,
    showIcon: true,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで文言と表示する位置を切り替えて確認します。\nボタンにマウスを重ねるか、フォーカスを受けると表示します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => tooltipCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Tooltip label="上に表示" placement="top" />
      <Tooltip label="下に表示" placement="bottom" />
      <Tooltip label="左に表示" placement="left" />
      <Tooltip label="右に表示" placement="right" />
      <Tooltip label="明るい見た目" variant="light" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "基本の形は、対象の上に表示します。\n画面の端では、はみ出さない位置を選びます。\n明るい見た目は、暗い背景の上で使います。",
      },
      source: {
        code: [
          tooltipCode({ label: "上に表示", placement: "top" }),
          tooltipCode({ label: "下に表示", placement: "bottom" }),
          tooltipCode({ label: "左に表示", placement: "left" }),
          tooltipCode({ label: "右に表示", placement: "right" }),
          tooltipCode({ label: "明るい見た目", variant: "light" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <Tooltip label="最初から表示" defaultOpen />
      <Tooltip
        label="長い補足"
        content="補足は短くまとめます。説明が長くなる場合は、ツールチップに押し込まず、ページの中に示します。"
      />
      <Tooltip label="矢印なし" showArrow={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "マウスを重ねたときと、フォーカスを受けたときに表示します。\nEscapeキーで閉じられます。\n補足は短くまとめます。",
      },
      source: {
        code: [
          tooltipCode({ label: "最初から表示", defaultOpen: true }),
          tooltipCode({
            label: "長い補足",
            content:
              "補足は短くまとめます。説明が長くなる場合は、ツールチップに押し込まず、ページの中に示します。",
          }),
          tooltipCode({ label: "矢印なし", showArrow: false }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div style={sectionStyle}>
      <Tooltip
        label="保存について"
        content="下書きは、この端末の中だけに保存されます。"
        showIcon={false}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "普段は隠しておき、必要なときだけ確認できる補足に使います。\n操作に必要な情報は、ツールチップの中だけに置きません。\n長い説明は、ページの中に示します。",
      },
      source: {
        code: tooltipCode({
          label: "保存について",
          content: "下書きは、この端末の中だけに保存されます。",
          showIcon: false,
        }),
        language: "jsx",
      },
    },
  },
};
