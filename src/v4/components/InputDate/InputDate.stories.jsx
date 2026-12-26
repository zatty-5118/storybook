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
import { InputDate } from "./InputDate.jsx";
import cssText from "./InputDate.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "日付や時刻を入力するための部品です。",
  "入力欄と右側のアイコンのどちらを押しても、同じ選ぶ画面が開きます。",
  "選ぶ画面はブラウザー標準のものを使います。",
  "",
  "入力欄の高さは44px以上にし、文字は16pxにします。",
  "必須は色だけでなく「必須」の文字でも示します。",
  "選べる範囲や形式は、補足として入力欄の下に置きます。",
  "",
  "初期値と範囲は、種類に合う形式で指定します。",
  "日付は2026-12-25、時刻は09:30の形式で指定します。",
  "",
  "エラーは入力欄の近くに置き、理由と直し方を示します。",
  "エラー時はaria-invalidとaria-describedbyで入力欄と結び付けます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const dateCode = ({
  type = "date",
  label = "日付",
  defaultValue = "2026-12-25",
  min = "",
  max = "",
  required = false,
  disabled = false,
  readOnly = false,
  hint = "",
  error = "",
} = {}) =>
  [
    "<InputDate",
    `  type=${JSON.stringify(type)}`,
    `  label=${JSON.stringify(label)}`,
    `  defaultValue=${JSON.stringify(defaultValue)}`,
    `  min=${JSON.stringify(min)}`,
    `  max=${JSON.stringify(max)}`,
    `  required={${required}}`,
    `  disabled={${disabled}}`,
    `  readOnly={${readOnly}}`,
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
  title: "Components/Input/Date",
  component: InputDate,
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
    type: {
      control: "select",
      options: ["date", "datetime-local", "month", "week", "time"],
      description: "入力の種類です。内容に合うtypeを使います。",
    },
    label: {
      control: "text",
      description: "入力欄の上に置くラベルです。",
    },
    defaultValue: {
      control: "text",
      description: "初期値です。種類に合う形式で指定します。",
    },
    min: {
      control: "text",
      description: "選べる範囲の下限です。種類に合う形式で指定します。",
    },
    max: {
      control: "text",
      description: "選べる範囲の上限です。種類に合う形式で指定します。",
    },
    required: {
      control: "boolean",
      description: "必須の入力です。",
    },
    disabled: {
      control: "boolean",
      description: "入力できない状態です。",
    },
    readOnly: {
      control: "boolean",
      description: "値は読めるが変更できない状態です。",
    },
    hint: {
      control: "text",
      description: "選べる範囲や形式を示す補足です。",
    },
    error: {
      control: "text",
      description: "理由と直し方を示すエラーメッセージです。",
    },
    state: {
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
    autoComplete: {
      control: false,
      table: { disable: true },
    },
    ariaDescribedBy: {
      control: false,
      table: { disable: true },
    },
  },
  args: {
    type: "date",
    label: "日付",
    defaultValue: "2026-12-25",
    min: "",
    max: "",
    required: false,
    disabled: false,
    readOnly: false,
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
          "Controlsで種類とラベルと状態を切り替えて確認します。\n種類を変えたら、初期値と範囲もその種類の形式に合わせます。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => dateCode(storyContext.args),
      },
    },
  },
};

export const Types = {
  render: () => (
    <div style={sectionStyle}>
      <InputDate
        type="date"
        label="日付"
        defaultValue="2026-12-25"
        hint="年月日を選んでください。"
      />
      <InputDate
        type="time"
        label="時刻"
        defaultValue="09:30"
        hint="時と分を選んでください。"
      />
      <InputDate
        type="datetime-local"
        label="日時"
        defaultValue="2026-12-25T09:30"
        hint="年月日と時刻を選んでください。"
      />
      <InputDate
        type="month"
        label="年月"
        defaultValue="2026-12"
        hint="年と月を選んでください。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "内容に合うtypeを使うと、選ぶための画面がその内容に合います。\n選ぶための画面の見た目はブラウザーによって異なります。\n初期値は種類に合う形式で指定します。",
      },
      source: {
        code: [
          dateCode({
            type: "date",
            label: "日付",
            defaultValue: "2026-12-25",
            hint: "年月日を選んでください。",
          }),
          dateCode({
            type: "time",
            label: "時刻",
            defaultValue: "09:30",
            hint: "時と分を選んでください。",
          }),
          dateCode({
            type: "datetime-local",
            label: "日時",
            defaultValue: "2026-12-25T09:30",
            hint: "年月日と時刻を選んでください。",
          }),
          dateCode({
            type: "month",
            label: "年月",
            defaultValue: "2026-12",
            hint: "年と月を選んでください。",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <InputDate label="通常" />
      <InputDate label="フォーカス" state="focus" />
      <InputDate
        label="範囲指定"
        min="2026-12-01"
        max="2026-12-31"
        hint="2026年12月の中から選んでください。"
      />
      <InputDate label="読み取り専用" readOnly />
      <InputDate label="無効" disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォーカスの輪郭は消しません。\n選べる範囲は補足の文字でも示します。\n読み取り専用は値を読めますが変更できません。\n無効は入力も選択もできません。",
      },
      source: {
        code: [
          dateCode({ label: "通常" }),
          dateCode({
            label: "範囲指定",
            min: "2026-12-01",
            max: "2026-12-31",
            hint: "2026年12月の中から選んでください。",
          }),
          dateCode({ label: "読み取り専用", readOnly: true }),
          dateCode({ label: "無効", disabled: true }),
          "",
          "// フォーカスはCSSの:focusで表します。",
          "// 詳細はDocs末尾のCSSを参照してください。",
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Error = {
  render: () => (
    <div style={sectionStyle}>
      <InputDate
        label="希望日"
        defaultValue="2027-01-10"
        max="2026-12-31"
        required
        hint="2026年12月31日まで選べます。"
        error="選べる範囲を超えています。2026年12月31日までの日付を選んでください。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "エラーは色だけでなく、理由と直し方の文字でも示します。\n必須は「必須」の文字で示します。\n入力欄にはaria-invalidを付け、補足とエラーはaria-describedbyで結び付けます。",
      },
      source: {
        code: dateCode({
          label: "希望日",
          defaultValue: "2027-01-10",
          max: "2026-12-31",
          required: true,
          hint: "2026年12月31日まで選べます。",
          error:
            "選べる範囲を超えています。2026年12月31日までの日付を選んでください。",
        }),
        language: "jsx",
      },
    },
  },
};
