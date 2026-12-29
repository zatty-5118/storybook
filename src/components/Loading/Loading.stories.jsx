import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Card } from "../Card/Card.jsx";
import { Loading } from "./Loading.jsx";
import cssSource from "./Loading.module.css?raw";

const componentDescription = [
  "読み込みを待つ間の表示です。",
  "",
  "内容を用意している間、待っていることを伝えるときに使います。",
  "",
  "回る丸と文字で示します。形が決まっている場所では、灰色の骨組みで示します。",
].join("\n");

const meta = {
  title: "Components/Loading",
  component: Loading,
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
      <Loading />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "丸いスピナーと文字の基本形です。\n待っていることを伝えます。\n場所の真ん中に置きます。",
      },
      source: { code: "<Loading />", language: "jsx" },
    },
  },
};

export const Sizes = {
  render: () => (
    <div className="sb-demo-section">
      <div className="sb-demo-row">
        <Loading size="sm" />
        <Loading size="md" />
        <Loading size="lg" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "小、中、大の大きさです。\n置く場所の広さに合わせます。\n文字は同じ大きさです。",
      },
      source: {
        code: [
          '<Loading size="sm" />',
          '<Loading size="md" />',
          '<Loading size="lg" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Skeleton = {
  render: () => (
    <div className="sb-demo-section">
      <Loading variant="skeleton" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "灰色の骨組みで示す形です。\n出てくる内容の形が決まっているときに使います。\n読み込み後とのずれを減らします。",
      },
      source: {
        code: '<Loading variant="skeleton" />',
        language: "jsx",
      },
    },
  },
};

export const FullScreen = {
  render: () => (
    <div className="sb-demo-section">
      <p>画面全体を覆う形は、Show codeの書き方で使います。</p>
      <Loading size="lg" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "画面全体を覆う形です。\nページ全体の読み込みに使います。\nここでは覆わずに中身だけ示します。",
      },
      source: {
        code: '<Loading size="lg" fullScreen />',
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-section">
      <Card title="お知らせ">
        <Loading size="sm" />
      </Card>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "カードの中に置いた形です。\nその場所だけ読み込み中だと伝えます。\n終わったら内容に替えます。",
      },
      source: {
        code: [
          '<Card title="お知らせ">',
          '  <Loading size="sm" />',
          "</Card>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
