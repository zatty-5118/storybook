import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Navigation } from "./Navigation.jsx";
import cssSource from "./Navigation.module.css?raw";

const componentDescription = [
  "ページの間を移動する項目の並びです。",
  "",
  "ページ上部やサイドなど、主な移動先をまとめて見せるときに使います。",
  "",
  "今いる場所は面の色で示し、項目が多いときは横に流せるようにします。",
].join("\n");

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
  render: () => (
    <div className="sb-demo-form">
      <Navigation
        current="home"
        items={[
          { value: "home", label: "ホーム" },
          { value: "articles", label: "記事" },
          { value: "works", label: "作品" },
          { value: "about", label: "プロフィール" },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "横並びの基本形です。\n今いる場所は面の色で示します。\n項目の名前は短くします。",
      },
      source: {
        code: [
          "<Navigation",
          '  current="home"',
          "  items={[",
          '    { value: "home", label: "ホーム" },',
          '    { value: "articles", label: "記事" },',
          '    { value: "works", label: "作品" },',
          '    { value: "about", label: "プロフィール" },',
          "  ]}",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Vertical = {
  render: () => (
    <div className="sb-demo-field">
      <Navigation
        direction="vertical"
        current="articles"
        items={[
          { value: "home", label: "ホーム" },
          { value: "articles", label: "記事" },
          { value: "works", label: "作品" },
          { value: "about", label: "プロフィール" },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "縦並びの形です。\nサイドに置くときに使います。\n項目は横いっぱいに広がります。",
      },
      source: {
        code: [
          "<Navigation",
          '  direction="vertical"',
          '  current="articles"',
          "  items={[",
          '    { value: "home", label: "ホーム" },',
          '    { value: "articles", label: "記事" },',
          '    { value: "works", label: "作品" },',
          '    { value: "about", label: "プロフィール" },',
          "  ]}",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const WithIcon = {
  render: () => (
    <div className="sb-demo-form">
      <Navigation
        current="home"
        items={[
          { value: "home", label: "ホーム", icon: "home" },
          { value: "search", label: "検索", icon: "search" },
          { value: "bell", label: "通知", icon: "bell" },
          { value: "user", label: "アカウント", icon: "user" },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "アイコン付きの形です。\n文字と一緒に置くと探しやすくなります。\nアイコンだけにはしません。",
      },
      source: {
        code: [
          "<Navigation",
          '  current="home"',
          "  items={[",
          '    { value: "home", label: "ホーム", icon: "home" },',
          '    { value: "search", label: "検索", icon: "search" },',
          '    { value: "bell", label: "通知", icon: "bell" },',
          '    { value: "user", label: "アカウント", icon: "user" },',
          "  ]}",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const WithBadge = {
  render: () => (
    <div className="sb-demo-form">
      <Navigation
        current="home"
        items={[
          { value: "home", label: "ホーム" },
          { value: "messages", label: "メッセージ", badge: 12 },
          { value: "bell", label: "通知", badge: 3 },
          { value: "settings", label: "設定" },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "件数のバッジ付きの形です。\nBadgeコンポーネントを使っています。\n数が無いときは出しません。",
      },
      source: {
        code: [
          "<Navigation",
          '  current="home"',
          "  items={[",
          '    { value: "home", label: "ホーム" },',
          '    { value: "messages", label: "メッセージ", badge: 12 },',
          '    { value: "bell", label: "通知", badge: 3 },',
          '    { value: "settings", label: "設定" },',
          "  ]}",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-form">
      <Navigation
        current="current"
        items={[
          { value: "normal", label: "通常" },
          { value: "hover", label: "ホバー", state: "hover" },
          { value: "focus", label: "フォーカス", state: "focus" },
          { value: "current", label: "今いる場所" },
          { value: "disabled", label: "無効", disabled: true },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "通常、ホバー、フォーカス、今いる場所、無効の見え方です。\n今いる場所は読み上げでも伝えます。\nフォーカスの輪は消しません。",
      },
      source: {
        code: [
          "<Navigation",
          '  current="current"',
          "  items={[",
          '    { value: "normal", label: "通常" },',
          '    { value: "current", label: "今いる場所" },',
          '    { value: "disabled", label: "無効", disabled: true },',
          "  ]}",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Mobile = {
  render: () => (
    <div className="sb-demo-field">
      <Navigation
        current="home"
        items={[
          { value: "home", label: "ホーム" },
          { value: "articles", label: "記事" },
          { value: "works", label: "作品" },
          { value: "photos", label: "写真" },
          { value: "videos", label: "動画" },
          { value: "about", label: "プロフィール" },
          { value: "contact", label: "お問い合わせ" },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "項目が多いときの形です。\nSPでは横に流して見られます。\n折り返して2段にはしません。",
      },
      source: {
        code: [
          "<Navigation",
          '  current="home"',
          "  items={[",
          '    { value: "home", label: "ホーム" },',
          '    { value: "articles", label: "記事" },',
          '    { value: "works", label: "作品" },',
          '    { value: "photos", label: "写真" },',
          '    { value: "videos", label: "動画" },',
          '    { value: "about", label: "プロフィール" },',
          '    { value: "contact", label: "お問い合わせ" },',
          "  ]}",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-form">
      <div className="sb-demo-section">
        <Navigation
          current="articles"
          items={[
            { value: "home", label: "ホーム", icon: "home" },
            { value: "articles", label: "記事", icon: "edit" },
            { value: "bell", label: "通知", icon: "bell", badge: 3 },
            { value: "user", label: "アカウント", icon: "user" },
          ]}
        />
        <Navigation
          direction="vertical"
          current="works"
          items={[
            { value: "home", label: "ホーム" },
            { value: "works", label: "作品" },
            { value: "about", label: "プロフィール" },
          ]}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ページ上部に置いた形と、サイドに置いた形です。\n上部は横並び、サイドは縦並びにします。\n同じ項目でも置き場所で形を変えます。",
      },
      source: {
        code: [
          "<Navigation",
          '  current="articles"',
          "  items={[",
          '    { value: "home", label: "ホーム", icon: "home" },',
          '    { value: "articles", label: "記事", icon: "edit" },',
          '    { value: "bell", label: "通知", icon: "bell", badge: 3 },',
          '    { value: "user", label: "アカウント", icon: "user" },',
          "  ]}",
          "/>",
          "<Navigation",
          '  direction="vertical"',
          '  current="works"',
          "  items={[",
          '    { value: "home", label: "ホーム" },',
          '    { value: "works", label: "作品" },',
          '    { value: "about", label: "プロフィール" },',
          "  ]}",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
