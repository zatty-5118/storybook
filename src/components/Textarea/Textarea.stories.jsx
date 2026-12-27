import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Button } from "../Button/Button.jsx";
import { Text } from "../Text/Text.jsx";
import { Textarea } from "./Textarea.jsx";
import cssSource from "./Textarea.module.css?raw";

const componentDescription = [
  "複数行の文章を入力するための部品です。",
  "",
  "お問い合わせや感想など、長くなる文章を入力するときに使います。1行で済む入力にはテキストを使います。",
  "",
  "ラベルとヒントとエラーメッセージを組み立てて示します。必須マークはラベルの左に置き、入力欄は置かれた幅いっぱいに広がります。",
].join("\n");

const textareaCode = ({
  label = "お問い合わせ内容",
  hint,
  error,
  required = false,
  placeholder,
  defaultValue,
  rows,
  maxLength,
  disabled = false,
  readOnly = false,
} = {}) =>
  [
    "<Textarea",
    `  label=${JSON.stringify(label)}`,
    hint ? `  hint=${JSON.stringify(hint)}` : null,
    error ? `  error=${JSON.stringify(error)}` : null,
    required ? "  required" : null,
    placeholder ? `  placeholder=${JSON.stringify(placeholder)}` : null,
    defaultValue ? `  defaultValue=${JSON.stringify(defaultValue)}` : null,
    rows ? `  rows={${rows}}` : null,
    maxLength ? `  maxLength={${maxLength}}` : null,
    disabled ? "  disabled" : null,
    readOnly ? "  readOnly" : null,
    "/>",
  ]
    .filter(Boolean)
    .join("\n");

const meta = {
  title: "Components/Input/Textarea",
  component: Textarea,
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
      <Textarea
        label="お問い合わせ内容"
        hint="内容をできるだけ具体的に入力してください。"
        placeholder="お問い合わせの内容を入力してください"
        required
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ラベルとヒントと入力欄の基本形です。\n必須マークはラベルの左に置きます。\n初期は4行の高さで、右下をつまんで縦方向だけ広げられます。",
      },
      source: {
        code: textareaCode({
          hint: "内容をできるだけ具体的に入力してください。",
          placeholder: "お問い合わせの内容を入力してください",
          required: true,
        }),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-field">
      <div className="sb-demo-section">
        <Textarea label="通常" placeholder="入力してください" rows={3} />
        <Textarea
          label="ホバー"
          placeholder="入力してください"
          rows={3}
          state="hover"
        />
        <Textarea
          label="フォーカス"
          placeholder="入力してください"
          rows={3}
          state="focus"
        />
        <Textarea
          label="入力済み"
          defaultValue={"先日注文した商品について質問があります。\n配送状況を教えてください。"}
          rows={4}
        />
        <Textarea
          label="読み取り専用"
          defaultValue={"先日注文した商品について質問があります。\n配送状況を教えてください。"}
          rows={4}
          readOnly
        />
        <Textarea label="無効" placeholder="入力できません" rows={3} disabled />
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
          textareaCode({ label: "通常", placeholder: "入力してください", rows: 3 }),
          textareaCode({
            label: "入力済み",
            defaultValue:
              "先日注文した商品について質問があります。配送状況を教えてください。",
            rows: 3,
          }),
          textareaCode({
            label: "読み取り専用",
            defaultValue:
              "先日注文した商品について質問があります。配送状況を教えてください。",
            rows: 3,
            readOnly: true,
          }),
          textareaCode({
            label: "無効",
            placeholder: "入力できません",
            rows: 3,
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
      <Textarea
        label="お問い合わせ内容"
        error="お問い合わせ内容を入力してください。"
        required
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
        code: textareaCode({
          error: "お問い合わせ内容を入力してください。",
          required: true,
        }),
        language: "jsx",
      },
    },
  },
};

export const CharacterCount = {
  render: () => (
    <div className="sb-demo-field">
      <Textarea
        label="感想"
        hint="100文字以内で入力してください。"
        placeholder="感想を入力してください"
        maxLength={100}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "上限を指定すると、右下に現在の文字数と上限を示します。\n上限の9割を超えると色が変わり、上限に達すると赤くなります。\n上限を超える入力はできません。",
      },
      source: {
        code: textareaCode({
          label: "感想",
          hint: "100文字以内で入力してください。",
          placeholder: "感想を入力してください",
          maxLength: 100,
        }),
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
        <Textarea
          label="お問い合わせ内容"
          placeholder="お問い合わせの内容を入力してください"
          required
        />
        <Button label="送信する" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "短い入力にはテキスト、長くなる文章にはテキストエリアを使います。\nラベルを上、入力欄を下に揃えて並べます。\n送信のような操作はボタンで示します。",
      },
      source: {
        code: [
          '<Text label="名前" placeholder="山田 太郎" required />',
          textareaCode({
            placeholder: "お問い合わせの内容を入力してください",
            required: true,
          }),
          '<Button label="送信する" />',
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
