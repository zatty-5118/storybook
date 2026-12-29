import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Button } from "../Button/Button.jsx";
import { Card } from "../Card/Card.jsx";
import { EmptyState } from "./EmptyState.jsx";
import cssSource from "./EmptyState.module.css?raw";

const componentDescription = [
  "まだ何もないことを示す表示です。",
  "",
  "一覧が空のときや、検索で見つからなかったときに使います。",
  "",
  "アイコンと見出しと説明を中央に置きます。次にできることがあれば、ボタンを添えます。",
].join("\n");

const meta = {
  title: "Components/Empty State",
  component: EmptyState,
  tags: ["autodocs"],
  parameters: {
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
    <div className="sb-demo-section">
      <EmptyState
        icon="bell"
        title="お知らせはまだありません"
        description="新しいお知らせが届くと、ここに表示されます。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "アイコンと見出しと説明の基本形です。\n中央に置きます。\n空である理由を短く伝えます。",
      },
      source: {
        code: [
          "<EmptyState",
          '  icon="bell"',
          '  title="お知らせはまだありません"',
          '  description="新しいお知らせが届くと、ここに表示されます。"',
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const WithAction = {
  render: () => (
    <div className="sb-demo-section">
      <EmptyState
        icon="edit"
        title="記事はまだありません"
        description="最初の記事を書いてみましょう。"
        action={<Button icon="plus">記事を書く</Button>}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "下にボタンを置く形です。\n次にできることを示します。\nボタンは1つに絞ります。",
      },
      source: {
        code: [
          "<EmptyState",
          '  icon="edit"',
          '  title="記事はまだありません"',
          '  description="最初の記事を書いてみましょう。"',
          '  action={<Button icon="plus">記事を書く</Button>}',
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Search = {
  render: () => (
    <div className="sb-demo-section">
      <EmptyState
        icon="search"
        title="見つかりませんでした"
        description="言葉を変えて、もう一度検索してみてください。"
        action={<Button variant="outline">条件をリセット</Button>}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "検索結果がない形です。\n見つからなかったことを伝えます。\n条件の戻し方も示します。",
      },
      source: {
        code: [
          "<EmptyState",
          '  icon="search"',
          '  title="見つかりませんでした"',
          '  description="言葉を変えて、もう一度検索してみてください。"',
          '  action={<Button variant="outline">条件をリセット</Button>}',
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-section">
      <Card title="保存した記事">
        <EmptyState
          icon="bookmark"
          title="保存した記事はありません"
          description="気になった記事を保存すると、ここに並びます。"
        />
      </Card>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "カードの中に置いた形です。\nその場所が空だと伝えます。\n内容が入ったら一覧に替えます。",
      },
      source: {
        code: [
          '<Card title="保存した記事">',
          "  <EmptyState",
          '    icon="bookmark"',
          '    title="保存した記事はありません"',
          '    description="気になった記事を保存すると、ここに並びます。"',
          "  />",
          "</Card>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
