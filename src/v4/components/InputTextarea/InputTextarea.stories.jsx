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
import { InputTextarea } from "./InputTextarea.jsx";
import cssText from "./InputTextarea.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "複数行の文字を入力するための部品です。",
  "ラベルは入力欄の上に置き、常に見える形にします。",
  "",
  "文字は16pxにし、行数は内容の量に合わせて決めます。",
  "必須は色だけでなく「必須」の文字でも示します。",
  "入力の目安は、補足として入力欄の下に置きます。",
  "",
  "文字数の上限がある場合は、上限と現在の文字数を示します。",
  "エラーは入力欄の近くに置き、理由と直し方を示します。",
  "エラー時はaria-invalidとaria-describedbyで入力欄と結び付けます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const textareaCode = ({
  label = "お問い合わせ内容",
  placeholder = "ご質問やご相談の内容を入力してください",
  defaultValue = "",
  rows = 4,
  maxLength = 0,
  showCount = false,
  required = false,
  disabled = false,
  readOnly = false,
  hint = "",
  error = "",
} = {}) =>
  [
    "<InputTextarea",
    `  label=${JSON.stringify(label)}`,
    `  placeholder=${JSON.stringify(placeholder)}`,
    `  defaultValue=${JSON.stringify(defaultValue)}`,
    `  rows={${rows}}`,
    `  maxLength={${maxLength}}`,
    `  showCount={${showCount}}`,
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
  maxWidth: "640px",
  width: "min(640px, 90vw)",
};

const meta = {
  title: "Components/Input/Textarea",
  component: InputTextarea,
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
      description: "入力欄の上に置くラベルです。",
    },
    placeholder: {
      control: "text",
      description: "入力例です。ラベルの代わりには使いません。",
    },
    defaultValue: {
      control: "text",
      description: "初期値です。",
    },
    rows: {
      control: { type: "number", min: 1, max: 12 },
      description: "最初に見せる行数です。",
    },
    maxLength: {
      control: { type: "number", min: 0 },
      description: "入力できる文字数の上限です。0の場合は上限を付けません。",
    },
    showCount: {
      control: "boolean",
      description: "現在の文字数を入力欄の下に示します。",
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
      description: "入力の目安を示す補足です。",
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
    autoComplete: {
      control: false,
      table: { disable: true },
    },
    minLength: {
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
    label: "お問い合わせ内容",
    placeholder: "ご質問やご相談の内容を入力してください",
    defaultValue: "",
    rows: 4,
    maxLength: 0,
    showCount: false,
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
          "Controlsでラベルと行数と状態を切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => textareaCode(storyContext.args),
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <InputTextarea
        label="通常"
        placeholder="ご質問やご相談の内容を入力してください"
      />
      <InputTextarea
        label="フォーカス"
        placeholder="ご質問やご相談の内容を入力してください"
        state="focus"
      />
      <InputTextarea
        label="入力済み"
        defaultValue="来月の予定について確認したいことがあります。"
      />
      <InputTextarea
        label="読み取り専用"
        defaultValue="来月の予定について確認したいことがあります。"
        readOnly
      />
      <InputTextarea
        label="無効"
        placeholder="ご質問やご相談の内容を入力してください"
        disabled
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォーカスの輪郭は消しません。\n読み取り専用は値を読めますが変更できません。\n無効は入力も選択もできません。",
      },
      source: {
        code: [
          textareaCode({
            label: "通常",
            placeholder: "ご質問やご相談の内容を入力してください",
          }),
          textareaCode({
            label: "入力済み",
            defaultValue: "来月の予定について確認したいことがあります。",
          }),
          textareaCode({
            label: "読み取り専用",
            defaultValue: "来月の予定について確認したいことがあります。",
            readOnly: true,
          }),
          textareaCode({
            label: "無効",
            placeholder: "ご質問やご相談の内容を入力してください",
            disabled: true,
          }),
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
      <InputTextarea
        label="お問い合わせ内容"
        placeholder="ご質問やご相談の内容を入力してください"
        defaultValue="質問です"
        required
        hint="10文字以上で入力してください。"
        error="入力が短すぎます。内容をもう少し詳しく入力してください。"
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
        code: textareaCode({
          label: "お問い合わせ内容",
          placeholder: "ご質問やご相談の内容を入力してください",
          defaultValue: "質問です",
          required: true,
          hint: "10文字以上で入力してください。",
          error:
            "入力が短すぎます。内容をもう少し詳しく入力してください。",
        }),
        language: "jsx",
      },
    },
  },
};

export const CharacterCount = {
  name: "Character Count",
  render: () => (
    <div style={sectionStyle}>
      <InputTextarea
        label="自己紹介"
        placeholder="自己紹介を入力してください"
        defaultValue="フロントエンドの開発をしています。"
        rows={4}
        maxLength={200}
        showCount
        hint="200文字以内で入力してください。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "上限がある場合は、上限と現在の文字数を入力欄の下に示します。\n文字数は入力に合わせて更新します。\n上限そのものは補足の文字でも示します。",
      },
      source: {
        code: textareaCode({
          label: "自己紹介",
          placeholder: "自己紹介を入力してください",
          defaultValue: "フロントエンドの開発をしています。",
          rows: 4,
          maxLength: 200,
          showCount: true,
          hint: "200文字以内で入力してください。",
        }),
        language: "jsx",
      },
    },
  },
};
