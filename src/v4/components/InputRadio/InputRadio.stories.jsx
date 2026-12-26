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
import { InputRadio } from "./InputRadio.jsx";
import cssText from "./InputRadio.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "複数の選択肢から1つだけを選ぶための部品です。",
  "選択肢のまとまりにはfieldsetを使い、見出しにはlegendを使います。",
  "",
  "各選択肢の高さは44px以上にし、丸印は24pxにします。",
  "選択中は色だけでなく、丸印の中の点の有無でも示します。",
  "必須は色だけでなく「必須」の文字でも示します。",
  "",
  "選択肢が短い場合は横並びにできます。",
  "選択肢が多い場合や文が長い場合は縦並びにします。",
  "",
  "エラーは選択肢の近くに置き、理由と直し方を示します。",
  "エラー時はaria-invalidとaria-describedbyでまとまりと結び付けます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const defaultOptions = [
  { value: "email", label: "メール", disabled: false },
  { value: "phone", label: "電話", disabled: false },
  { value: "post", label: "郵送", disabled: false },
];

const radioCode = ({
  label = "連絡方法",
  name = "contact-method",
  defaultValue = "email",
  orientation = "vertical",
  required = false,
  disabled = false,
  hint = "",
  error = "",
  options = defaultOptions,
} = {}) =>
  [
    "<InputRadio",
    `  label=${JSON.stringify(label)}`,
    `  name=${JSON.stringify(name)}`,
    `  defaultValue=${JSON.stringify(defaultValue)}`,
    `  orientation=${JSON.stringify(orientation)}`,
    `  required={${required}}`,
    `  disabled={${disabled}}`,
    `  hint=${JSON.stringify(hint)}`,
    `  error=${JSON.stringify(error)}`,
    "  options={[",
    ...options.map(
      (option) =>
        `    { value: ${JSON.stringify(option.value)}, label: ${JSON.stringify(option.label)}, disabled: ${Boolean(option.disabled)} },`,
    ),
    "  ]}",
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
  title: "Components/Input/Radio",
  component: InputRadio,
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
      description: "選択肢のまとまりの見出しです。",
    },
    name: {
      control: "text",
      description: "同じまとまりの選択肢で共通させる名前です。",
    },
    defaultValue: {
      control: "text",
      description: "最初に選ばれている選択肢の値です。",
    },
    orientation: {
      control: "select",
      options: ["vertical", "horizontal"],
      description: "選択肢の並び方です。",
    },
    required: {
      control: "boolean",
      description: "必ず1つ選ぶ必要があるまとまりです。",
    },
    disabled: {
      control: "boolean",
      description: "まとまり全体を選べない状態です。",
    },
    hint: {
      control: "text",
      description: "選び方を示す補足です。",
    },
    error: {
      control: "text",
      description: "理由と直し方を示すエラーメッセージです。",
    },
    options: {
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
    id: {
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
    label: "連絡方法",
    name: "contact-method",
    defaultValue: "email",
    orientation: "vertical",
    required: false,
    disabled: false,
    hint: "",
    error: "",
    options: defaultOptions,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで見出しと並び方と状態を切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => radioCode(storyContext.args),
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <InputRadio label="選択済み" name="state-selected" />
      <InputRadio label="未選択" name="state-unselected" defaultValue="" />
      <InputRadio label="無効" name="state-disabled" disabled />
      <InputRadio
        label="選べない選択肢が選択済み"
        name="state-disabled-option"
        defaultValue="express"
        options={[
          { value: "standard", label: "通常配送", disabled: false },
          { value: "express", label: "速達", disabled: true },
          { value: "pickup", label: "店舗受取", disabled: false },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選択中は丸印の中の点で示します。\n無効なまとまりは選択を変更できません。\n選べない選択肢が選ばれている場合は、点と薄い色でその状態を示します。",
      },
      source: {
        code: [
          radioCode({ label: "選択済み", name: "state-selected" }),
          radioCode({
            label: "未選択",
            name: "state-unselected",
            defaultValue: "",
          }),
          radioCode({
            label: "無効",
            name: "state-disabled",
            disabled: true,
          }),
          radioCode({
            label: "選べない選択肢が選択済み",
            name: "state-disabled-option",
            defaultValue: "express",
            options: [
              { value: "standard", label: "通常配送", disabled: false },
              { value: "express", label: "速達", disabled: true },
              { value: "pickup", label: "店舗受取", disabled: false },
            ],
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Error = {
  render: () => (
    <div style={sectionStyle}>
      <InputRadio
        name="error-contact-method"
        defaultValue=""
        required
        hint="連絡が取りやすい方法を選んでください。"
        error="連絡方法が選ばれていません。1つ選んでください。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "エラーは色だけでなく、理由と直し方の文字でも示します。\n必須は「必須」の文字で示します。\nまとまりにはaria-invalidを付け、補足とエラーはaria-describedbyで結び付けます。",
      },
      source: {
        code: radioCode({
          name: "error-contact-method",
          defaultValue: "",
          required: true,
          hint: "連絡が取りやすい方法を選んでください。",
          error: "連絡方法が選ばれていません。1つ選んでください。",
        }),
        language: "jsx",
      },
    },
  },
};

export const Horizontal = {
  render: () => (
    <div style={sectionStyle}>
      <InputRadio
        label="通知を受け取りますか"
        name="notification"
        defaultValue="yes"
        orientation="horizontal"
        options={[
          { value: "yes", label: "はい", disabled: false },
          { value: "no", label: "いいえ", disabled: false },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "横並びは選択肢が少なく、文が短い場合に使います。\n横並びでも各選択肢の高さは44px以上にします。",
      },
      source: {
        code: radioCode({
          label: "通知を受け取りますか",
          name: "notification",
          defaultValue: "yes",
          orientation: "horizontal",
          options: [
            { value: "yes", label: "はい", disabled: false },
            { value: "no", label: "いいえ", disabled: false },
          ],
        }),
        language: "jsx",
      },
    },
  },
};
