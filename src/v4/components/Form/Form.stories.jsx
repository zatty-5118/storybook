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
import { Form } from "./Form.jsx";
import styles from "./Form.module.css";
import cssSource from "./Form.module.css?raw";

const emptyField = {
  id: "",
  name: "",
  label: "",
  type: "text",
  placeholder: "",
  defaultValue: "",
  required: false,
  hint: "",
  error: "",
  disabled: false,
  autoComplete: "",
  minLength: 0,
  pattern: "",
  patternMessage: "",
  rows: 4,
  options: [],
};


const defaultFields = [
  {
    ...emptyField,
    id: "name",
    name: "name",
    label: "名前",
    type: "text",
    placeholder: "山田 太郎",
    required: true,
    autoComplete: "name",
  },
  {
    ...emptyField,
    id: "email",
    name: "email",
    label: "メールアドレス",
    type: "email",
    placeholder: "name@example.com",
    required: true,
    hint: "半角英数字で入力してください。",
    autoComplete: "email",
  },
  {
    ...emptyField,
    id: "message",
    name: "message",
    label: "お問い合わせ内容",
    type: "textarea",
    placeholder: "内容を入力してください。",
    required: true,
    hint: "10文字以上で入力してください。",
    minLength: 10,
    rows: 5,
  },
];

const componentDescription = [
  "ラベルと入力欄と補足とエラーを組み立て、送信までを受け持つ部品です。",
  "",
  "お問い合わせや申し込みや設定の変更など、複数の入力をまとめて送る場面に使います。",
  "",
  "ラベルを入力欄の上に置き、必須、補足、エラーは文字でも示します。送信の操作は一番左に置き、結果も文字で示します。",
  "",
  "何を入力し、どこを直せばよいかをその場で分かるようにし、送信まで迷わせないためです。",
].join("\n");

const fieldCode = (field) => {
  const merged = { ...emptyField, ...field };
  const options = (merged.options || [])
    .map(
      (option) =>
        `{ value: ${JSON.stringify(option.value || "")}, label: ${JSON.stringify(option.label || "")} }`,
    )
    .join(", ");
  return `    { id: ${JSON.stringify(merged.id)}, name: ${JSON.stringify(merged.name)}, label: ${JSON.stringify(merged.label)}, type: ${JSON.stringify(merged.type)}, placeholder: ${JSON.stringify(merged.placeholder)}, defaultValue: ${JSON.stringify(merged.defaultValue)}, required: ${Boolean(merged.required)}, hint: ${JSON.stringify(merged.hint)}, error: ${JSON.stringify(merged.error)}, disabled: ${Boolean(merged.disabled)}, autoComplete: ${JSON.stringify(merged.autoComplete)}, minLength: ${Number(merged.minLength) || 0}, pattern: ${JSON.stringify(merged.pattern)}, patternMessage: ${JSON.stringify(merged.patternMessage)}, rows: ${Number(merged.rows) || 4}, options: [${options}] },`;
};

const formCode = ({
  title = "お問い合わせ",
  description = "内容を入力して送信してください。",
  fields = defaultFields,
  submitLabel = "送信する",
  secondaryLabel = "入力を消す",
  variant = "plain",
  showRequiredNote = true,
  successMessage = "送信しました。内容を確認して連絡します。",
  defaultSuccess = false,
  disabled = false,
} = {}) =>
  [
    "<Form",
    `  title=${JSON.stringify(title)}`,
    `  description=${JSON.stringify(description)}`,
    "  fields={[",
    ...fields.map(fieldCode),
    "  ]}",
    `  submitLabel=${JSON.stringify(submitLabel)}`,
    `  secondaryLabel=${JSON.stringify(secondaryLabel)}`,
    `  variant=${JSON.stringify(variant)}`,
    `  showRequiredNote={${showRequiredNote}}`,
    `  successMessage=${JSON.stringify(successMessage)}`,
    `  defaultSuccess={${defaultSuccess}}`,
    `  disabled={${disabled}}`,
    "/>",
  ].join("\n");


const meta = {
  title: "Components/Form",
  component: Form,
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
          <Source code={cssSource} language="css" />
        </>
      ),
    },
  },
  argTypes: {
    title: {
      control: "text",
      description: "フォームの見出しです。",
    },
    description: {
      control: "text",
      description: "入力の目的や進め方を示す説明です。",
    },
    fields: {
      control: "object",
      description:
        "入力項目の配列です。idとnameとlabelとtypeとplaceholderとdefaultValueとrequiredとhintとerrorとdisabledとautoCompleteとminLengthとpatternとpatternMessageとrowsとoptionsを指定します。",
    },
    submitLabel: {
      control: "text",
      description: "一番左に置く送信ボタンの文言です。",
    },
    secondaryLabel: {
      control: "text",
      description: "入力を消すボタンの文言です。空文字では表示しません。",
    },
    variant: {
      control: "select",
      options: ["plain", "card"],
      description: "枠で囲むかどうかです。",
    },
    showRequiredNote: {
      control: "boolean",
      description: "必須項目の案内を表示するかどうかです。",
    },
    successMessage: {
      control: "text",
      description: "送信できた時に表示する文言です。",
    },
    defaultSuccess: {
      control: "boolean",
      description: "最初から送信できた状態を表示するかどうかです。",
    },
    disabled: {
      control: "boolean",
      description: "フォーム全体を操作できない状態にするかどうかです。",
    },
  },
  args: {
    title: "お問い合わせ",
    description: "内容を入力して送信してください。",
    fields: defaultFields,
    submitLabel: "送信する",
    secondaryLabel: "入力を消す",
    variant: "plain",
    showRequiredNote: true,
    successMessage: "送信しました。内容を確認して連絡します。",
    defaultSuccess: false,
    disabled: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで見出しと入力項目とボタンを切り替えて確認します。\n空のまま送信すると、誤りのまとめと項目ごとの理由が表示されます。\n正しく入力して送信すると、送信できたことが表示されます。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => formCode(storyContext.args),
      },
    },
  },
};

