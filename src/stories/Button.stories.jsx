import React from "react";
import { expect, fn, userEvent, within } from "storybook/test";
import { Button } from "../components/Button/Button.jsx";

const ArrowIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

const ExternalIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M14 4h6v6" />
    <path d="M20 4 11 13" />
    <path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5" />
  </svg>
);

const row = { display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" };

const meta = {
  title: "Components/Actions/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "詳しくはこちら",
    variant: "primary",
    size: "md",
    loading: false,
    disabled: false,
    fullWidth: false,
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: "radio",
      options: ["primary", "secondary", "outline", "ghost", "danger"],
      description: "強調の強さ。色そのものはテーマが決めます。",
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
      description: "sm 36px / md 44px / lg 52px。mdがタップ領域の基準です。",
    },
    leftIcon: { control: false, description: "左側のアイコン" },
    rightIcon: { control: false, description: "右側のアイコン" },
    loading: { control: "boolean", description: "スピナーを出して操作を止めます。幅は変わりません。" },
    disabled: { control: "boolean", description: "無効化します。" },
    fullWidth: { control: "boolean", description: "横いっぱいに広げます。" },
    href: { control: "text", description: "指定するとリンクとして描画します。" },
  },
  parameters: {
    docs: {
      description: {
        component: [
          "その場で最も重要な行動に `primary` を1つだけ使います。",
          "補助的な行動は `secondary` / `outline`、控えめな行動は `ghost`、取り消せない操作は `danger` です。",
          "色・角丸・影・フォントはテーマが決めるため、ツールバーのテーマ切替で見た目が変わります。",
          "Do: 動詞で書く（例: 保存する）。Don't: 同じ画面に primary を並べない、ラベルを長くしすぎない。",
        "[Figmaで見る](https://www.figma.com/design/RDrc5ZhgHVl8TnO6Q6fnXs/zatty-Design-System?node-id=2-165)",
        ].join("\n\n"),
      },
    },
  },
};

export default meta;

export const Primary = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "詳しくはこちら" }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Variants = {
  render: (args) => (
    <div style={row}>
      <Button {...args} variant="primary">primary</Button>
      <Button {...args} variant="secondary">secondary</Button>
      <Button {...args} variant="outline">outline</Button>
      <Button {...args} variant="ghost">ghost</Button>
      <Button {...args} variant="danger">danger</Button>
    </div>
  ),
};

export const Sizes = {
  render: (args) => (
    <div style={row}>
      <Button {...args} size="sm">small</Button>
      <Button {...args} size="md">medium</Button>
      <Button {...args} size="lg">large</Button>
    </div>
  ),
};

export const WithIcon = {
  render: (args) => (
    <div style={row}>
      <Button {...args} rightIcon={ArrowIcon}>次へ進む</Button>
      <Button {...args} variant="outline" leftIcon={ExternalIcon}>外部サイト</Button>
    </div>
  ),
};

export const Loading = {
  args: { loading: true, children: "送信中" },
};

export const Disabled = {
  render: (args) => (
    <div style={row}>
      <Button {...args} disabled>primary</Button>
      <Button {...args} variant="outline" disabled>outline</Button>
      <Button {...args} variant="ghost" disabled>ghost</Button>
    </div>
  ),
};

export const AsLink = {
  render: (args) => (
    <div style={row}>
      <Button {...args} href="https://zatty-5118.github.io/portfolio/" rightIcon={ExternalIcon}>
        ポートフォリオへ
      </Button>
      <Button {...args} variant="outline" href="https://zatty-5118.github.io/blog/">
        ブログへ
      </Button>
    </div>
  ),
};

export const LongLabel = {
  args: { children: "とても長いラベルが入った場合の表示確認用ボタンです" },
};

export const FullWidth = {
  args: { fullWidth: true },
  decorators: [
    (storyFn) => <div style={{ maxWidth: 420 }}>{storyFn()}</div>,
  ],
};
