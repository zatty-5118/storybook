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
import { FileField } from "./File.jsx";
import cssSource from "./File.module.css?raw";

const componentDescription = [
  "ファイルを選んで送るための入力欄です。",
  "",
  "画像や書類など、ファイルそのものを渡すときに使います。",
  "",
  "破線の枠にファイルを落としても、ボタンから選んでも使えます。選んだファイルは名前と容量を一覧で示し、取り消せます。",
].join("\n");

const meta = {
  title: "Components/Input/File",
  component: FileField,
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
      <FileField
        label="添付ファイル"
        hint="PDFか画像、10MBまで選べます。"
        accept=".pdf,image/*"
        required
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "破線の枠とボタンを組み立てた基本形です。\n必須マークはラベルの左に置きます。\n枠にファイルを落としても、ボタンから選んでも使えます。",
      },
      source: {
        code: [
          "<FileField",
          '  label="添付ファイル"',
          '  hint="PDFか画像、10MBまで選べます。"',
          '  accept=".pdf,image/*"',
          "  required",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Selected = {
  render: () => (
    <div className="sb-demo-field">
      <FileField
        label="添付ファイル"
        hint="PDFか画像、10MBまで選べます。"
        accept=".pdf,image/*"
        defaultFiles={[{ name: "見積書.pdf", size: 245760 }]}
        required
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選んだファイルは、名前と容量を一覧で示します。\n右のボタンで取り消せます。\n選び直すと、前のファイルと入れ替わります。",
      },
      source: {
        code: [
          "<FileField",
          '  label="添付ファイル"',
          '  accept=".pdf,image/*"',
          "  required",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Multiple = {
  render: () => (
    <div className="sb-demo-field">
      <FileField
        label="写真"
        hint="画像を5枚まで選べます。"
        accept="image/*"
        multiple
        defaultFiles={[
          { name: "店内.jpg", size: 1258291 },
          { name: "メニュー.jpg", size: 860160 },
          { name: "外観.jpg", size: 1048576 },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "複数選べる形です。\n選んだ順に一覧へ並び、1つずつ取り消せます。\n枚数の上限はヒントに書いておきます。",
      },
      source: {
        code: [
          "<FileField",
          '  label="写真"',
          '  hint="画像を5枚まで選べます。"',
          '  accept="image/*"',
          "  multiple",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-field">
      <div className="sb-demo-section">
        <FileField label="通常" />
        <FileField label="ホバー" state="hover" />
        <FileField label="フォーカス" state="focus" />
        <FileField label="ドラッグ中" state="dragging" />
        <FileField label="無効" disabled />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ドラッグ中は枠と背景の色を変えて、落とせる場所だと示します。\nフォーカスでは枠の色と周りの光で位置を示します。\n無効は選ぶことも落とすこともできません。",
      },
      source: {
        code: ['<FileField label="通常" />', '<FileField label="無効" disabled />'].join(
          "\n",
        ),
        language: "jsx",
      },
    },
  },
};

export const Error = {
  render: () => (
    <div className="sb-demo-field">
      <FileField
        label="添付ファイル"
        hint="PDFか画像、10MBまで選べます。"
        accept=".pdf,image/*"
        error="容量が10MBを超えています。10MB以下のファイルを選んでください。"
        required
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "形式や容量が合わないときのエラーです。\nアイコンとメッセージで、直し方が分かるように示します。\n選べる形式と容量の上限は、ヒントにも書いておきます。",
      },
      source: {
        code: [
          "<FileField",
          '  label="添付ファイル"',
          '  hint="PDFか画像、10MBまで選べます。"',
          '  error="容量が10MBを超えています。10MB以下のファイルを選んでください。"',
          "  required",
          "/>",
        ].join("\n"),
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
        <FileField
          label="プロフィール画像"
          hint="画像、5MBまで選べます。"
          accept="image/*"
        />
        <Button label="保存する" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "プロフィール画像の変更のように、フォームの中で使います。\n名前のような文字はテキスト入力が合います。\n保存のような操作はボタンで示します。",
      },
      source: {
        code: [
          '<Text label="名前" placeholder="山田 太郎" required />',
          "<FileField",
          '  label="プロフィール画像"',
          '  hint="画像、5MBまで選べます。"',
          '  accept="image/*"',
          "/>",
          '<Button label="保存する" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
