import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Button } from "../Button/Button.jsx";
import { Header } from "./Header.jsx";
import cssSource from "./Header.module.css?raw";

const componentDescription = [
  "ページの上部に置く帯です。",
  "",
  "サイト名と移動先を、どのページでも同じ場所に示すときに使います。",
  "",
  "ロゴは左、ナビは右に置きます。スマホでは3本線からメニューを開きます。",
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
          <Stories />
          <Heading>CSS</Heading>
          <Source code={cssSource} language="css" />
        </>
      ),
    },
  },
};

export default meta;

const items = [
  { value: "about", label: "私たちについて", href: "#" },
  { value: "works", label: "事例", href: "#" },
  { value: "news", label: "ニュース", href: "#" },
  { value: "contact", label: "お問い合わせ", href: "#" },
];

const itemsSource = [
  "const items = [",
  '  { value: "about", label: "私たちについて", href: "#" },',
  '  { value: "works", label: "事例", href: "#" },',
  '  { value: "news", label: "ニュース", href: "#" },',
  '  { value: "contact", label: "お問い合わせ", href: "#" },',
  "];",
];

export const Default = {
  render: () => <Header logo="サイト名" items={items} current="about" />,
  parameters: {
    docs: {
      description: {
        story:
          "白地に下線の基本形です。\n親は幅100%、インナーは最大1120px、高さは60pxです。\nロゴは左、ナビは右です。",
      },
      source: {
        code: [
          ...itemsSource,
          "",
          '<Header logo="サイト名" items={items} current="about" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Glass = {
  render: () => (
    <div className="sb-demo-section">
      <Header logo="サイト名" items={items} current="about" variant="glass" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "角丸で半透明のぼかしを入れた形です。\n画面幅まで広げずに浮かせます。\n背景の上に重ねて使います。",
      },
      source: {
        code: [
          ...itemsSource,
          "",
          '<Header logo="サイト名" items={items} current="about" variant="glass" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Mobile = {
  render: () => <Header logo="サイト名" items={items} current="about" />,
  parameters: {
    docs: {
      description: {
        story:
          "スマホの形です。ツールバーをSPにして確かめられます。\nロゴは左、右に3本線を置きます。\n押すとHamburger Menuが開きます。",
      },
      source: {
        code: [
          ...itemsSource,
          "",
          '<Header logo="サイト名" items={items} current="about" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const WithAction = {
  render: () => (
    <Header
      logo="サイト名"
      items={items}
      current="about"
      action={<Button size="sm">ログイン</Button>}
    />
  ),
  parameters: {
    docs: {
      description: {
        story:
          "右にログインボタンを足した形です。\n大事な行動を右端に置きます。\nスマホではメニューの中に入れます。",
      },
      source: {
        code: [
          ...itemsSource,
          "",
          "<Header",
          '  logo="サイト名"',
          "  items={items}",
          '  current="about"',
          '  action={<Button size="sm">ログイン</Button>}',
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div>
      <Header logo="サイト名" items={items} current="about" />
      <div className="sb-demo-section">
        <p>ページの本文です。</p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ページの上部に置いた形です。\n本文はその下に続けます。\n現在地はナビで示します。",
      },
      source: {
        code: [
          ...itemsSource,
          "",
          '<Header logo="サイト名" items={items} current="about" />',
          "<main>ページの本文です。</main>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
