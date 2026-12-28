import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Tab, Tabs } from "./Tabs.jsx";
import cssSource from "./Tabs.module.css?raw";

const componentDescription = [
  "同じ場所で中身を切り替える並びです。",
  "",
  "分類や表示の切り替えなど、ページを移らずに見比べるときに使います。",
  "",
  "選択中は下線で示し、下線が滑って追従する形も選べます。矢印キーでも移動できます。",
].join("\n");

const meta = {
  title: "Components/Tabs",
  component: Tabs,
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
      <Tabs>
        <Tab value="all" label="すべて">すべての記事を表示しています。</Tab>
        <Tab value="articles" label="記事">記事だけを表示しています。</Tab>
        <Tab value="photos" label="写真">写真だけを表示しています。</Tab>
      </Tabs>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "タブと中身の基本形です。実際に押すと切り替わります。\n選択中は下線で示します。\n矢印キーでも移動できます。",
      },
      source: {
        code: [
          "<Tabs>",
          '    <Tab value="all" label="すべて">すべての記事を表示しています。</Tab>',
          '    <Tab value="articles" label="記事">記事だけを表示しています。</Tab>',
          '    <Tab value="photos" label="写真">写真だけを表示しています。</Tab>',
          "</Tabs>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Sliding = {
  render: () => (
    <div className="sb-demo-form">
      <Tabs variant="sliding">
        <Tab value="all" label="すべて">すべての記事を表示しています。</Tab>
        <Tab value="articles" label="記事">記事だけを表示しています。</Tab>
        <Tab value="photos" label="写真">写真だけを表示しています。</Tab>
      </Tabs>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "下線が滑って追従する形です。\nタブは同じ幅に揃えます。\n切り替えの動きで場所が分かります。",
      },
      source: {
        code: [
          '<Tabs variant="sliding">',
          '    <Tab value="all" label="すべて">すべての記事を表示しています。</Tab>',
          '    <Tab value="articles" label="記事">記事だけを表示しています。</Tab>',
          '    <Tab value="photos" label="写真">写真だけを表示しています。</Tab>',
          "</Tabs>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Pill = {
  render: () => (
    <div className="sb-demo-form">
      <Tabs variant="pill">
        <Tab value="works" label="Works">制作物を表示しています。</Tab>
        <Tab value="profile" label="Profile">自己紹介を表示しています。</Tab>
        <Tab value="skills" label="Skills">スキルを表示しています。</Tab>
        <Tab value="news" label="News">お知らせを表示しています。</Tab>
      </Tabs>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ピル型の入れ物の中で、黒い背景が追従する形です。\nポートフォリオの下部ナビゲーションと同じタイプです。\n選択中は白文字になります。",
      },
      source: {
        code: [
          '<Tabs variant="pill">',
          '    <Tab value="works" label="Works">制作物を表示しています。</Tab>',
          '    <Tab value="profile" label="Profile">自己紹介を表示しています。</Tab>',
          '    <Tab value="skills" label="Skills">スキルを表示しています。</Tab>',
          '    <Tab value="news" label="News">お知らせを表示しています。</Tab>',
          "</Tabs>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const WithBadge = {
  render: () => (
    <div className="sb-demo-form">
      <Tabs>
        <Tab value="all" label="すべて">すべての通知を表示しています。</Tab>
        <Tab value="unread" label="未読" badge={12}>未読の通知を表示しています。</Tab>
        <Tab value="read" label="既読">既読の通知を表示しています。</Tab>
      </Tabs>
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
          "<Tabs>",
          '    <Tab value="all" label="すべて">すべての通知を表示しています。</Tab>',
          '    <Tab value="unread" label="未読" badge={12}>未読の通知を表示しています。</Tab>',
          '    <Tab value="read" label="既読">既読の通知を表示しています。</Tab>',
          "</Tabs>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const WithIcon = {
  render: () => (
    <div className="sb-demo-form">
      <Tabs>
        <Tab value="home" label="ホーム" icon="home">ホームの内容です。</Tab>
        <Tab value="search" label="検索" icon="search">検索の内容です。</Tab>
        <Tab value="user" label="アカウント" icon="user">アカウントの内容です。</Tab>
      </Tabs>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "アイコン付きの形です。\n文字と一緒に置きます。\nアイコンだけにはしません。",
      },
      source: {
        code: [
          "<Tabs>",
          '    <Tab value="home" label="ホーム" icon="home">ホームの内容です。</Tab>',
          '    <Tab value="search" label="検索" icon="search">検索の内容です。</Tab>',
          '    <Tab value="user" label="アカウント" icon="user">アカウントの内容です。</Tab>',
          "</Tabs>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-form">
      <Tabs defaultValue="selected">
        <Tab value="normal" label="通常">通常の内容です。</Tab>
        <Tab value="hover" label="ホバー" state="hover">ホバーの内容です。</Tab>
        <Tab value="focus" label="フォーカス" state="focus">フォーカスの内容です。</Tab>
        <Tab value="selected" label="選択済み">選択済みの内容です。</Tab>
        <Tab value="disabled" label="無効" disabled>無効の内容です。</Tab>
      </Tabs>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "通常、ホバー、フォーカス、選択済み、無効の見え方です。\n無効は薄くして押せなくします。\nフォーカスの輪は消しません。",
      },
      source: {
        code: [
          '<Tabs defaultValue="selected">',
          '    <Tab value="normal" label="通常">通常の内容です。</Tab>',
          '    <Tab value="selected" label="選択済み">選択済みの内容です。</Tab>',
          '    <Tab value="disabled" label="無効" disabled>無効の内容です。</Tab>',
          "</Tabs>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const ManyTabs = {
  render: () => (
    <div className="sb-demo-field">
      <Tabs>
        <Tab value="all" label="すべて">すべての内容です。</Tab>
        <Tab value="frontend" label="フロントエンド">フロントエンドの内容です。</Tab>
        <Tab value="design" label="デザイン">デザインの内容です。</Tab>
        <Tab value="accessibility" label="アクセシビリティ">アクセシビリティの内容です。</Tab>
        <Tab value="performance" label="パフォーマンス">パフォーマンスの内容です。</Tab>
        <Tab value="other" label="その他">その他の内容です。</Tab>
      </Tabs>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "タブが多い形です。\nSPでは横に流して見られます。\n折り返して2段にはしません。",
      },
      source: {
        code: [
          "<Tabs>",
          '    <Tab value="all" label="すべて">すべての内容です。</Tab>',
          '    <Tab value="frontend" label="フロントエンド">フロントエンドの内容です。</Tab>',
          '    <Tab value="design" label="デザイン">デザインの内容です。</Tab>',
          '    <Tab value="accessibility" label="アクセシビリティ">アクセシビリティの内容です。</Tab>',
          '    <Tab value="performance" label="パフォーマンス">パフォーマンスの内容です。</Tab>',
          '    <Tab value="other" label="その他">その他の内容です。</Tab>',
          "</Tabs>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-form">
      <Tabs variant="sliding">
        <Tab value="new" label="新着">新しい記事から順に表示しています。</Tab>
        <Tab value="popular" label="人気">読まれている記事から順に表示しています。</Tab>
        <Tab value="old" label="古い順">古い記事から順に表示しています。</Tab>
      </Tabs>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "記事の並びを切り替える形です。\n下線が追従する形を使っています。\n中身の見出しはタブの言葉と揃えます。",
      },
      source: {
        code: [
          '<Tabs variant="sliding">',
          '    <Tab value="new" label="新着">新しい記事から順に表示しています。</Tab>',
          '    <Tab value="popular" label="人気">読まれている記事から順に表示しています。</Tab>',
          '    <Tab value="old" label="古い順">古い記事から順に表示しています。</Tab>',
          "</Tabs>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
