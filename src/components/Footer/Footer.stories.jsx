import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Footer } from "./Footer.jsx";
import cssSource from "./Footer.module.css?raw";

const componentDescription = [
  "ページの下部に置く帯です。",
  "",
  "サイト名とリンクを、ページの終わりにまとめて示すときに使います。",
  "",
  "左にサイト名と説明とSNS、右にリンク列を置きます。スマホではリンク列がアコーディオンになります。",
].join("\n");

const meta = {
  title: "Components/Footer",
  component: Footer,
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

const columns = [
  {
    title: "サービス",
    links: [
      { label: "機能紹介", href: "#" },
      { label: "料金", href: "#" },
      { label: "事例", href: "#" },
    ],
  },
  {
    title: "サポート",
    links: [
      { label: "よくある質問", href: "#" },
      { label: "お問い合わせ", href: "#" },
      { label: "使い方", href: "#" },
    ],
  },
  {
    title: "会社情報",
    links: [
      { label: "私たちについて", href: "#" },
      { label: "ニュース", href: "#" },
      { label: "採用情報", href: "#" },
    ],
  },
];

const sns = [
  { label: "X", mark: "X", href: "#" },
  { label: "Instagram", mark: "IG", href: "#" },
  { label: "YouTube", mark: "YT", href: "#" },
];

const legal = [
  { label: "プライバシーポリシー", href: "#" },
  { label: "利用規約", href: "#" },
];

const dataSource = [
  "const columns = [",
  '  { title: "サービス", links: [{ label: "機能紹介", href: "#" }, { label: "料金", href: "#" }, { label: "事例", href: "#" }] },',
  '  { title: "サポート", links: [{ label: "よくある質問", href: "#" }, { label: "お問い合わせ", href: "#" }, { label: "使い方", href: "#" }] },',
  '  { title: "会社情報", links: [{ label: "私たちについて", href: "#" }, { label: "ニュース", href: "#" }, { label: "採用情報", href: "#" }] },',
  "];",
  "const sns = [",
  '  { label: "X", mark: "X", href: "#" },',
  '  { label: "Instagram", mark: "IG", href: "#" },',
  '  { label: "YouTube", mark: "YT", href: "#" },',
  "];",
  "const legal = [",
  '  { label: "プライバシーポリシー", href: "#" },',
  '  { label: "利用規約", href: "#" },',
  "];",
];

const footerSource = (extra = []) =>
  [
    ...dataSource,
    "",
    "<Footer",
    '  logo="サイト名"',
    '  description="毎日の仕事を、少しだけ楽にする道具を作っています。"',
    "  columns={columns}",
    "  sns={sns}",
    '  copyright="© 2026 サイト名"',
    "  legal={legal}",
    ...extra,
    "/>",
  ].join("\n");

const renderFooter = (variant) => (
  <Footer
    logo="サイト名"
    description="毎日の仕事を、少しだけ楽にする道具を作っています。"
    columns={columns}
    sns={sns}
    copyright="© 2026 サイト名"
    legal={legal}
    variant={variant}
  />
);

export const Default = {
  render: () => renderFooter("dark"),
  parameters: {
    docs: {
      description: {
        story:
          "暗い背景の基本形です。\n左にサイト名と説明とSNS、右にリンク3列です。\n下にコピーライトと規約リンクを置きます。",
      },
      source: { code: footerSource(), language: "jsx" },
    },
  },
};

export const Light = {
  render: () => renderFooter("light"),
  parameters: {
    docs: {
      description: {
        story:
          "白地に上線の形です。\nHeaderと色を揃えたいときに使います。\n並びは暗い形と同じです。",
      },
      source: {
        code: footerSource(['  variant="light"']),
        language: "jsx",
      },
    },
  },
};

export const Mobile = {
  render: () => renderFooter("dark"),
  parameters: {
    docs: {
      description: {
        story:
          "スマホの形です。ツールバーをSPにして確かめられます。\nリンク列はアコーディオンになります。\n見出しを押すとリンクが開きます。",
      },
      source: { code: footerSource(), language: "jsx" },
    },
  },
};

export const Usage = {
  render: () => (
    <div>
      <div className="sb-demo-section">
        <p>ページの本文です。</p>
      </div>
      {renderFooter("dark")}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ページの下部に置いた形です。\n本文の後に続けます。\nページの締めとして区切ります。",
      },
      source: {
        code: ["<main>ページの本文です。</main>", footerSource()].join("\n"),
        language: "jsx",
      },
    },
  },
};
