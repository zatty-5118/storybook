import {
  Title,
  Subtitle,
  Description,
  Primary,
  Controls,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { InputRange } from "./InputRange.jsx";
import cssText from "./InputRange.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "範囲の中から数値を選ぶための部品です。",
  "ラベルはスライダーの上に置き、常に見える形にします。",
  "",
  "スライダーの行は高さ44px以上にし、つまみは24px以上にします。",
  "現在の値は、単位を付けて文字でも表示します。",
  "値の表示は、桁が変わっても位置がずれない形にします。",
  "",
  "正確な数値の入力が必要な場合は、数値入力と併用します。",
  "エラーはスライダーの近くに置き、理由と直し方を示します。",
  "エラー時はaria-invalidとaria-describedbyで入力欄と結び付けます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const rangeCode = ({
  label = "音量",
  min = 0,
  max = 100,
  step = 1,
  defaultValue = 50,
  unit = "%",
  showValue = true,
  disabled = false,
  hint = "",
  error = "",
} = {}) =>
  [
    "<InputRange",
    `  label=${JSON.stringify(label)}`,
    `  min={${min}}`,
    `  max={${max}}`,
    `  step={${step}}`,
    `  defaultValue={${defaultValue}}`,
    `  unit=${JSON.stringify(unit)}`,
    `  showValue={${showValue}}`,
    `  disabled={${disabled}}`,
    `  hint=${JSON.stringify(hint)}`,
    `  error=${JSON.stringify(error)}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
  maxWidth: "360px",
  width: "100%",
};

const meta = {
  title: "Components/Input/Range",
  component: InputRange,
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
          <Primary />
          <Controls />
          <Stories />
          <Heading>CSS</Heading>
          <Source code={cssText} language="css" />
        </>
      ),
    },
  },
  argTypes: {
    label: {
      control: "text",
      description: "スライダーの上に置くラベルです。",
    },
    min: {
      control: "number",
      description: "選択できる最小値です。",
    },
    max: {
      control: "number",
      description: "選択できる最大値です。",
    },
    step: {
      control: "number",
      description: "値が変わる刻みです。",
    },
    defaultValue: {
      control: "number",
      description: "初期値です。",
    },
    unit: {
      control: "text",
      description: "値の表示に付ける単位です。空の場合は付けません。",
    },
    showValue: {
      control: "boolean",
      description: "現在の値を文字で表示します。",
    },
    disabled: {
      control: "boolean",
      description: "操作できない状態です。",
    },
    hint: {
      control: "text",
      description: "範囲や刻みを示す補足です。",
    },
    error: {
      control: "text",
      description: "理由と直し方を示すエラーメッセージです。",
    },
    showScale: {
      control: false,
      table: { disable: true },
    },
    value: {
      control: false,
      table: { disable: true },
    },
    onChange: {
      control: false,
      table: { disable: true },
    },
    name: {
      control: false,
      table: { disable: true },
    },
    id: {
      control: false,
      table: { disable: true },
    },
    ariaDescribedBy: {
      control: false,
      table: { disable: true },
    },
  },
  args: {
    label: "音量",
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 50,
    unit: "%",
    showValue: true,
    disabled: false,
    hint: "",
    error: "",
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで範囲と刻みと状態を切り替えて確認します。\nShow codeはControlsの値に連動します。\nスライダーを動かすと、値の表示が更新されます。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => rangeCode(storyContext.args),
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <InputRange label="通常" />
      <InputRange label="無効" disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォーカスの輪郭は消しません。\n無効はスライダーを操作できません。\n現在の値は、単位を付けて文字でも表示します。",
      },
      source: {
        code: [
          rangeCode({ label: "通常" }),
          rangeCode({ label: "無効", disabled: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const WithScale = {
  name: "With Scale",
  render: () => (
    <div style={sectionStyle}>
      <InputRange label="明るさ" defaultValue={70} showScale />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "最小値と最大値をスライダーの両端に表示します。\n範囲の意味が伝わりにくい場合に添えます。",
      },
      source: {
        code: [
          rangeCode({ label: "明るさ", defaultValue: 70 }),
          "",
          "// 最小値と最大値はスライダーの両端に表示します。",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Steps = {
  render: () => (
    <div style={sectionStyle}>
      <InputRange
        label="音量"
        step={10}
        hint="10%ずつ調整できます。"
      />
      <InputRange
        label="再生速度"
        min={0.5}
        max={2}
        step={0.25}
        defaultValue={1}
        unit="倍"
        hint="0.25倍ずつ調整できます。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "刻みは、選ぶ値の細かさに合わせて決めます。\n刻みが大きい場合は、補足で示します。",
      },
      source: {
        code: [
          rangeCode({ label: "音量", step: 10, hint: "10%ずつ調整できます。" }),
          rangeCode({
            label: "再生速度",
            min: 0.5,
            max: 2,
            step: 0.25,
            defaultValue: 1,
            unit: "倍",
            hint: "0.25倍ずつ調整できます。",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
