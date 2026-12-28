import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Avatar, AvatarGroup } from "./Avatar.jsx";
import cssSource from "./Avatar.module.css?raw";

const componentDescription = [
  "人を小さく示す印です。",
  "",
  "名前の横やコメントの横など、誰のものかを示すときに使います。",
  "",
  "画像が無いときは頭文字と色で示し、状態の点や、複数を重ねる形も持てます。",
].join("\n");

const meta = {
  title: "Components/Avatar",
  component: Avatar,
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
  render: () => <Avatar name="宮崎" />,
  parameters: {
    docs: {
      description: {
        story:
          "頭文字を表示する基本形です。\n名前から最初の1文字を取ります。\n読み上げには名前を使います。",
      },
      source: {
        code: '<Avatar name="宮崎" />',
        language: "jsx",
      },
    },
  },
};

export const Sizes = {
  render: () => (
    <div className="sb-demo-row">
      <Avatar name="宮崎" size="sm" />
      <Avatar name="宮崎" size="md" />
      <Avatar name="宮崎" size="lg" />
      <Avatar name="宮崎" size="xl" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "小、中、大、特大の4段階です。\n一覧では小や中、見出しの横では大を使います。\n同じ並びでは大きさを揃えます。",
      },
      source: {
        code: [
          '<Avatar name="宮崎" size="sm" />',
          '<Avatar name="宮崎" size="md" />',
          '<Avatar name="宮崎" size="lg" />',
          '<Avatar name="宮崎" size="xl" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div className="sb-demo-row">
      <Avatar name="宮崎" color="blue" />
      <Avatar name="佐藤" color="green" />
      <Avatar name="鈴木" color="amber" />
      <Avatar name="高橋" color="red" />
      <Avatar name="田中" color="purple" />
      <Avatar name="宮崎" shape="square" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "色違いと、四角の形です。\n人ごとに色を決めると見分けやすくなります。\n丸と四角は場所ごとに揃えます。",
      },
      source: {
        code: [
          '<Avatar name="宮崎" color="blue" />',
          '<Avatar name="佐藤" color="green" />',
          '<Avatar name="鈴木" color="amber" />',
          '<Avatar name="高橋" color="red" />',
          '<Avatar name="田中" color="purple" />',
          '<Avatar name="宮崎" shape="square" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Status = {
  render: () => (
    <div className="sb-demo-row">
      <Avatar name="宮崎" status="online" />
      <Avatar name="佐藤" color="green" status="away" />
      <Avatar name="鈴木" color="amber" status="offline" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "右下に状態の点を付けた形です。\n緑はオンライン、橙は離席中、灰はオフラインです。\n点だけに頼らず、必要な場所では言葉も添えます。",
      },
      source: {
        code: [
          '<Avatar name="宮崎" status="online" />',
          '<Avatar name="佐藤" color="green" status="away" />',
          '<Avatar name="鈴木" color="amber" status="offline" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Group = {
  render: () => (
    <AvatarGroup max={3} total={6}>
      <Avatar name="宮崎" color="blue" />
      <Avatar name="佐藤" color="green" />
      <Avatar name="鈴木" color="amber" />
    </AvatarGroup>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "複数を重ねて並べる形です。\n入りきらない分は「+3」にまとめます。\n参加者や担当者の表示に使います。",
      },
      source: {
        code: [
          "<AvatarGroup max={3} total={6}>",
          '  <Avatar name="宮崎" color="blue" />',
          '  <Avatar name="佐藤" color="green" />',
          '  <Avatar name="鈴木" color="amber" />',
          "</AvatarGroup>",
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
          <Avatar name="宮崎" size="lg" status="online" />
          <div>
            <strong>宮崎</strong>
            <div>フロントエンドエンジニア</div>
          </div>
        </div>
        <div className="sb-demo-row">
          <Avatar name="佐藤" color="green" />
          <div>
            <strong>佐藤</strong>
            <div>確認しました。ありがとうございます。</div>
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "名前と一緒に置いた形と、コメントの横に置いた形です。\n名前の近くに置くと、誰のものか分かりやすくなります。\n補足は名前の下に置きます。",
      },
      source: {
        code: [
          "<div>",
          '  <Avatar name="宮崎" size="lg" status="online" />',
          "  <div>",
          "    <strong>宮崎</strong>",
          "    <div>フロントエンドエンジニア</div>",
          "  </div>",
          "</div>",
          "<div>",
          '  <Avatar name="佐藤" color="green" />',
          "  <div>",
          "    <strong>佐藤</strong>",
          "    <div>確認しました。ありがとうございます。</div>",
          "  </div>",
          "</div>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
