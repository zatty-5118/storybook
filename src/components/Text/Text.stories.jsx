import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Button } from "../Button/Button.jsx";
import { Text } from "./Text.jsx";
import cssSource from "./Text.module.css?raw";

const componentDescription = [
  "1行の文字を入力するための部品です。",
  "",
  "名前やメールアドレスなど、短い文字を入力するときに使います。長い文章にはテキストエリアを使います。",
  "",
  "ラベルとヒントとエラーメッセージを組み立てて示します。高さはボタンに揃え、入力欄は置かれた幅いっぱいに広がります。",
].join("\n");

const textCode = ({
  label = "名前",
  hint,
  error,
  required = false,
  type,
  placeholder,
  defaultValue,
  disabled = false,
  readOnly = false,
  icon,
  iconPosition,
  showPasswordToggle = false,
} = {}) =>
  [
    "<Text",
    `  label=${JSON.stringify(label)}`,
    hint ? `  hint=${JSON.stringify(hint)}` : null,
    error ? `  error=${JSON.stringify(error)}` : null,
    required ? "  required" : null,
    type ? `  type=${JSON.stringify(type)}` : null,
    placeholder ? `  placeholder=${JSON.stringify(placeholder)}` : null,
    defaultValue ? `  defaultValue=${JSON.stringify(defaultValue)}` : null,
    disabled ? "  disabled" : null,
    readOnly ? "  readOnly" : null,
    icon ? `  icon=${JSON.stringify(icon)}` : null,
    iconPosition ? `  iconPosition=${JSON.stringify(iconPosition)}` : null,
    showPasswordToggle ? "  showPasswordToggle" : null,
    "/>",
  ]
    .filter(Boolean)
    .join("\n");

const meta = {
  title: "Components/Input/Text",
  component: Text,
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
      <Text
        label="名前"
        hint="戸籍に記載された名前を入力してください。"
        placeholder="山田 太郎"
        required
        autoComplete="name"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ラベルとヒントと入力欄の基本形です。\n必須の項目には必須マークを付けます。\nプレースホルダーは入力例だけを示し、ラベルの代わりにはしません。",
      },
      source: {
        code: textCode({
          hint: "戸籍に記載された名前を入力してください。",
          placeholder: "山田 太郎",
          required: true,
        }),
        language: "jsx",
      },
    },
  },
};

export const Types = {
  render: () => (
    <div className="sb-demo-field">
      <div className="sb-demo-section">
        <Text label="テキスト" placeholder="自由に入力できます" />
        <Text
          label="メールアドレス"
          type="email"
          placeholder="name@example.com"
          autoComplete="email"
        />
        <Text
          label="パスワード"
          type="password"
          placeholder="8文字以上"
          autoComplete="current-password"
        />
        <Text
          label="電話番号"
          type="tel"
          placeholder="090-1234-5678"
          autoComplete="tel"
        />
        <Text label="URL" type="url" placeholder="https://example.com/" />
        <Text label="検索" type="search" placeholder="キーワードで探す" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "種類に合わせて、スマホのキーボードと自動補完が変わります。\nメールアドレスや電話番号など、決まった形式のものは種類を指定します。\n見た目は種類によらず同じです。",
      },
      source: {
        code: [
          textCode({ label: "テキスト", placeholder: "自由に入力できます" }),
          textCode({
            label: "メールアドレス",
            type: "email",
            placeholder: "name@example.com",
          }),
          textCode({
            label: "パスワード",
            type: "password",
            placeholder: "8文字以上",
          }),
          textCode({
            label: "電話番号",
            type: "tel",
            placeholder: "090-1234-5678",
          }),
          textCode({
            label: "URL",
            type: "url",
            placeholder: "https://example.com/",
          }),
          textCode({
            label: "検索",
            type: "search",
            placeholder: "キーワードで探す",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-field">
      <div className="sb-demo-section">
        <Text label="通常" placeholder="入力してください" />
        <Text label="ホバー" placeholder="入力してください" state="hover" />
        <Text label="フォーカス" placeholder="入力してください" state="focus" />
        <Text label="入力済み" defaultValue="山田 太郎" />
        <Text label="読み取り専用" defaultValue="山田 太郎" readOnly />
        <Text label="無効" placeholder="入力できません" disabled />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォーカスでは枠の色と外側の光で位置を示します。\n読み取り専用は選択とコピーができますが、書き換えはできません。\n無効は入力もフォーカスも受けません。",
      },
      source: {
        code: [
          textCode({ label: "通常", placeholder: "入力してください" }),
          textCode({ label: "入力済み", defaultValue: "山田 太郎" }),
          textCode({
            label: "読み取り専用",
            defaultValue: "山田 太郎",
            readOnly: true,
          }),
          textCode({
            label: "無効",
            placeholder: "入力できません",
            disabled: true,
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Error = {
  render: () => (
    <div className="sb-demo-field">
      <Text
        label="メールアドレス"
        type="email"
        defaultValue="name.example.com"
        error="メールアドレスの形式が正しくありません。@を含めて入力してください。"
        required
        autoComplete="email"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "エラーでは枠が赤くなり、アイコンとメッセージで理由を示します。\n直し方が分かる文言にします。\n読み上げでも、入力欄と結び付けて伝えます。",
      },
      source: {
        code: textCode({
          label: "メールアドレス",
          type: "email",
          defaultValue: "name.example.com",
          error:
            "メールアドレスの形式が正しくありません。@を含めて入力してください。",
          required: true,
        }),
        language: "jsx",
      },
    },
  },
};

export const WithIcon = {
  render: () => (
    <div className="sb-demo-field">
      <div className="sb-demo-section">
        <Text
          label="検索"
          type="search"
          placeholder="キーワードで探す"
          icon="search"
        />
        <Text
          label="メールアドレス"
          type="email"
          placeholder="name@example.com"
          icon="mail"
          iconPosition="end"
          autoComplete="email"
        />
        <Text
          label="パスワード"
          type="password"
          placeholder="8文字以上"
          showPasswordToggle
          autoComplete="current-password"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "アイコンは入力欄の前にも後ろにも付けられます。\nパスワードは表示と非表示を切り替えるボタンを付けられます。\nアイコンだけに意味を持たせず、ラベルでも伝えます。",
      },
      source: {
        code: [
          textCode({
            label: "検索",
            type: "search",
            placeholder: "キーワードで探す",
            icon: "search",
          }),
          textCode({
            label: "メールアドレス",
            type: "email",
            placeholder: "name@example.com",
            icon: "mail",
            iconPosition: "end",
          }),
          textCode({
            label: "パスワード",
            type: "password",
            placeholder: "8文字以上",
            showPasswordToggle: true,
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-field">
      <div className="sb-demo-section">
        <Text label="名前" placeholder="山田 太郎" required autoComplete="name" />
        <Text
          label="メールアドレス"
          type="email"
          placeholder="name@example.com"
          required
          autoComplete="email"
        />
        <Button label="送信する" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォームではラベルを上、入力欄を下に揃えて並べます。\nプレースホルダーをラベルの代わりにしません。\n送信のような操作はボタンで示します。",
      },
      source: {
        code: [
          textCode({
            label: "名前",
            placeholder: "山田 太郎",
            required: true,
          }),
          textCode({
            label: "メールアドレス",
            type: "email",
            placeholder: "name@example.com",
            required: true,
          }),
          '<Button label="送信する" />',
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
