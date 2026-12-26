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
import { Header } from "./Header.jsx";
import cssText from "./Header.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "サイト名と主要な移動先を、画面の上部に示すための部品です。",
  "どのページでも同じ位置に置き、現在地が分かる形にします。",
  "",
  "サイト名は左に置き、移動先と操作は右にまとめます。",
  "現在地は色だけでなく、太さと下線でも示します。",
  "押せる範囲は44px以上にします。",
  "",
  "狭い画面では移動先をメニューボタンの下にまとめます。",
  "開閉の状態はaria-expandedで示します。",
  "追従させる場合は、本文を隠さない高さにします。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白は、Foundationsのトークンを参照します。",
].join("\n");

const headerCode = ({
  variant = "light",
  siteName = "zatty",
  showNav = true,
  showSearch = true,
  showAction = true,
  sticky = false,
  mobile = false,
} = {}) =>
  [
    "<Header",
    `  variant=${JSON.stringify(variant)}`,
    `  siteName=${JSON.stringify(siteName)}`,
    `  showNav={${showNav}}`,
    `  showSearch={${showSearch}}`,
    `  showAction={${showAction}}`,
    `  sticky={${sticky}}`,
    `  mobile={${mobile}}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
  justifyItems: "start",
};

const meta = {
  title: "Components/Header",
  component: Header,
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
      options: ["light", "dark"],
      description: "明るい面か暗い面かです。",
    },
    siteName: {
      control: "text",
      description: "左に置くサイト名です。",
    },
    showNav: {
      control: "boolean",
      description: "主要な移動先を表示します。",
    },
    showSearch: {
      control: "boolean",
      description: "検索ボタンを表示します。",
    },
    showAction: {
      control: "boolean",
      description: "右端の主要な操作を表示します。",
    },
    sticky: {
      control: "boolean",
      description: "スクロールしても上部に残します。",
    },
    mobile: {
      control: "boolean",
      description: "狭い画面の形で表示します。",
    },
  },
  args: {
    variant: "light",
    siteName: "zatty",
    showNav: true,
    showSearch: true,
    showAction: true,
    sticky: false,
    mobile: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで色とサイト名と表示する要素を切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => headerCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Header />
      <Header variant="dark" />
      <Header showNav={false} showSearch={false} showAction={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "基本は明るい面に置きます。\n暗い面では文字と境界線を明るくします。\n移動先が少ない画面では、サイト名だけでも使えます。",
      },
      source: {
        code: [
          headerCode(),
          headerCode({ variant: "dark" }),
          headerCode({ showNav: false, showSearch: false, showAction: false }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Mobile = {
  render: () => (
    <div style={sectionStyle}>
      <Header mobile />
      <Header mobile variant="dark" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "狭い画面では移動先をメニューボタンの下にまとめます。\nボタンを押すと移動先が開きます。\n開閉の状態はaria-expandedで示します。",
      },
      source: {
        code: [headerCode({ mobile: true }), headerCode({ mobile: true, variant: "dark" })].join(
          "\n\n",
        ),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div style={sectionStyle}>
      <Header sticky />
      <Header siteName="デザイン室" showSearch={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "長いページでは上部に追従させると、移動先へ戻りやすくなります。\n追従させる場合は、本文の見出しを隠さない高さにします。\n検索が不要なサイトでは、検索ボタンを置きません。",
      },
      source: {
        code: [
          headerCode({ sticky: true }),
          headerCode({ siteName: "デザイン室", showSearch: false }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
