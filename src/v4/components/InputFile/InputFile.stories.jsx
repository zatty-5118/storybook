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
import { InputFile } from "./InputFile.jsx";
import cssText from "./InputFile.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "ファイルを選ぶための部品です。",
  "ラベルは選択ボタンの上に置き、常に見える形にします。",
  "",
  "選択ボタンは高さ44px以上にし、押せる範囲を確保します。",
  "選択したファイル名は、ボタンの近くに文字で表示します。",
  "未選択のときは、未選択であることを文字で示します。",
  "受け付ける形式や容量の上限は、補足として下に置きます。",
  "",
  "必須は色だけでなく「必須」の文字でも示します。",
  "エラーは選択ボタンの近くに置き、理由と直し方を示します。",
  "エラー時はaria-invalidとaria-describedbyで入力欄と結び付けます。",
  "ドラッグアンドドロップは、別のパターンとして扱います。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const fileCode = ({
  label = "添付ファイル",
  accept = "",
  multiple = false,
  buttonLabel = "ファイルを選択",
  required = false,
  disabled = false,
  hint = "",
  error = "",
} = {}) =>
  [
    "<InputFile",
    `  label=${JSON.stringify(label)}`,
    `  accept=${JSON.stringify(accept)}`,
    `  multiple={${multiple}}`,
    `  buttonLabel=${JSON.stringify(buttonLabel)}`,
    `  required={${required}}`,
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
  title: "Components/Input/File",
  component: InputFile,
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
      description: "選択ボタンの上に置くラベルです。",
    },
    accept: {
      control: "text",
      description: "受け付けるファイル形式です。空の場合は制限しません。",
    },
    multiple: {
      control: "boolean",
      description: "複数のファイルを一度に選択できます。",
    },
    buttonLabel: {
      control: "text",
      description: "選択ボタンに表示する文字です。",
    },
    required: {
      control: "boolean",
      description: "必須の入力です。",
    },
    disabled: {
      control: "boolean",
      description: "選択できない状態です。",
    },
    hint: {
      control: "text",
      description: "形式や容量の上限を示す補足です。",
    },
    error: {
      control: "text",
      description: "理由と直し方を示すエラーメッセージです。",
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
    label: "添付ファイル",
    accept: "",
    multiple: false,
    buttonLabel: "ファイルを選択",
    required: false,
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
          "Controlsでラベルと形式と状態を切り替えて確認します。\nShow codeはControlsの値に連動します。\nファイルを選ぶと、選択したファイル名が表示されます。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => fileCode(storyContext.args),
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <InputFile label="通常" />
      <InputFile label="無効" disabled />
      <InputFile
        label="補足あり"
        accept=".pdf,.png,.jpg"
        hint="PDF、PNG、JPG形式のファイルを選択できます。1ファイルあたり10MBまでです。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォーカスの輪郭は、選択ボタンに表示します。\n無効はファイルを選択できません。\n受け付ける形式と容量の上限は、選ぶ前に補足で示します。",
      },
      source: {
        code: [
          fileCode({ label: "通常" }),
          fileCode({ label: "無効", disabled: true }),
          fileCode({
            label: "補足あり",
            accept: ".pdf,.png,.jpg",
            hint: "PDF、PNG、JPG形式のファイルを選択できます。1ファイルあたり10MBまでです。",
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
      <InputFile
        label="添付ファイル"
        accept=".pdf"
        required
        hint="PDF形式のファイルを選択できます。"
        error="ファイルが選択されていません。ファイルを選択してください。"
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
        code: fileCode({
          label: "添付ファイル",
          accept: ".pdf",
          required: true,
          hint: "PDF形式のファイルを選択できます。",
          error:
            "ファイルが選択されていません。ファイルを選択してください。",
        }),
        language: "jsx",
      },
    },
  },
};

export const Multiple = {
  render: () => (
    <div style={sectionStyle}>
      <InputFile
        label="画像ファイル"
        accept="image/*"
        multiple
        buttonLabel="画像を選択"
        hint="画像ファイルを選択できます。複数選択できます。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "複数のファイルを一度に選択できます。\n選択したファイル名は、すべて文字で表示します。\nドラッグアンドドロップは、別のパターンとして扱います。",
      },
      source: {
        code: fileCode({
          label: "画像ファイル",
          accept: "image/*",
          multiple: true,
          buttonLabel: "画像を選択",
          hint: "画像ファイルを選択できます。複数選択できます。",
        }),
        language: "jsx",
      },
    },
  },
};
