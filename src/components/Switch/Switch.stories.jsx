import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Button } from "../Button/Button.jsx";
import { Checkbox } from "../Checkbox/Checkbox.jsx";
import { Switch } from "./Switch.jsx";
import cssSource from "./Switch.module.css?raw";

const componentDescription = [
  "設定をオンとオフで切り替える部品です。",
  "",
  "通知やダークモードなど、押した瞬間に効く設定に使います。送信してから効くものにはチェックボックスを使います。",
  "",
  "つまみの位置と色で状態を示し、行全体を押せます。設定画面ではラベルを左、スイッチを右に置く形もできます。",
].join("\n");

const meta = {
  title: "Components/Input/Switch",
  component: Switch,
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
      <Switch label="通知を受け取る" defaultChecked />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ラベルとスイッチの基本形です。\n押すとつまみが滑って、色が変わります。\n行全体を押せるので、ラベルを押しても切り替わります。",
      },
      source: {
        code: '<Switch label="通知を受け取る" defaultChecked />',
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-field">
      <div className="sb-demo-section">
        <Switch label="オフ" />
        <Switch label="オン" defaultChecked />
        <Switch label="ホバー" state="hover" />
        <Switch label="フォーカス" state="focus" defaultChecked />
        <Switch label="無効（オフ）" disabled />
        <Switch label="無効（オン）" defaultChecked disabled />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "オンとオフは、つまみの位置と色の両方で示します。\nフォーカスでは周りの光で位置を示します。\n無効は押すこともフォーカスもできません。",
      },
      source: {
        code: [
          '<Switch label="オフ" />',
          '<Switch label="オン" defaultChecked />',
          '<Switch label="無効（オフ）" disabled />',
          '<Switch label="無効（オン）" defaultChecked disabled />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const WithDescription = {
  render: () => (
    <div className="sb-demo-field">
      <Switch
        label="ダークモード"
        description="画面全体を暗い配色に切り替えます。"
        defaultChecked
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "オンにすると何が起きるか、補足が要るときに使います。\nラベルは短く保ち、詳しい説明は下の補足文に書きます。\n補足文まで含めた行全体を押せます。",
      },
      source: {
        code: [
          "<Switch",
          '  label="ダークモード"',
          '  description="画面全体を暗い配色に切り替えます。"',
          "  defaultChecked",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const SettingsList = {
  render: () => (
    <div className="sb-demo-field">
      <div className="sb-demo-settings">
        <Switch label="通知を受け取る" align="end" defaultChecked />
        <Switch label="ダークモード" align="end" />
        <Switch label="自動保存" align="end" defaultChecked />
        <Switch label="位置情報を使う" align="end" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "設定画面では、ラベルを左、スイッチを右に揃えて並べます。\n区切り線を挟むと、項目の境目が分かりやすくなります。\n押した瞬間に効くので、保存ボタンは置きません。",
      },
      source: {
        code: [
          '<Switch label="通知を受け取る" align="end" defaultChecked />',
          '<Switch label="ダークモード" align="end" />',
          '<Switch label="自動保存" align="end" defaultChecked />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Error = {
  render: () => (
    <div className="sb-demo-field">
      <Switch
        label="通知を受け取る"
        error="切り替えに失敗しました。通信環境を確認して、もう一度お試しください。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "切り替えに失敗したときの形です。\nスイッチは元の状態へ戻し、理由をメッセージで示します。\n成功したように見せたままにしません。",
      },
      source: {
        code: [
          "<Switch",
          '  label="通知を受け取る"',
          '  error="切り替えに失敗しました。通信環境を確認して、もう一度お試しください。"',
          "/>",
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
        <Switch label="ダークモード" description="押した瞬間に切り替わります。" />
        <Checkbox label="利用規約に同意する" />
        <Button label="送信する" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "押した瞬間に効くものはスイッチ、送信してから効くものはチェックボックスを使います。\n同意のように、入れるか入れないかだけを決めるものはチェックボックスが合います。\n送信のような操作はボタンで示します。",
      },
      source: {
        code: [
          '<Switch label="ダークモード" description="押した瞬間に切り替わります。" />',
          '<Checkbox label="利用規約に同意する" />',
          '<Button label="送信する" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
