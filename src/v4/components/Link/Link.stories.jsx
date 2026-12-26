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
import { Link } from "./Link.jsx";
import cssText from "./Link.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "別の場所へ移動するための部品です。",
  "操作を実行する場合は、ボタンを使います。",
  "",
  "種類と状態の表し方は共通で固定します。",
  "色だけに頼らず、下線でもリンクだと分かるようにします。",
  "文言は「料金プランを見る」のように、移動先が分かる形にします。",
  "",
  "外部リンクを新しいタブで開く場合は、そのことを読み上げでも伝えます。",
  "アイコンは文字の補助として添え、意味は文言で伝えます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const escapeChildren = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const linkCode = ({
  variant = "default",
  href = "/pricing",
  label = "料金プランを見る",
  external = false,
  showIcon = false,
} = {}) =>
  [
    "<Link",
    `  variant=${JSON.stringify(variant)}`,
    `  href=${JSON.stringify(href)}`,
    `  external={${external}}`,
    `  showIcon={${showIcon}}`,
    ">",
    `  ${escapeChildren(label)}`,
    "</Link>",
  ].join("\n");

const rowStyle = {
  alignItems: "center",
  display: "flex",
  flexWrap: "wrap",
  fontFamily: sansFamily,
  gap: "24px",
};

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
};

const captionStyle = {
  color: "#666666",
  fontSize: "14px",
  lineHeight: 1.7,
  margin: 0,
};

const textStyle = {
  color: "#333333",
  fontFamily: sansFamily,
  fontSize: "16px",
  lineHeight: 1.7,
  margin: 0,
};

const darkPanelStyle = {
  background: "#333333",
  borderRadius: "12px",
  padding: "24px",
};

const meta = {
  title: "Components/Link",
  component: Link,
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
      options: ["default", "subtle", "inverse"],
      description: "リンクの種類です。標準はdefaultです。",
    },
    href: {
      control: "text",
      description: "移動先のURLです。",
    },
    label: {
      control: "text",
      description: "移動先が分かる文言です。",
    },
    external: {
      control: "boolean",
      description: "外部リンクとして新しいタブで開きます。",
    },
    showIcon: {
      control: "boolean",
      description: "文言の後に装飾アイコンを添えます。",
    },
    state: {
      control: false,
      table: { disable: true },
    },
    onClick: {
      control: false,
      table: { disable: true },
    },
    ariaLabel: {
      control: false,
      table: { disable: true },
    },
    ariaCurrent: {
      control: false,
      table: { disable: true },
    },
    className: {
      control: false,
      table: { disable: true },
    },
  },
  args: {
    variant: "default",
    href: "/pricing",
    label: "料金プランを見る",
    external: false,
    showIcon: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで種類と外部リンクとアイコンを切り替えて確認します。\n文言と移動先もその場で変えられます。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => linkCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <div>
        <p style={captionStyle}>本文の中ではDefaultを使います。</p>
        <p style={{ ...textStyle, marginTop: "8px" }}>
          詳しくは
          <Link href="/pricing" label="料金プラン" />
          をご覧ください。
        </p>
      </div>
      <div>
        <p style={captionStyle}>
          ナビゲーションなど、置き場所でリンクだと分かる場合はSubtleを使います。
        </p>
        <div style={{ ...rowStyle, marginTop: "8px" }}>
          <Link variant="subtle" href="/guide" label="ガイド" />
          <Link variant="subtle" href="/support" label="サポート" />
          <Link variant="subtle" href="/company" label="会社概要" />
        </div>
      </div>
      <div>
        <p style={captionStyle}>暗い面の上ではInverseを使います。</p>
        <div style={{ ...darkPanelStyle, marginTop: "8px" }}>
          <Link variant="inverse" href="/guide" label="ガイドを見る" />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "本文の中ではDefaultを使います。\nSubtleは置き場所でリンクだと分かる場合だけに使います。\nInverseは暗い面の上だけで使います。",
      },
      source: {
        code: [
          linkCode({ href: "/pricing", label: "料金プラン" }),
          linkCode({ variant: "subtle", href: "/guide", label: "ガイド" }),
          linkCode({ variant: "inverse", href: "/guide", label: "ガイドを見る" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={rowStyle}>
      <Link href="/states/default" label="通常" />
      <Link href="/states/hover" label="ホバー" state="hover" />
      <Link href="/states/active" label="押下" state="active" />
      <Link href="/states/focus" label="フォーカス" state="focus" />
      <Link href="/states/visited" label="訪問済み" state="visited" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "状態は色だけでなく、下線の太さや輪郭でも分かるようにします。\nフォーカスの輪郭は消しません。\n訪問済みはDefaultだけに色の変化を付けます。",
      },
      source: {
        code: [
          linkCode({ href: "/guide", label: "ガイドを見る" }),
          "",
          "// ホバー、押下、フォーカス、訪問済みはCSSの疑似クラスで表します。",
          "// 詳細はDocs末尾のCSSを参照してください。",
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const External = {
  render: () => (
    <div style={sectionStyle}>
      <div>
        <p style={captionStyle}>同じサイトの中への移動です。</p>
        <p style={{ ...textStyle, marginTop: "8px" }}>
          <Link href="/guide" label="ガイドを見る" />
        </p>
      </div>
      <div>
        <p style={captionStyle}>別のサイトへの移動です。</p>
        <p style={{ ...textStyle, marginTop: "8px" }}>
          <Link href="https://example.com" label="公式サイトを見る" external />
        </p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "外部リンクには外部アイコンを添えます。\n新しいタブで開く場合は、そのことを読み上げでも伝えます。\nrelにはnoopenerとnoreferrerを付けます。",
      },
      source: {
        code: [
          linkCode({ href: "/guide", label: "ガイドを見る" }),
          linkCode({
            href: "https://example.com",
            label: "公式サイトを見る",
            external: true,
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Icon = {
  render: () => (
    <div style={sectionStyle}>
      <div>
        <p style={captionStyle}>進む方向を示す場合は矢印を添えます。</p>
        <p style={{ ...textStyle, marginTop: "8px" }}>
          <Link href="/guide" label="ガイドを見る" showIcon />
        </p>
      </div>
      <div>
        <p style={captionStyle}>外部リンクでは外部アイコンを添えます。</p>
        <p style={{ ...textStyle, marginTop: "8px" }}>
          <Link href="https://example.com" label="公式サイトを見る" external />
        </p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "アイコンだけでは意味を伝えず、移動先の文言を必ず添えます。\n装飾のアイコンは読み上げの対象から外します。\nアイコンの大きさは文字の大きさに合わせます。",
      },
      source: {
        code: [
          linkCode({ href: "/guide", label: "ガイドを見る", showIcon: true }),
          linkCode({
            href: "https://example.com",
            label: "公式サイトを見る",
            external: true,
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
