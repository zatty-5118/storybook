import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Breadcrumb } from "./Breadcrumb.jsx";
import cssSource from "./Breadcrumb.module.css?raw";

const componentDescription = [
  "今いる場所までの道筋を示す並びです。",
  "",
  "階層のあるページで、上の階層へ戻れるようにするときに使います。",
  "",
  "今いる場所はリンクにせず、太さで示します。長いときは横に流せるようにします。",
].join("\n");

const meta = {
  title: "Components/Breadcrumb",
  component: Breadcrumb,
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
      <Breadcrumb
        items={[
          { label: "ホーム" },
          { label: "記事" },
          { label: "フロントエンド" },
          { label: "Reactの基礎" },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ホームから今のページまでの基本形です。\n最後が今いる場所で、リンクにはしません。\n区切りは矢印で示します。",
      },
      source: {
        code: [
          "<Breadcrumb",
          "  items={[",
          '    { label: "ホーム" },',
          '    { label: "記事" },',
          '    { label: "フロントエンド" },',
          '    { label: "Reactの基礎" },',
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
      <Breadcrumb
        items={[
          { label: "ホーム", icon: "home" },
          { label: "記事" },
          { label: "Reactの基礎" },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "先頭にホームのアイコンを付けた形です。\n文字と一緒に置きます。\nアイコンだけにはしません。",
      },
      source: {
        code: [
          "<Breadcrumb",
          "  items={[",
          '    { label: "ホーム", icon: "home" },',
          '    { label: "記事" },',
          '    { label: "Reactの基礎" },',
          "  ]}",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Long = {
  render: () => (
    <div className="sb-demo-field">
      <Breadcrumb
        items={[
          { label: "ホーム" },
          { label: "記事" },
          { label: "フロントエンド" },
          { label: "React" },
          { label: "コンポーネント設計" },
          { label: "ボタンの作り方" },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "階層が深い形です。\nSPでは横に流して見られます。\n折り返して2段にはしません。",
      },
      source: {
        code: [
          "<Breadcrumb",
          "  items={[",
          '    { label: "ホーム" },',
          '    { label: "記事" },',
          '    { label: "フロントエンド" },',
          '    { label: "React" },',
          '    { label: "コンポーネント設計" },',
          '    { label: "ボタンの作り方" },',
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
      <Breadcrumb
        items={[
          { label: "通常" },
          { label: "ホバー", state: "hover" },
          { label: "フォーカス", state: "focus" },
          { label: "今いる場所" },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "通常、ホバー、フォーカス、今いる場所の見え方です。\n今いる場所は太くして示します。\nフォーカスの輪は消しません。",
      },
      source: {
        code: [
          "<Breadcrumb",
          "  items={[",
          '    { label: "通常" },',
          '    { label: "今いる場所" },',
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
        <Breadcrumb
          items={[
            { label: "ホーム", icon: "home" },
            { label: "記事" },
            { label: "Reactの基礎" },
          ]}
        />
        <h2>Reactの基礎</h2>
        <p>コンポーネントの考え方を、順番に紹介します。</p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "記事ページの上に置いた形です。\n見出しのすぐ上に置きます。\n今いる場所と見出しは同じ言葉にします。",
      },
      source: {
        code: [
          "<Breadcrumb",
          "  items={[",
          '    { label: "ホーム", icon: "home" },',
          '    { label: "記事" },',
          '    { label: "Reactの基礎" },',
          "  ]}",
          "/>",
          "<h2>Reactの基礎</h2>",
          "<p>コンポーネントの考え方を、順番に紹介します。</p>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
