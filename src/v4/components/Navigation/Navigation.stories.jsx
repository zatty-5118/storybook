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
import { Navigation } from "./Navigation.jsx";
import cssText from "./Navigation.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "主要な移動先を並べ、現在地を示すための部品です。",
  "ヘッダーやサイドバー、画面下部に置く移動先に使います。",
  "",
  "現在地は色だけでなく、太さと線でも示します。",
  "現在地にはaria-currentを付けます。",
  "押せる範囲は44px以上にします。",
  "",
  "移動先が多い場合は、横並びに詰め込まず縦並びにします。",
  "狭い画面では、画面下部に置く形も選べます。",
  "アイコンは文字の補助として使い、文字を省きません。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const currentOptions = ["ホーム", "記事", "私たちについて", "お問い合わせ", "設定"];

const navigationCode = ({
  variant = "horizontal",
  ariaLabel = "主要な移動先",
  current = "ホーム",
  showIcons = false,
} = {}) =>
  [
    "<Navigation",
    `  variant=${JSON.stringify(variant)}`,
    `  ariaLabel=${JSON.stringify(ariaLabel)}`,
    `  current=${JSON.stringify(current)}`,
    `  showIcons={${showIcons}}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
  justifyItems: "start",
};

const meta = {
  title: "Components/Navigation",
  component: Navigation,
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
      control: "radio",
      options: ["horizontal", "vertical", "bottom"],
      description: "横並び、縦並び、画面下部のどれかです。",
    },
    ariaLabel: {
      control: "text",
      description: "移動先のまとまりの名前です。",
    },
    current: {
      control: "select",
      options: currentOptions,
      description: "現在地として示す移動先です。",
    },
    showIcons: {
      control: "boolean",
      description: "文字の横にアイコンを表示します。",
    },
  },
  args: {
    variant: "horizontal",
    ariaLabel: "主要な移動先",
    current: "ホーム",
    showIcons: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで並び方と現在地とアイコンを切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => navigationCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Navigation />
      <Navigation variant="vertical" current="記事" />
      <Navigation variant="bottom" current="お問い合わせ" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "横並びはヘッダーに置く基本の形です。\n縦並びはサイドバーや、移動先が多い画面に使います。\n画面下部は狭い画面で、親指で押しやすい位置に置きます。",
      },
      source: {
        code: [
          navigationCode(),
          navigationCode({ variant: "vertical", current: "記事" }),
          navigationCode({ variant: "bottom", current: "お問い合わせ" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <Navigation current="記事" />
      <Navigation variant="vertical" current="設定" showIcons />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "現在地は太さと線で示し、色だけに頼りません。\n現在地にはaria-currentを付けます。\n触れたときは面の色を変え、押せる場所であることを示します。\nキーボードで移動したときは、輪郭で位置を示します。",
      },
      source: {
        code: [
          navigationCode({ current: "記事" }),
          navigationCode({
            variant: "vertical",
            current: "設定",
            showIcons: true,
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div style={sectionStyle}>
      <Navigation showIcons current="私たちについて" />
      <Navigation
        ariaLabel="補助的な移動先"
        current="お問い合わせ"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "アイコンは文字の補助として使い、文字を省きません。\n同じ画面に複数のまとまりがある場合は、名前で区別します。\n移動先の文言は、行き先が分かる短い言葉にします。",
      },
      source: {
        code: [
          navigationCode({ showIcons: true, current: "私たちについて" }),
          navigationCode({
            ariaLabel: "補助的な移動先",
            current: "お問い合わせ",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
