import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Badge } from "./Badge.jsx";
import { Card } from "../Card/Card.jsx";
import { Icon } from "../Icon/Icon.jsx";
import cssSource from "./Badge.module.css?raw";

const componentDescription = [
  "状態や数を小さく示す表示です。",
  "",
  "見出しの横やメニューの横、アイコンの上など、短い印を添えるときに使います。",
  "",
  "色で意味を分け、文字は短くします。押す操作は持たせず、ボタンやリンクに任せます。",
].join("\n");

const meta = {
  title: "Components/Badge",
  component: Badge,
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
  render: () => <Badge label="新着" />,
  parameters: {
    docs: {
      description: {
        story:
          "文字だけの基本形です。\n文字は短い言葉にします。\n長く書くと読みにくくなります。",
      },
      source: {
        code: '<Badge label="新着" />',
        language: "jsx",
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div className="sb-demo-row">
      <Badge label="通常" />
      <Badge label="完了" variant="success" />
      <Badge label="注意" variant="warning" />
      <Badge label="エラー" variant="error" />
      <Badge label="情報" variant="info" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "通常、成功、警告、エラー、情報の色分けです。\n色だけに頼らず、文字でも意味を示します。\n同じ意味には同じ色を使います。",
      },
      source: {
        code: [
          '<Badge label="通常" />',
          '<Badge label="完了" variant="success" />',
          '<Badge label="注意" variant="warning" />',
          '<Badge label="エラー" variant="error" />',
          '<Badge label="情報" variant="info" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const WithDot = {
  render: () => (
    <div className="sb-demo-row">
      <Badge label="オンライン" variant="success" dot />
      <Badge label="離席中" variant="warning" dot />
      <Badge label="オフライン" dot />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "点付きで状態を示す形です。\n点の色は文字と同じ色になります。\n状態の言葉と一緒に置きます。",
      },
      source: {
        code: [
          '<Badge label="オンライン" variant="success" dot />',
          '<Badge label="離席中" variant="warning" dot />',
          '<Badge label="オフライン" dot />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Count = {
  render: () => (
    <div className="sb-demo-row">
      <Badge count={3} variant="error" />
      <Badge count={12} variant="error" />
      <Badge count={128} variant="error" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "数字の形です。\n99を超えたら「99+」に丸めます。\n未読や通知の数に使います。",
      },
      source: {
        code: [
          '<Badge count={3} variant="error" />',
          '<Badge count={12} variant="error" />',
          '<Badge count={128} variant="error" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const OnIcon = {
  render: () => (
    <span className="sb-demo-badge-anchor">
      <Icon name="bell" size={28} />
      <span className="sb-demo-badge-corner">
        <Badge count={3} variant="error" />
      </span>
    </span>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "アイコンの右上に重ねる形です。\n通知の数のような使い方をします。\n重ねる位置は置く側で調整します。",
      },
      source: {
        code: [
          '<span className="sb-demo-badge-anchor">',
          '  <Icon name="bell" size={28} />',
          '  <span className="sb-demo-badge-corner">',
          '    <Badge count={3} variant="error" />',
          "  </span>",
          "</span>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-field">
      <div className="sb-demo-section">
        <div className="sb-demo-row">
          <strong>お知らせ</strong>
          <Badge label="新着" variant="error" />
        </div>
        <Card
          title="旅の記録"
          description="写真と一緒に記事を紹介します。"
          variant="shadow"
        >
          <Badge label="公開中" variant="success" dot />
        </Card>
        <div className="sb-demo-row">
          <span>メッセージ</span>
          <Badge count={12} variant="error" />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "見出しの横、カードの中、メニューの横に置いた形です。\n置き場所ごとに意味を揃えます。\nカードはCardコンポーネントを使っています。",
      },
      source: {
        code: [
          "<div>",
          "  <strong>お知らせ</strong>",
          '  <Badge label="新着" variant="error" />',
          "</div>",
          "<Card",
          '  title="旅の記録"',
          '  description="写真と一緒に記事を紹介します。"',
          '  variant="shadow"',
          ">",
          '  <Badge label="公開中" variant="success" dot />',
          "</Card>",
          "<div>",
          "  <span>メッセージ</span>",
          '  <Badge count={12} variant="error" />',
          "</div>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
