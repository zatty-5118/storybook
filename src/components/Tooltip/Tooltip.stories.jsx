import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Button } from "../Button/Button.jsx";
import { Tooltip } from "./Tooltip.jsx";
import cssSource from "./Tooltip.module.css?raw";

const componentDescription = [
  "触れている間だけ出す短い補足です。",
  "",
  "アイコンの意味や、項目の補足をその場で伝えるときに使います。",
  "",
  "ホバーとフォーカスで出し、離れると消えます。向きは上下左右から選べます。",
].join("\n");

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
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
    <div className="sb-demo-section">
      <Button>
          保存
          <Tooltip>保存します</Tooltip>
        </Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ホバーとフォーカスで上に出る基本形です。実際に触れて確かめられます。\nButtonの中に入れて使います。\n離れると消えます。",
      },
      source: {
        code: [
          '<Button>', '  保存', '  <Tooltip>保存します</Tooltip>', '</Button>',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Placement = {
  render: () => (
    <div className="sb-demo-section">
      <div className="sb-demo-row">
        <Button variant="outline">
          上
          <Tooltip placement="top">上に出ます</Tooltip>
        </Button>
        <Button variant="outline">
          下
          <Tooltip placement="bottom">下に出ます</Tooltip>
        </Button>
        <Button variant="outline">
          左
          <Tooltip placement="left">左に出ます</Tooltip>
        </Button>
        <Button variant="outline">
          右
          <Tooltip placement="right">右に出ます</Tooltip>
        </Button>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "上、下、左、右の4方向です。\n置く場所に合わせて選びます。\n画面の端では向きを変えます。",
      },
      source: {
        code: [
          '<Button variant="outline">', '  上', '  <Tooltip placement="top">上に出ます</Tooltip>', '</Button>',
          '<Button variant="outline">', '  下', '  <Tooltip placement="bottom">下に出ます</Tooltip>', '</Button>',
          '<Button variant="outline">', '  左', '  <Tooltip placement="left">左に出ます</Tooltip>', '</Button>',
          '<Button variant="outline">', '  右', '  <Tooltip placement="right">右に出ます</Tooltip>', '</Button>',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const WithIcon = {
  render: () => (
    <div className="sb-demo-section">
      <div className="sb-demo-row">
        <Button variant="ghost" icon="settings" ariaLabel="設定">
          
          <Tooltip>設定を開きます</Tooltip>
        </Button>
        <Button variant="ghost" icon="trash" ariaLabel="削除">
          
          <Tooltip>削除します</Tooltip>
        </Button>
        <Button variant="ghost" icon="share" ariaLabel="共有">
          
          <Tooltip>共有します</Tooltip>
        </Button>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "アイコンボタンに付ける形です。\nアイコンの意味を伝えます。\n読み上げ用の名前も付けます。",
      },
      source: {
        code: [
          '<Button variant="ghost" icon="settings" ariaLabel="設定">', '  <Tooltip>設定を開きます</Tooltip>', '</Button>',
          '<Button variant="ghost" icon="trash" ariaLabel="削除">', '  <Tooltip>削除します</Tooltip>', '</Button>',
          '<Button variant="ghost" icon="share" ariaLabel="共有">', '  <Tooltip>共有します</Tooltip>', '</Button>',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const LongText = {
  render: () => (
    <div className="sb-demo-section">
      <Button variant="outline">
          自動保存
          <Tooltip>この設定を有効にすると、変更が自動で保存されるようになります。あとからいつでも切り替えられます。</Tooltip>
        </Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "長い説明の形です。\n折り返して見せます。\n長すぎる説明は別の場所に書きます。",
      },
      source: {
        code: [
          '<Button variant="outline">', '  自動保存', '  <Tooltip>この設定を有効にすると、変更が自動で保存されるようになります。あとからいつでも切り替えられます。</Tooltip>', '</Button>',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-section">
      <Button>
          保存
          <Tooltip defaultOpen>出ている状態です</Tooltip>
        </Button>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "出ている、ホバー、フォーカスの見え方です。\nホバーとフォーカスのどちらでも出します。\n離れると消えます。",
      },
      source: {
        code: [
          '<Button>', '  保存', '  <Tooltip defaultOpen>出ている状態です</Tooltip>', '</Button>',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-section">
      <div className="sb-demo-row">
        <span>通知を受け取る</span>
        <Button variant="ghost" icon="help" ariaLabel="通知の説明">
          
          <Tooltip>新しいお知らせが届いたときに通知します</Tooltip>
        </Button>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "設定項目の補足の形です。\n項目名の横に置きます。\n補足は短くまとめます。",
      },
      source: {
        code: [
          "<span>通知を受け取る</span>",
          '<Button variant="ghost" icon="help" ariaLabel="通知の説明">', '  <Tooltip>新しいお知らせが届いたときに通知します</Tooltip>', '</Button>',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
