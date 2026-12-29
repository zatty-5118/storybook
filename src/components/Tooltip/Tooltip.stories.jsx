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
      <Tooltip label="保存します">
        <Button label="保存" />
      </Tooltip>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ホバーとフォーカスで上に出る基本形です。実際に触れて確かめられます。\n対象はchildrenで受けます。\n離れると消えます。",
      },
      source: {
        code: [
          '<Tooltip label="保存します">',
          '  <Button label="保存" />',
          "</Tooltip>",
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
        <Tooltip label="上に出ます" placement="top">
          <Button variant="outline" label="上" />
        </Tooltip>
        <Tooltip label="下に出ます" placement="bottom">
          <Button variant="outline" label="下" />
        </Tooltip>
        <Tooltip label="左に出ます" placement="left">
          <Button variant="outline" label="左" />
        </Tooltip>
        <Tooltip label="右に出ます" placement="right">
          <Button variant="outline" label="右" />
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
          '<Tooltip label="上に出ます" placement="top">',
          '  <Button variant="outline" label="上" />',
          "</Tooltip>",
          '<Tooltip label="下に出ます" placement="bottom">',
          '  <Button variant="outline" label="下" />',
          "</Tooltip>",
          '<Tooltip label="左に出ます" placement="left">',
          '  <Button variant="outline" label="左" />',
          "</Tooltip>",
          '<Tooltip label="右に出ます" placement="right">',
          '  <Button variant="outline" label="右" />',
          "</Tooltip>",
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
        <Tooltip label="設定を開きます">
          <Button variant="ghost" icon="settings" iconOnly ariaLabel="設定" />
        </Tooltip>
        <Tooltip label="削除します">
          <Button variant="ghost" icon="trash" iconOnly ariaLabel="削除" />
        </Tooltip>
        <Tooltip label="共有します">
          <Button variant="ghost" icon="share" iconOnly ariaLabel="共有" />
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
          '<Tooltip label="設定を開きます">',
          '  <Button variant="ghost" icon="settings" iconOnly ariaLabel="設定" />',
          "</Tooltip>",
          '<Tooltip label="削除します">',
          '  <Button variant="ghost" icon="trash" iconOnly ariaLabel="削除" />',
          "</Tooltip>",
          '<Tooltip label="共有します">',
          '  <Button variant="ghost" icon="share" iconOnly ariaLabel="共有" />',
          "</Tooltip>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const LongText = {
  render: () => (
    <div className="sb-demo-section">
      <Tooltip label="この設定を有効にすると、変更が自動で保存されるようになります。あとからいつでも切り替えられます。">
        <Button variant="outline" label="自動保存" />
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
          '<Tooltip label="この設定を有効にすると、変更が自動で保存されるようになります。あとからいつでも切り替えられます。">',
          '  <Button variant="outline" label="自動保存" />',
          "</Tooltip>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-section">
      <Tooltip label="出ている状態です" defaultOpen>
        <Button label="保存" />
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
          '<Tooltip label="出ている状態です" defaultOpen>',
          '  <Button label="保存" />',
          "</Tooltip>",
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
        <Tooltip label="新しいお知らせが届いたときに通知します">
          <Button variant="ghost" icon="help" iconOnly ariaLabel="通知の説明" />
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
          '<Tooltip label="新しいお知らせが届いたときに通知します">',
          '  <Button variant="ghost" icon="help" iconOnly ariaLabel="通知の説明" />',
          "</Tooltip>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
