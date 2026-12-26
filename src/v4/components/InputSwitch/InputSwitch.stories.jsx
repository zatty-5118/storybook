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
import { InputSwitch } from "./InputSwitch.jsx";
import cssText from "./InputSwitch.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "設定のオンとオフを切り替えるための部品です。",
  "切り替えるとすぐに反映される設定に使います。",
  "",
  "送信や保存の確定が必要な選択には、チェックボックスやラジオボタンを使います。",
  "状態は色だけでなく、つまみの位置でも示します。",
  "行の高さは44px以上にし、土台は52px×32pxにします。",
  "",
  "ラベルの下に説明を置くと、切り替えた結果が分かります。",
  "必須は色だけでなく「必須」の文字でも示します。",
  "",
  "エラーはスイッチの近くに置き、理由と直し方を示します。",
  "エラー時はaria-invalidとaria-describedbyでスイッチと結び付けます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const switchCode = ({
  label = "お知らせを受け取る",
  description = "",
  defaultChecked = false,
  disabled = false,
  required = false,
  error = "",
} = {}) =>
  [
    "<InputSwitch",
    `  label=${JSON.stringify(label)}`,
    `  description=${JSON.stringify(description)}`,
    `  defaultChecked={${defaultChecked}}`,
    `  disabled={${disabled}}`,
    `  required={${required}}`,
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
  title: "Components/Input/Switch",
  component: InputSwitch,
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
      description: "切り替える設定の名前です。",
    },
    description: {
      control: "text",
      description: "ラベルの下に置く説明です。",
    },
    defaultChecked: {
      control: "boolean",
      description: "最初からオンになっている状態です。",
    },
    disabled: {
      control: "boolean",
      description: "切り替えられない状態です。",
    },
    required: {
      control: "boolean",
      description: "オンにする必要がある設定です。",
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
    label: "お知らせを受け取る",
    description: "",
    defaultChecked: false,
    disabled: false,
    required: false,
    error: "",
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsでラベルと説明と状態を切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => switchCode(storyContext.args),
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <InputSwitch label="オフ" />
      <InputSwitch label="オン" defaultChecked />
      <InputSwitch label="無効（オフ）" disabled />
      <InputSwitch label="無効（オン）" defaultChecked disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "オンとオフは色だけでなく、つまみの位置でも示します。\n無効な状態では切り替えられず、色も薄くします。",
      },
      source: {
        code: [
          switchCode({ label: "オフ" }),
          switchCode({ label: "オン", defaultChecked: true }),
          switchCode({ label: "無効（オフ）", disabled: true }),
          switchCode({
            label: "無効（オン）",
            defaultChecked: true,
            disabled: true,
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const WithDescription = {
  name: "With Description",
  render: () => (
    <div style={sectionStyle}>
      <InputSwitch
        label="メール通知"
        description="新しいお知らせをメールで受け取ります。"
        defaultChecked
      />
      <InputSwitch
        label="プッシュ通知"
        description="新しいお知らせを端末の通知で受け取ります。"
      />
      <InputSwitch
        label="週次レポート"
        description="1週間のまとめを毎週月曜日に受け取ります。"
        defaultChecked
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "説明には、オンにした結果を短く書きます。\n設定を並べる場合は、ラベルとスイッチの位置をそろえます。",
      },
      source: {
        code: [
          switchCode({
            label: "メール通知",
            description: "新しいお知らせをメールで受け取ります。",
            defaultChecked: true,
          }),
          switchCode({
            label: "プッシュ通知",
            description: "新しいお知らせを端末の通知で受け取ります。",
          }),
          switchCode({
            label: "週次レポート",
            description: "1週間のまとめを毎週月曜日に受け取ります。",
            defaultChecked: true,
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
      <InputSwitch
        label="重要なお知らせ"
        description="利用に必要なお知らせを受け取ります。"
        required
        error="重要なお知らせがオフになっています。オンにしてください。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "エラーは色だけでなく、理由と直し方の文字でも示します。\n必須は「必須」の文字で示します。\nスイッチにはaria-invalidを付け、説明とエラーはaria-describedbyで結び付けます。",
      },
      source: {
        code: switchCode({
          label: "重要なお知らせ",
          description: "利用に必要なお知らせを受け取ります。",
          required: true,
          error: "重要なお知らせがオフになっています。オンにしてください。",
        }),
        language: "jsx",
      },
    },
  },
};
