import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Button } from "../Button/Button.jsx";
import { Switch } from "../Switch/Switch.jsx";
import { RangeField } from "./Range.jsx";
import cssSource from "./Range.module.css?raw";

const componentDescription = [
  "つまみを動かして数値を決める入力欄です。",
  "",
  "音量や明るさなど、正確さより感覚で決める値に使います。",
  "",
  "ラベルの右に今の値を示し、両端に最小と最大を書きます。つまみの左側は色を付けて、どこまで進んでいるか分かるようにします。",
].join("\n");

const meta = {
  title: "Components/Input/Range",
  component: RangeField,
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
      <RangeField label="音量" defaultValue={60} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ラベルと今の値とつまみを組み立てた基本形です。\nつまみを動かすと、右の値も変わります。\n両端に最小と最大を書きます。",
      },
      source: {
        code: '<RangeField label="音量" defaultValue={60} />',
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-field">
      <div className="sb-demo-section">
        <RangeField label="通常" defaultValue={40} />
        <RangeField label="ホバー" defaultValue={40} state="hover" />
        <RangeField label="フォーカス" defaultValue={40} state="focus" />
        <RangeField label="無効" defaultValue={40} disabled />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ホバーではつまみが少し大きくなります。\nフォーカスではつまみの周りの光で位置を示し、矢印キーで動かせます。\n無効は動かすこともフォーカスもできません。",
      },
      source: {
        code: [
          '<RangeField label="通常" defaultValue={40} />',
          '<RangeField label="無効" defaultValue={40} disabled />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Steps = {
  render: () => (
    <div className="sb-demo-field">
      <RangeField
        label="明るさ"
        hint="10ずつ選べます。"
        step={10}
        defaultValue={50}
        showTicks
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "刻みを付けると、決まった値だけ選べます。\n目盛りを表示すると、選べる位置が分かります。\n刻みの大きさはヒントにも書いておきます。",
      },
      source: {
        code: [
          "<RangeField",
          '  label="明るさ"',
          '  hint="10ずつ選べます。"',
          "  step={10}",
          "  defaultValue={50}",
          "  showTicks",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const WithNumberInput = {
  render: () => (
    <div className="sb-demo-field">
      <RangeField
        label="価格の上限"
        unit="円"
        min={0}
        max={10000}
        step={100}
        defaultValue={5000}
        withNumberInput
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "正確な値が要るときは、数値の入力欄と連動させます。\nつまみを動かすと入力欄が変わり、入力欄を書き換えるとつまみが動きます。\n単位は入力欄の右に書きます。",
      },
      source: {
        code: [
          "<RangeField",
          '  label="価格の上限"',
          '  unit="円"',
          "  min={0}",
          "  max={10000}",
          "  step={100}",
          "  defaultValue={5000}",
          "  withNumberInput",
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
        <Switch label="通知を受け取る" align="end" defaultChecked />
        <RangeField label="通知の音量" defaultValue={70} />
        <RangeField label="画面の明るさ" step={10} defaultValue={80} showTicks />
        <Button label="保存する" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "設定画面では、オンとオフのスイッチと並べて使います。\n入れるか入れないかはスイッチ、強さの調整はレンジが合います。\n保存のような操作はボタンで示します。",
      },
      source: {
        code: [
          '<Switch label="通知を受け取る" align="end" defaultChecked />',
          '<RangeField label="通知の音量" defaultValue={70} />',
          '<RangeField label="画面の明るさ" step={10} defaultValue={80} showTicks />',
          '<Button label="保存する" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
