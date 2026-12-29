import { useState } from "react";
import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Button } from "../Button/Button.jsx";
import { Navigation } from "../Navigation/Navigation.jsx";
import { HamburgerMenu } from "./HamburgerMenu.jsx";
import cssSource from "./HamburgerMenu.module.css?raw";

const componentDescription = [
  "横から開くメニューです。",
  "",
  "画面の移動先や設定を、必要なときだけ出すときに使います。",
  "",
  "背景を押す、閉じるボタン、Escで閉じられます。PCとSPで幅が変わります。",
].join("\n");

const meta = {
  title: "Components/Hamburger Menu",
  component: HamburgerMenu,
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
          <Stories />
          <Heading>CSS</Heading>
          <Source code={cssSource} language="css" />
        </>
      ),
    },
  },
};

export default meta;

const navItems = [
  { value: "home", label: "ホーム", href: "#", icon: "home" },
  { value: "search", label: "検索", href: "#", icon: "search" },
  { value: "settings", label: "設定", href: "#", icon: "settings" },
  { value: "user", label: "アカウント", href: "#", icon: "user" },
];

const Demo = ({ side = "right", withNavigation = false }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="sb-demo-section">
      <Button icon="menu" onClick={() => setOpen(true)}>
        メニューを開く
      </Button>
      <HamburgerMenu
        open={open}
        onClose={() => setOpen(false)}
        side={side}
      >
        {withNavigation ? (
          <Navigation items={navItems} current="home" direction="vertical" />
        ) : (
          <p>メニューの中身です。</p>
        )}
      </HamburgerMenu>
    </div>
  );
};

export const Default = {
  render: () => <Demo />,
  parameters: {
    docs: {
      description: {
        story:
          "右から開く基本形です。実際に開いて確かめられます。\n中身はchildrenで受けます。\nPCは400px、SPは最大320pxです。",
      },
      source: {
        code: [
          '<Button icon="menu" onClick={() => setOpen(true)}>',
          "  メニューを開く",
          "</Button>",
          "<HamburgerMenu open={open} onClose={() => setOpen(false)}>",
          "  <p>メニューの中身です。</p>",
          "</HamburgerMenu>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Left = {
  render: () => <Demo side="left" />,
  parameters: {
    docs: {
      description: {
        story:
          "左から開く形です。\n開くボタンの位置に合わせます。\n閉じるときも左へ戻ります。",
      },
      source: {
        code: [
          '<HamburgerMenu open={open} onClose={() => setOpen(false)} side="left">',
          "  <p>メニューの中身です。</p>",
          "</HamburgerMenu>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const WithNavigation = {
  render: () => <Demo withNavigation />,
  parameters: {
    docs: {
      description: {
        story:
          "Navigationを入れた形です。\n移動先を縦に並べます。\n現在地も示します。",
      },
      source: {
        code: [
          "<HamburgerMenu open={open} onClose={() => setOpen(false)}>",
          "  <Navigation items={navItems} current=\"home\" direction=\"vertical\" />",
          "</HamburgerMenu>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => <Demo />,
  parameters: {
    docs: {
      description: {
        story:
          "開いている、閉じているの見え方です。\n開くときも閉じるときも横へ動きます。\n背景を押しても閉じます。",
      },
      source: {
        code: [
          "<HamburgerMenu open={open} onClose={() => setOpen(false)}>",
          "  <p>メニューの中身です。</p>",
          "</HamburgerMenu>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

const UsageDemo = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="sb-demo-section">
      <div className="sb-demo-row">
        <strong>サイト名</strong>
        <Button
          variant="ghost"
          icon="menu"
          iconOnly
          ariaLabel="メニューを開く"
          onClick={() => setOpen(true)}
        />
      </div>
      <HamburgerMenu open={open} onClose={() => setOpen(false)}>
        <Navigation items={navItems} current="home" direction="vertical" />
      </HamburgerMenu>
    </div>
  );
};

export const Usage = {
  render: () => <UsageDemo />,
  parameters: {
    docs: {
      description: {
        story:
          "HeaderのSPメニューとして使う形です。\n開くボタンは右上に置きます。\n中身は移動先の一覧です。",
      },
      source: {
        code: [
          "<strong>サイト名</strong>",
          '<Button variant="ghost" icon="menu" iconOnly ariaLabel="メニューを開く" onClick={() => setOpen(true)} />',
          "<HamburgerMenu open={open} onClose={() => setOpen(false)}>",
          "  <Navigation items={navItems} current=\"home\" direction=\"vertical\" />",
          "</HamburgerMenu>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
