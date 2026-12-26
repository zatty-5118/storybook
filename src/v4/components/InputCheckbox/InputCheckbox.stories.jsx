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
import { InputCheckbox } from "./InputCheckbox.jsx";
import cssText from "./InputCheckbox.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "選ぶか選ばないかを切り替えるための部品です。",
  "ラベルは四角の横に置き、行全体を押せる形にします。",
  "",
  "押せる範囲の高さは44px以上にし、四角は24pxにします。",
  "選ばれている状態は、色だけでなく印の形でも示します。",
  "一部だけ選ばれている状態は、横線の印で示します。",
  "",
  "必須は色だけでなく「必須」の文字でも示します。",
  "複数を並べる場合は、まとまりの名前と一緒に示します。",
  "エラーは近くに置き、理由と直し方を示します。",
  "エラー時はaria-invalidとaria-describedbyで結び付けます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const checkboxCode = ({
  label = "お知らせメールを受け取る",
  description = "",
  defaultChecked = false,
  indeterminate = false,
  required = false,
  disabled = false,
  error = "",
} = {}) =>
  [
    "<InputCheckbox",
    `  label=${JSON.stringify(label)}`,
    `  description=${JSON.stringify(description)}`,
    `  defaultChecked={${defaultChecked}}`,
    `  indeterminate={${indeterminate}}`,
    `  required={${required}}`,
    `  disabled={${disabled}}`,
    `  error=${JSON.stringify(error)}`,
    "/>",
  ].join("\n");

const indentCode = (code) =>
  code
    .split("\n")
    .map((line) => `  ${line}`)
    .join("\n");

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "8px",
  maxWidth: "420px",
  width: "100%",
};

const groupStyle = {
  border: 0,
  display: "grid",
  fontFamily: sansFamily,
  gap: "4px",
  margin: 0,
  maxWidth: "420px",
  padding: 0,
  width: "100%",
};

const legendStyle = {
  color: "#333333",
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: 1.5,
  marginBottom: "8px",
  padding: 0,
};

const groupItems = [
  { label: "デザイン", description: "", defaultChecked: true },
  { label: "開発", description: "", defaultChecked: false },
  {
    label: "マーケティング",
    description: "集客や広告に関するお知らせです。",
    defaultChecked: false,
  },
];

const meta = {
  title: "Components/Input/Checkbox",
  component: InputCheckbox,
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
      description: "四角の横に置くラベルです。",
    },
    description: {
      control: "text",
      description: "ラベルの下に置く補足です。",
    },
    defaultChecked: {
      control: "boolean",
      description: "最初から選ばれている状態です。",
    },
    indeterminate: {
      control: "boolean",
      description: "一部だけ選ばれている状態です。横線の印で示します。",
    },
    required: {
      control: "boolean",
      description: "必須の選択です。",
    },
    disabled: {
      control: "boolean",
      description: "切り替えられない状態です。",
    },
    error: {
      control: "text",
      description: "理由と直し方を示すエラーメッセージです。",
    },
    checked: {
      control: false,
      table: { disable: true },
    },
    onChange: {
      control: false,
      table: { disable: true },
    },
    onFocus: {
      control: false,
      table: { disable: true },
    },
    onBlur: {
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
    value: {
      control: false,
      table: { disable: true },
    },
    ariaDescribedBy: {
      control: false,
      table: { disable: true },
    },
    className: {
      control: false,
      table: { disable: true },
    },
  },
  args: {
    label: "お知らせメールを受け取る",
    description: "新しいお知らせをメールで受け取ります。",
    defaultChecked: false,
    indeterminate: false,
    required: false,
    disabled: false,
    error: "",
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsでラベルと状態を切り替えて確認します。\nShow codeはControlsの値に連動します。\n行全体を押して切り替えられます。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => checkboxCode(storyContext.args),
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <InputCheckbox label="未選択" />
      <InputCheckbox label="選択済み" defaultChecked />
      <InputCheckbox label="一部だけ選択済み" indeterminate />
      <InputCheckbox label="無効で未選択" disabled />
      <InputCheckbox label="無効で選択済み" defaultChecked disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選ばれている状態は、色だけでなく印の形でも示します。\n一部だけ選ばれている状態は、横線の印で示します。\nキーボードで移動したときは、輪郭で位置を示します。\n無効は切り替えられません。",
      },
      source: {
        code: [
          checkboxCode({ label: "未選択" }),
          checkboxCode({ label: "選択済み", defaultChecked: true }),
          checkboxCode({ label: "一部だけ選択済み", indeterminate: true }),
          checkboxCode({ label: "無効で未選択", disabled: true }),
          checkboxCode({
            label: "無効で選択済み",
            defaultChecked: true,
            disabled: true,
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Group = {
  render: () => (
    <fieldset style={groupStyle}>
      <legend style={legendStyle}>興味のある分野</legend>
      {groupItems.map((item) => (
        <InputCheckbox
          key={item.label}
          label={item.label}
          description={item.description}
          defaultChecked={item.defaultChecked}
        />
      ))}
    </fieldset>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "複数を並べる場合は、まとまりの名前と一緒に示します。\nまとまりはfieldsetとlegendで結び付けます。\nそれぞれを独立して選べます。",
      },
      source: {
        code: [
          "<fieldset>",
          "  <legend>興味のある分野</legend>",
          ...groupItems.map((item) =>
            indentCode(
              checkboxCode({
                label: item.label,
                description: item.description,
                defaultChecked: item.defaultChecked,
              }),
            ),
          ),
          "</fieldset>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Error = {
  render: () => (
    <div style={sectionStyle}>
      <InputCheckbox
        label="利用規約に同意する"
        description="利用規約とプライバシーポリシーを確認してください。"
        required
        error="同意が必要です。内容を確認して、同意してください。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "エラーは色だけでなく、理由と直し方の文字でも示します。\n必須は「必須」の文字で示します。\naria-invalidを付け、補足とエラーはaria-describedbyで結び付けます。",
      },
      source: {
        code: checkboxCode({
          label: "利用規約に同意する",
          description:
            "利用規約とプライバシーポリシーを確認してください。",
          required: true,
          error: "同意が必要です。内容を確認して、同意してください。",
        }),
        language: "jsx",
      },
    },
  },
};
