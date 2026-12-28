import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Pagination } from "./Pagination.jsx";
import cssSource from "./Pagination.module.css?raw";

const componentDescription = [
  "一覧をページごとに分けて見せるための送りです。",
  "",
  "記事や商品の一覧など、数が多くて一度に見せきれないときに使います。",
  "",
  "数字だけを角丸の枠線で囲い、今のページは塗って示します。ページ数が多いときは途中を省略します。",
].join("\n");

const meta = {
  title: "Components/Pagination",
  component: Pagination,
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
  render: () => <Pagination total={5} defaultPage={2} />,
  parameters: {
    docs: {
      description: {
        story:
          "前へ、番号、次への基本形です。実際に押すと切り替わります。\n数字だけ角丸の枠線で囲います。\n今のページは塗って示します。",
      },
      source: {
        code: "<Pagination total={5} defaultPage={2} />",
        language: "jsx",
      },
    },
  },
};

export const ManyPages = {
  render: () => <Pagination total={20} defaultPage={10} />,
  parameters: {
    docs: {
      description: {
        story:
          "ページ数が多い形です。\n途中を「…」で省略します。\n最初と最後、今の前後は常に出します。",
      },
      source: {
        code: "<Pagination total={20} defaultPage={10} />",
        language: "jsx",
      },
    },
  },
};

export const FirstAndLast = {
  render: () => (
    <div className="sb-demo-section">
      <Pagination total={5} defaultPage={1} />
      <Pagination total={5} defaultPage={5} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "最初と最後のページの形です。\n最初では前へ、最後では次へが押せなくなります。\n押せないものは薄く示します。",
      },
      source: {
        code: [
          "<Pagination total={5} defaultPage={1} />",
          "<Pagination total={5} defaultPage={5} />",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => <Pagination total={5} defaultPage={3} />,
  parameters: {
    docs: {
      description: {
        story:
          "通常、ホバー、フォーカス、今のページ、無効の見え方です。\nホバーとフォーカスは実際に触って確かめられます。\nフォーカスの輪は消しません。",
      },
      source: {
        code: "<Pagination total={5} defaultPage={3} />",
        language: "jsx",
      },
    },
  },
};

export const Mobile = {
  render: () => (
    <div className="sb-demo-field">
      <Pagination total={20} defaultPage={10} compact />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "SP向けに番号を減らした形です。\n前へと次へを中心に置きます。\n横にはみ出さないようにします。",
      },
      source: {
        code: "<Pagination total={20} defaultPage={10} compact />",
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-form">
      <div className="sb-demo-section">
        <p>全128件中 11〜20件を表示しています。</p>
        <Pagination total={13} defaultPage={2} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "一覧の下に置いた形です。\n件数の表示と一緒に置きます。\n一覧の上と下の両方に置くこともあります。",
      },
      source: {
        code: [
          "<p>全128件中 11〜20件を表示しています。</p>",
          "<Pagination total={13} defaultPage={2} />",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
