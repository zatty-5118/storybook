import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Button } from "../Button/Button.jsx";
import { Link } from "../Link/Link.jsx";
import { Alert } from "./Alert.jsx";
import cssSource from "./Alert.module.css?raw";

const componentDescription = [
  "ページの中に残してお知らせする帯です。",
  "",
  "結果や注意を、その場に残して伝えるときに使います。",
  "",
  "アイコンと色で種類を示し、タイトルと本文で内容を伝えます。",
].join("\n");

const meta = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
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
      <Alert title="お知らせ">
        12月30日から1月3日まで、サポートをお休みします。
      </Alert>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "アイコン、タイトル、本文の基本形です。\n本文はchildrenで受けます。\nページの中に残ります。",
      },
      source: {
        code: [
          '<Alert title="お知らせ">',
          "  12月30日から1月3日まで、サポートをお休みします。",
          "</Alert>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div className="sb-demo-section">
      <Alert title="お知らせ">通常のお知らせです。</Alert>
      <Alert title="保存しました" variant="success">
        変更が保存されました。
      </Alert>
      <Alert title="確認してください" variant="warning">
        入力内容に不足があります。
      </Alert>
      <Alert title="送信できませんでした" variant="error">
        時間をおいて、もう一度お試しください。
      </Alert>
      <Alert title="新しい機能" variant="info">
        検索の絞り込みが使えるようになりました。
      </Alert>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "通常、成功、警告、エラー、情報の5種類です。\nアイコンと色で種類を示します。\n文言でも内容を伝えます。",
      },
      source: {
        code: [
          '<Alert title="お知らせ">通常のお知らせです。</Alert>',
          '<Alert title="保存しました" variant="success">',
          "  変更が保存されました。",
          "</Alert>",
          '<Alert title="確認してください" variant="warning">',
          "  入力内容に不足があります。",
          "</Alert>",
          '<Alert title="送信できませんでした" variant="error">',
          "  時間をおいて、もう一度お試しください。",
          "</Alert>",
          '<Alert title="新しい機能" variant="info">',
          "  検索の絞り込みが使えるようになりました。",
          "</Alert>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const WithAction = {
  render: () => (
    <div className="sb-demo-section">
      <Alert
        title="メールアドレスの確認が済んでいません"
        variant="warning"
        action={
          <>
            <Button size="sm">確認メールを送る</Button>
            <Link href="#">詳しく見る</Link>
          </>
        }
      >
        確認が済むまで、一部の機能が使えません。
      </Alert>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "リンクやボタンを付けた形です。\n次の行動をその場で示します。\n行動は1つか2つに絞ります。",
      },
      source: {
        code: [
          "<Alert",
          '  title="メールアドレスの確認が済んでいません"',
          '  variant="warning"',
          "  action={",
          "    <>",
          '      <Button size="sm">確認メールを送る</Button>',
          '      <Link href="#">詳しく見る</Link>',
          "    </>",
          "  }",
          ">",
          "  確認が済むまで、一部の機能が使えません。",
          "</Alert>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Dismissible = {
  render: () => (
    <div className="sb-demo-section">
      <Alert title="新しい機能" variant="info" dismissible>
        検索の絞り込みが使えるようになりました。
      </Alert>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "閉じるボタンで消せる形です。\n実際に閉じて確かめられます。\n大事なお知らせには付けません。",
      },
      source: {
        code: [
          '<Alert title="新しい機能" variant="info" dismissible>',
          "  検索の絞り込みが使えるようになりました。",
          "</Alert>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-section">
      <Alert title="保存しました" variant="success" />
      <Alert variant="error">
        入力内容を確認して、もう一度送信してください。
      </Alert>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "タイトルだけ、本文だけの見え方です。\n短い知らせはタイトルだけでも伝わります。\n理由が要るときは本文を付けます。",
      },
      source: {
        code: [
          '<Alert title="保存しました" variant="success" />',
          '<Alert variant="error">',
          "  入力内容を確認して、もう一度送信してください。",
          "</Alert>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-section">
      <Alert title="送信できませんでした" variant="error">
        名前とメールアドレスを確認してください。
      </Alert>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォームの上に出す形です。\n送信の結果を最初に伝えます。\n直す場所は項目ごとにも示します。",
      },
      source: {
        code: [
          '<Alert title="送信できませんでした" variant="error">',
          "  名前とメールアドレスを確認してください。",
          "</Alert>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
