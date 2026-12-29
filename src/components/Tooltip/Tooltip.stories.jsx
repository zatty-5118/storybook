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
      <Tooltip trigger={<Button label="保存" />}>
        保存します
      </Tooltip>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ホバーとフォーカスで上に出る基本形です。実際に触れて確かめられます。\n説明はchildrenで受けます。\n離れると消えます。",
      },
      source: {
        code: [
          '<Tooltip trigger={<Button label="保存" />}>', '  保存します', "</Tooltip>",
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
        <Tooltip trigger={<Button variant="outline" label="上" />} placement="top">
        上に出ます
      </Tooltip>
        <Tooltip trigger={<Button variant="outline" label="下" />} placement="bottom">
        下に出ます
      </Tooltip>
        <Tooltip trigger={<Button variant="outline" label="左" />} placement="left">
        左に出ます
      </Tooltip>
        <Tooltip trigger={<Button variant="outline" label="右" />} placement="right">
        右に出ます
      </Tooltip>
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
          '<Tooltip trigger={<Button variant="outline" label="上" />} placement="top">', '  上に出ます', "</Tooltip>",
          '<Tooltip trigger={<Button variant="outline" label="下" />} placement="bottom">', '  下に出ます', "</Tooltip>",
          '<Tooltip trigger={<Button variant="outline" label="左" />} placement="left">', '  左に出ます', "</Tooltip>",
          '<Tooltip trigger={<Button variant="outline" label="右" />} placement="right">', '  右に出ます', "</Tooltip>",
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
        <Tooltip trigger={<Button variant="ghost" icon="settings" iconOnly ariaLabel="設定" />}>
        設定を開きます
      </Tooltip>
        <Tooltip trigger={<Button variant="ghost" icon="trash" iconOnly ariaLabel="削除" />}>
        削除します
      </Tooltip>
        <Tooltip trigger={<Button variant="ghost" icon="share" iconOnly ariaLabel="共有" />}>
        共有します
      </Tooltip>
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
          '<Tooltip trigger={<Button variant="ghost" icon="settings" iconOnly ariaLabel="設定" />}>', '  設定を開きます', "</Tooltip>",
          '<Tooltip trigger={<Button variant="ghost" icon="trash" iconOnly ariaLabel="削除" />}>', '  削除します', "</Tooltip>",
          '<Tooltip trigger={<Button variant="ghost" icon="share" iconOnly ariaLabel="共有" />}>', '  共有します', "</Tooltip>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const LongText = {
  render: () => (
    <div className="sb-demo-section">
      <Tooltip trigger={<Button variant="outline" label="自動保存" />}>
        この設定を有効にすると、変更が自動で保存されるようになります。あとからいつでも切り替えられます。
      </Tooltip>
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
          '<Tooltip trigger={<Button variant="outline" label="自動保存" />}>', '  この設定を有効にすると、変更が自動で保存されるようになります。あとからいつでも切り替えられます。', "</Tooltip>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-section">
      <Tooltip trigger={<Button label="保存" />} defaultOpen>
        出ている状態です
      </Tooltip>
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
          '<Tooltip trigger={<Button label="保存" />} defaultOpen>', '  出ている状態です', "</Tooltip>",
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
        <Tooltip trigger={<Button variant="ghost" icon="help" iconOnly ariaLabel="通知の説明" />}>
        新しいお知らせが届いたときに通知します
      </Tooltip>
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
          '<Tooltip trigger={<Button variant="ghost" icon="help" iconOnly ariaLabel="通知の説明" />}>', '  新しいお知らせが届いたときに通知します', "</Tooltip>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
