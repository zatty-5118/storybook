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
import { InputText } from "./InputText.jsx";
import cssText from "./InputText.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "1行の文字を入力するための部品です。",
  "ラベルは入力欄の上に置き、常に見える形にします。",
  "",
  "入力欄の高さは44px以上にし、文字は16pxにします。",
  "必須は色だけでなく「必須」の文字でも示します。",
  "形式や入力例は、補足として入力欄の下に置きます。",
  "",
  "エラーは入力欄の近くに置き、理由と直し方を示します。",
  "エラー時はaria-invalidとaria-describedbyで入力欄と結び付けます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const inputCode = ({
  type = "text",
  label = "名前",
  placeholder = "山田 太郎",
  defaultValue = "",
  required = false,
  disabled = false,
  readOnly = false,
  hint = "",
  error = "",
  showIcon = false,
} = {}) =>
  [
    "<InputText",
    `  type=${JSON.stringify(type)}`,
    `  label=${JSON.stringify(label)}`,
    `  placeholder=${JSON.stringify(placeholder)}`,
    `  defaultValue=${JSON.stringify(defaultValue)}`,
    `  required={${required}}`,
    `  disabled={${disabled}}`,
    `  readOnly={${readOnly}}`,
    `  hint=${JSON.stringify(hint)}`,
    `  error=${JSON.stringify(error)}`,
    `  showIcon={${showIcon}}`,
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
  title: "Components/Input/Text",
  component: InputText,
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
      options: ["text", "email", "password", "search", "tel", "url", "number"],
      description: "入力の種類です。内容に合うtypeを使います。",
    },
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
      description: "形式や入力例を示す補足です。",
    },
    error: {
      control: "text",
      description: "理由と直し方を示すエラーメッセージです。",
    },
    showIcon: {
      control: "boolean",
      description: "入力欄の左に装飾アイコンを添えます。",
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
    maxLength: {
      control: false,
      table: { disable: true },
    },
    pattern: {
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
    type: "text",
    label: "名前",
    placeholder: "山田 太郎",
    defaultValue: "",
    required: false,
    disabled: false,
    readOnly: false,
    hint: "",
    error: "",
    showIcon: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで種類とラベルと状態を切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => inputCode(storyContext.args),
      },
    },
  },
};

export const Types = {
  render: () => (
    <div style={sectionStyle}>
      <InputText type="text" label="名前" placeholder="山田 太郎" />
      <InputText
        type="email"
        label="メールアドレス"
        placeholder="name@example.com"
        hint="半角英数字で入力してください。"
      />
      <InputText type="password" label="パスワード" placeholder="8文字以上" />
      <InputText type="tel" label="電話番号" placeholder="090-1234-5678" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "内容に合うtypeを使うと、スマートフォンで適したキーボードが開きます。\nplaceholderは入力例であり、ラベルの代わりには使いません。",
      },
      source: {
        code: [
          inputCode({ type: "text", label: "名前", placeholder: "山田 太郎" }),
          inputCode({
            type: "email",
            label: "メールアドレス",
            placeholder: "name@example.com",
            hint: "半角英数字で入力してください。",
          }),
          inputCode({
            type: "password",
            label: "パスワード",
            placeholder: "8文字以上",
          }),
          inputCode({
            type: "tel",
            label: "電話番号",
            placeholder: "090-1234-5678",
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
      <InputText label="通常" placeholder="山田 太郎" />
      <InputText label="フォーカス" placeholder="山田 太郎" state="focus" />
      <InputText label="入力済み" defaultValue="山田 太郎" />
      <InputText label="読み取り専用" defaultValue="山田 太郎" readOnly />
      <InputText label="無効" placeholder="山田 太郎" disabled />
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
          inputCode({ label: "通常", placeholder: "山田 太郎" }),
          inputCode({ label: "入力済み", defaultValue: "山田 太郎" }),
          inputCode({
            label: "読み取り専用",
            defaultValue: "山田 太郎",
            readOnly: true,
          }),
          inputCode({ label: "無効", placeholder: "山田 太郎", disabled: true }),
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
      <InputText
        type="email"
        label="メールアドレス"
        placeholder="name@example.com"
        defaultValue="name.example.com"
        required
        hint="半角英数字で入力してください。"
        error="メールアドレスの形式が正しくありません。@を含めて入力してください。"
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
        code: inputCode({
          type: "email",
          label: "メールアドレス",
          placeholder: "name@example.com",
          defaultValue: "name.example.com",
          required: true,
          hint: "半角英数字で入力してください。",
          error:
            "メールアドレスの形式が正しくありません。@を含めて入力してください。",
        }),
        language: "jsx",
      },
    },
  },
};

export const WithIcon = {
  name: "With Icon",
  render: () => (
    <div style={sectionStyle}>
      <InputText
        type="search"
        label="キーワード"
        placeholder="検索する"
        showIcon
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "アイコンは入力内容の補助として添えます。\n装飾のアイコンは読み上げの対象から外します。\nラベルはアイコンがある場合も省略しません。",
      },
      source: {
        code: inputCode({
          type: "search",
          label: "キーワード",
          placeholder: "検索する",
          showIcon: true,
        }),
        language: "jsx",
      },
    },
  },
};
