import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Link } from "./Link.jsx";
import cssSource from "./Link.module.css?raw";

const componentDescription = [
  "別のページや場所へ移動するための、文字のリンクです。",
  "",
  "文章の中や一覧の中で、移動先を示すときに使います。送信や保存のような操作には、ボタンを使います。",
  "",
  "青い文字に下線を付け、周りの文字サイズに追従します。外部リンクはアイコンでも示し、色だけに頼らずに区別できます。",
].join("\n");

const linkCode = ({
  href = "#",
  label = "リンク",
  variant,
  external = false,
  icon,
  iconPosition,
  iconOnly = false,
  disabled = false,
} = {}) =>
  [
    "<Link",
    `  href=${JSON.stringify(href)}`,
    `  label=${JSON.stringify(label)}`,
    variant ? `  variant=${JSON.stringify(variant)}` : null,
    external ? "  external" : null,
    icon ? `  icon=${JSON.stringify(icon)}` : null,
    iconPosition ? `  iconPosition=${JSON.stringify(iconPosition)}` : null,
    iconOnly ? "  iconOnly" : null,
    disabled ? "  disabled" : null,
    "/>",
  ]
    .filter(Boolean)
    .join("\n");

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
          <Stories />
          <Heading>CSS</Heading>
          <Source code={cssSource} language="css" />
        </>
      ),
    },
  },
};

export default meta;

export const Default = {
  render: () => <Link href="#" label="お知らせ一覧を見る" />,
  parameters: {
    docs: {
      description: {
        story:
          "標準のリンクです。\n青い文字と下線で、リンクであることを示します。\n移動先が分かる文言にします。",
      },
      source: {
        code: linkCode({ label: "お知らせ一覧を見る" }),
        language: "jsx",
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div className="sb-demo-section">
      <Link href="#" label="通常のリンク" />
      <Link href="#" label="控えめなリンク" variant="subtle" />
      <span className="sb-demo-dark">
        <Link href="#" label="暗い背景用のリンク" variant="inverse" />
      </span>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "通常は青いリンクを使います。\n控えめなものは、本文色に寄せたい一覧や注記で使います。\n反転は、暗い背景の上だけで使います。",
      },
      source: {
        code: [
          linkCode({ label: "通常のリンク" }),
          linkCode({ label: "控えめなリンク", variant: "subtle" }),
          linkCode({ label: "暗い背景用のリンク", variant: "inverse" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-section">
      <Link href="#" label="通常" />
      <Link href="#" label="ホバー" state="hover" />
      <Link href="#" label="アクティブ" state="active" />
      <Link href="#" label="フォーカス" state="focus" />
      <Link href="#" label="訪問済み" state="visited" />
      <Link href="#" label="無効" disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ホバーとアクティブでは色が濃くなり、下線が太くなります。\nフォーカスでは輪郭線で位置を示します。\n無効なリンクは押せず、フォーカスも受けません。",
      },
      source: {
        code: [
          linkCode({ label: "通常" }),
          linkCode({ label: "無効", disabled: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const External = {
  render: () => (
    <div className="sb-demo-section">
      <Link
        href="https://example.com/"
        label="外部サイトを見る"
        external
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "外部リンクは新しいタブで開きます。\n外部アイコンを付け、読み上げでも新しいタブで開くことを伝えます。\n同じサイト内の移動には付けません。",
      },
      source: {
        code: linkCode({
          href: "https://example.com/",
          label: "外部サイトを見る",
          external: true,
        }),
        language: "jsx",
      },
    },
  },
};

export const Icon = {
  render: () => (
    <div className="sb-demo-row">
      <Link href="#" label="次へ進む" icon="arrow-right" />
      <Link
        href="#"
        label="前に戻る"
        icon="arrow-left"
        iconPosition="start"
      />
      <Link href="#" label="共有する" icon="share" iconOnly />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "アイコンは文字の後ろにも前にも付けられます。\nアイコンのみの場合は、読み上げ用の名前を必ず付けます。\n意味が伝わるアイコンだけを使います。",
      },
      source: {
        code: [
          linkCode({ label: "次へ進む", icon: "arrow-right" }),
          linkCode({
            label: "前に戻る",
            icon: "arrow-left",
            iconPosition: "start",
          }),
          linkCode({ label: "共有する", icon: "share", iconOnly: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-section">
      <p className="sb-demo-caption">
        詳しい手順は<Link href="#" label="利用ガイド" />
        にまとめています。分からない点は
        <Link href="#" label="よくある質問" />
        もあわせて確認してください。
      </p>
      <div className="sb-demo-section">
        <Link href="#" label="お知らせ" variant="subtle" />
        <Link href="#" label="利用規約" variant="subtle" />
        <Link href="#" label="プライバシーポリシー" variant="subtle" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "文章の中では、移動先が分かる言葉をリンクにします。\n一覧では控えめなリンクで並べます。\n送信や保存のような操作には、リンクではなくボタンを使います。",
      },
      source: {
        code: [
          linkCode({ label: "利用ガイド" }),
          linkCode({ label: "お知らせ", variant: "subtle" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