const applicationFields = [
  {
    ...emptyField,
    id: "category",
    name: "category",
    label: "申し込みの種類",
    type: "select",
    placeholder: "選択してください",
    required: true,
    options: [
      { value: "event", label: "イベント" },
      { value: "seminar", label: "セミナー" },
      { value: "other", label: "その他" },
    ],
  },
  {
    ...emptyField,
    id: "tel",
    name: "tel",
    label: "電話番号",
    type: "tel",
    placeholder: "090-1234-5678",
    hint: "数字とハイフンで入力してください。",
    autoComplete: "tel",
    pattern: "^[0-9-]+$",
    patternMessage:
      "電話番号の形式が正しくありません。数字とハイフンで入力してください。",
  },
  {
    ...emptyField,
    id: "agree",
    name: "agree",
    label: "利用条件に同意する",
    type: "checkbox",
    defaultValue: false,
    required: true,
  },
];

export const Variants = {
  render: () => (
    <div className={styles["c-form-demo__section"]}>
      <Form />
      <Form
        title="申し込み"
        description="種類を選んで申し込んでください。"
        fields={applicationFields}
        submitLabel="申し込む"
        secondaryLabel=""
        variant="card"
        successMessage="申し込みを受け付けました。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "枠のない形を基本にします。\nまとまりを強く示したい時だけ、枠で囲む形を使います。\n選択とチェックボックスも、fieldsのtypeで切り替えます。",
      },
      source: {
        code: [
          formCode(),
          formCode({
            title: "申し込み",
            description: "種類を選んで申し込んでください。",
            fields: applicationFields,
            submitLabel: "申し込む",
            secondaryLabel: "",
            variant: "card",
            successMessage: "申し込みを受け付けました。",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

const errorFields = defaultFields.map((field) =>
  field.id === "email"
    ? {
        ...field,
        defaultValue: "name.example.com",
        error:
          "メールアドレスの形式が正しくありません。@を含めて入力してください。",
      }
    : field.id === "name"
      ? { ...field, defaultValue: "山田 太郎" }
      : {
          ...field,
          defaultValue: "短い",
          error: "お問い合わせ内容は10文字以上で入力してください。",
        },
);

export const States = {
  render: () => (
    <div className={styles["c-form-demo__section"]}>
      <Form fields={errorFields} variant="card" />
      <Form
        fields={defaultFields.map((field) => ({
          ...field,
          defaultValue:
            field.id === "name"
              ? "山田 太郎"
              : field.id === "email"
                ? "name@example.com"
                : "内容について教えてください。",
        }))}
        defaultSuccess
      />
      <Form title="送信中" description="" disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "誤りは色だけでなく、理由と直し方の文字でも示します。\n誤りのまとめから、各項目へ移動できます。\n送信中など操作できない間は、入力とボタンを止めます。",
      },
      source: {
        code: [
          formCode({ fields: errorFields, variant: "card" }),
          formCode({
            fields: defaultFields.map((field) => ({
              ...field,
              defaultValue:
                field.id === "name"
                  ? "山田 太郎"
                  : field.id === "email"
                    ? "name@example.com"
                    : "内容について教えてください。",
            })),
            defaultSuccess: true,
          }),
          formCode({ title: "送信中", description: "", disabled: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

const contactFields = [
  {
    ...emptyField,
    id: "company",
    name: "company",
    label: "会社名",
    type: "text",
    placeholder: "株式会社サンプル",
    autoComplete: "organization",
  },
  ...defaultFields,
  {
    ...emptyField,
    id: "password",
    name: "password",
    label: "パスワード",
    type: "password",
    placeholder: "8文字以上",
    required: true,
    hint: "8文字以上で入力してください。",
    autoComplete: "new-password",
    minLength: 8,
  },
];

export const Usage = {
  render: () => (
    <div className={styles["c-form-demo__section"]}>
      <Form
        title="アカウント登録"
        description="登録に必要な内容を入力してください。"
        fields={contactFields}
        submitLabel="登録する"
        secondaryLabel="入力を消す"
        variant="card"
        successMessage="登録しました。確認メールを送信しました。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "登録や申し込みのように、複数の項目をまとめて送信する内容に使います。\n任意の項目は、必須の項目より前に置いても「必須」の文字で区別できます。\n送信ボタンは一番左に置きます。",
      },
      source: {
        code: formCode({
          title: "アカウント登録",
          description: "登録に必要な内容を入力してください。",
          fields: contactFields,
          submitLabel: "登録する",
          secondaryLabel: "入力を消す",
          variant: "card",
          successMessage: "登録しました。確認メールを送信しました。",
        }),
        language: "jsx",
      },
    },
  },
};
