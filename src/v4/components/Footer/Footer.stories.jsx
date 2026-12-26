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
import { Footer } from "./Footer.jsx";
import cssText from "./Footer.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "サイト名と補助的な移動先を、画面の下部に示すための部品です。",
  "本文を読み終えた後に、次の移動先や連絡先へ進める形にします。",
  "",
  "サイト名と説明は左に置き、移動先はまとまりごとに並べます。",
  "規約や著作権表示は、最下部に分けて置きます。",
  "押せる範囲は44px以上にします。",
  "",
  "狭い画面では、説明と移動先を縦に並べます。",
  "外部へのリンクは、行き先が分かる名前を付けます。",
  "本文の主役を邪魔しないよう、色と余白は抑えます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白は、Foundationsのトークンを参照します。",
].join("\n");

const footerCode = ({
  variant = "light",
  siteName = "zatty",
  description = "デザインと実装の基準をまとめた、zatty Design Systemです。",
  copyright = "© 2026 zatty",
  showNav = true,
  showSocial = true,
  showLegal = true,
  mobile = false,
} = {}) =>
  [
    "<Footer",
    `  variant=${JSON.stringify(variant)}`,
    `  siteName=${JSON.stringify(siteName)}`,
    `  description=${JSON.stringify(description)}`,
    `  copyright=${JSON.stringify(copyright)}`,
    `  showNav={${showNav}}`,
    `  showSocial={${showSocial}}`,
    `  showLegal={${showLegal}}`,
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
  title: "Components/Footer",
  component: Footer,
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
    description: {
      control: "text",
      description: "サイト名の下に置く短い説明です。",
    },
    copyright: {
      control: "text",
      description: "最下部に置く著作権表示です。",
    },
    showNav: {
      control: "boolean",
      description: "補助的な移動先を表示します。",
    },
    showSocial: {
      control: "boolean",
      description: "外部リンクを表示します。",
    },
    showLegal: {
      control: "boolean",
      description: "規約へのリンクを表示します。",
    },
    mobile: {
      control: "boolean",
      description: "狭い画面の形で表示します。",
    },
  },
  args: {
    variant: "light",
    siteName: "zatty",
    description: "デザインと実装の基準をまとめた、zatty Design Systemです。",
    copyright: "© 2026 zatty",
    showNav: true,
    showSocial: true,
    showLegal: true,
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
        transform: (_code, storyContext) => footerCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Footer />
      <Footer variant="dark" />
      <Footer showNav={false} showSocial={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "基本は明るい面に置きます。\n暗い面では文字と境界線を明るくします。\n移動先が少ない画面では、サイト名と規約だけでも使えます。",
      },
      source: {
        code: [
          footerCode(),
          footerCode({ variant: "dark" }),
          footerCode({ showNav: false, showSocial: false }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Mobile = {
  render: () => (
    <div style={sectionStyle}>
      <Footer mobile />
      <Footer mobile variant="dark" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "狭い画面では、説明と移動先を縦に並べます。\n移動先のまとまりは2列にし、文字が窮屈にならない幅を保ちます。\n規約は著作権表示の下に置きます。",
      },
      source: {
        code: [footerCode({ mobile: true }), footerCode({ mobile: true, variant: "dark" })].join(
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
      <Footer
        siteName="デザイン室"
        description="小さなチームのための、デザインと実装の記録です。"
        copyright="© 2026 デザイン室"
        showSocial={false}
      />
      <Footer description="" showNav={false} showLegal={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "外部リンクが不要なサイトでは、アイコンを置きません。\n短いページでは、説明や移動先を省いて小さくできます。\n著作権表示は、サイト名と年を分かる形にします。",
      },
      source: {
        code: [
          footerCode({
            siteName: "デザイン室",
            description: "小さなチームのための、デザインと実装の記録です。",
            copyright: "© 2026 デザイン室",
            showSocial: false,
          }),
          footerCode({ description: "", showNav: false, showLegal: false }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
