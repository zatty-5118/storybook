import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Card, CardGrid } from "./Card.jsx";
import { Button } from "../Button/Button.jsx";
import cssSource from "./Card.module.css?raw";

const componentDescription = [
  "見出しと本文、操作をまとめる枠です。",
  "",
  "記事や商品、設定のまとまりなど、一つの単位として見せるときに使います。",
  "",
  "枠線や影で周りと分け、全体を押せる形にもできます。並べるときは、広い画面で横に、狭い画面で縦に積みます。",
].join("\n");

const meta = {
  title: "Components/Card",
  component: Card,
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
    <div className="sb-demo-field">
      <Card
        title="お知らせ"
        description="新しい機能を追加しました。詳しくは記事で紹介しています。"
      >
        <Button label="詳しく見る" />
      </Card>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "見出し、本文、操作のボタンを入れた基本形です。\n操作はButtonコンポーネントで直接書きます。\n本文は短くまとめます。",
      },
      source: {
        code: [
          "<Card",
          '  title="お知らせ"',
          '  description="新しい機能を追加しました。詳しくは記事で紹介しています。"',
          ">",
          '  <Button label="詳しく見る" />',
          "</Card>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div className="sb-demo-field">
      <div className="sb-demo-section">
        <Card
          title="枠線"
          description="周りと静かに分けるときに使います。"
          variant="outline"
        />
        <Card
          title="影付き"
          description="少し浮かせて目立たせるときに使います。"
          variant="shadow"
        />
        <Card
          title="塗り"
          description="色の面でまとめるときに使います。"
          variant="filled"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "枠線だけ、影付き、塗りの3形です。\n同じ画面では形を揃えます。\n目立たせたいものだけ影や塗りにします。",
      },
      source: {
        code: [
          '<Card title="枠線" description="周りと静かに分けるときに使います。" variant="outline" />',
          '<Card title="影付き" description="少し浮かせて目立たせるときに使います。" variant="shadow" />',
          '<Card title="塗り" description="色の面でまとめるときに使います。" variant="filled" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const WithImage = {
  render: () => (
    <div className="sb-demo-field">
      <Card
        title="旅の記録"
        description="写真と一緒に記事を紹介します。"
        imageLabel="画像"
        variant="shadow"
      >
        <Button label="記事を読む" />
      </Card>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "上に画像、下に見出しと本文を置く形です。\n画像は色の面で代用しています。\n実際の写真を入れるときも、比率は揃えます。",
      },
      source: {
        code: [
          "<Card",
          '  title="旅の記録"',
          '  description="写真と一緒に記事を紹介します。"',
          '  imageLabel="画像"',
          '  variant="shadow"',
          ">",
          '  <Button label="記事を読む" />',
          "</Card>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Clickable = {
  render: () => (
    <div className="sb-demo-field">
      <Card
        title="記事のタイトル"
        description="カード全体を押すと記事へ移ります。"
        imageLabel="画像"
        variant="shadow"
        href="#"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "全体を押せる形です。\nホバーで少し浮き上がり、フォーカスでは輪が出ます。\n中には別のボタンを置きません。",
      },
      source: {
        code: [
          "<Card",
          '  title="記事のタイトル"',
          '  description="カード全体を押すと記事へ移ります。"',
          '  imageLabel="画像"',
          '  variant="shadow"',
          '  href="#"',
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-field">
      <div className="sb-demo-section">
        <Card title="通常" description="押せるカードです。" href="#" />
        <Card title="ホバー" description="浮き上がって見えます。" href="#" state="hover" />
        <Card title="フォーカス" description="輪で位置を示します。" href="#" state="focus" />
        <Card title="無効" description="今は選べません。" disabled />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "通常、ホバー、フォーカス、無効の見え方です。\n無効は薄くして、押せないことを示します。\nフォーカスの輪は消しません。",
      },
      source: {
        code: [
          '<Card title="通常" description="押せるカードです。" href="#" />',
          '<Card title="無効" description="今は選べません。" disabled />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Layout = {
  render: () => (
    <div className="sb-demo-wide">
      <CardGrid>
        <Card title="1枚目" description="広い画面では横に並びます。" variant="shadow" href="#" />
        <Card title="2枚目" description="間隔は16pxです。" variant="shadow" href="#" />
        <Card title="3枚目" description="狭い画面では縦に積みます。" variant="shadow" href="#" />
      </CardGrid>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "PCでは2〜3枚横並び、SPでは縦一列になります。\nツールバーでPCとSPを切り替えて確かめられます。\nカード同士の間隔は16pxです。",
      },
      source: {
        code: [
          "<CardGrid>",
          '  <Card title="1枚目" description="広い画面では横に並びます。" variant="shadow" href="#" />',
          '  <Card title="2枚目" description="間隔は16pxです。" variant="shadow" href="#" />',
          '  <Card title="3枚目" description="狭い画面では縦に積みます。" variant="shadow" href="#" />',
          "</CardGrid>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-wide">
      <CardGrid>
        <Card
          title="旅の記録"
          description="写真と一緒に記事を紹介します。"
          imageLabel="画像"
          variant="shadow"
          href="#"
        />
        <Card
          title="仕事の記録"
          description="制作の過程をまとめています。"
          imageLabel="画像"
          variant="shadow"
          href="#"
        />
        <Card
          title="風の記録"
          description="季節の移り変わりを書いています。"
          imageLabel="画像"
          variant="shadow"
          href="#"
        />
      </CardGrid>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "記事の一覧のように、画像付きのカードを並べた形です。\nPCでは横並び、SPでは縦一列になります。\n見出しと本文の長さは揃えます。",
      },
      source: {
        code: [
          "<CardGrid>",
          "  <Card",
          '    title="旅の記録"',
          '    description="写真と一緒に記事を紹介します。"',
          '    imageLabel="画像"',
          '    variant="shadow"',
          '    href="#"',
          "  />",
          "  <Card",
          '    title="仕事の記録"',
          '    description="制作の過程をまとめています。"',
          '    imageLabel="画像"',
          '    variant="shadow"',
          '    href="#"',
          "  />",
          "  <Card",
          '    title="風の記録"',
          '    description="季節の移り変わりを書いています。"',
          '    imageLabel="画像"',
          '    variant="shadow"',
          '    href="#"',
          "  />",
          "</CardGrid>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
