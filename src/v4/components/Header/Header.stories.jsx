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
import styles from "./Header.module.css";
import cssSource from "./Header.module.css?raw";

const componentDescription = [
  "サイトのロゴと主要な移動先を、画面の上部に示す部品です。",
  "",
  "どのページでも同じ位置に置き、サイトの入口と現在地を示す場面に使います。",
  "",
  "白い面にロゴと切り替えピルを左へ置き、右は小さな案内リンクと太字のメニューを2段に並べ、右上には黄色い三角のアクセントを置きます。スマートフォンでは右端の濃い青い四角ボタンから、上から開くドロワーでメニューを示します。",
].join("\n");

const headerCode = ({
  variant = "light",
  siteName = "zatty",
  logoSrc = "https://zatty-5118.github.io/portfolio/images/footer/footer_sb_logo.svg",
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
    `  logoSrc=${JSON.stringify(logoSrc)}`,
    `  showNav={${showNav}}`,
    `  showSearch={${showSearch}}`,
    `  showAction={${showAction}}`,
    `  sticky={${sticky}}`,
    `  mobile={${mobile}}`,
    "/>",
  ].join("\n");


const meta = {
  title: "Components/Header",
  component: Header,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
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
          <Source code={cssSource} language="css" />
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
      description: "ロゴ画像の代替テキストです。",
    },
    logoSrc: {
      control: "text",
      description: "左に置くロゴ画像です。",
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
      description: "スマートフォンの形で表示します。",
    },
  },
  args: {
    variant: "light",
    siteName: "zatty",
    logoSrc:
      "https://zatty-5118.github.io/portfolio/images/footer/footer_sb_logo.svg",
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
    <div className={styles["c-header-demo__section"]}>
      <Header />
      <Header variant="dark" />
      <Header showNav={false} showSearch={false} showAction={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "基本は明るい面に置きます。\n暗い面では文字と境界線を明るくします。\n移動先が少ない画面では、ロゴだけでも使えます。",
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
    <div className={styles["c-header-demo__section"]}>
      <div className={styles["c-header-demo__mobile-frame"]}>
        <Header mobile />
      </div>
      <div className={styles["c-header-demo__mobile-frame"]}>
        <Header mobile variant="dark" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "スマートフォンでは右端の濃い青い四角ボタンからドロワーを開きます。\nドロワーは上から全幅で開き、移動先を縦に並べます。\n開閉の状態はaria-expandedで示します。",
      },
      source: {
        code: [
          headerCode({ mobile: true }),
          headerCode({ mobile: true, variant: "dark" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className={styles["c-header-demo__section"]}>
      <Header sticky />
      <Header showSearch={false} />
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
          headerCode({ showSearch: false }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
