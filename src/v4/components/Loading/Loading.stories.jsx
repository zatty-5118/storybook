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
import { Loading } from "./Loading.jsx";
import cssText from "./Loading.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "内容の読み込みや処理の待ち時間を示すための部品です。",
  "待ち時間が短い処理では、表示がちらつかないように遅れて出すか、表示自体を省きます。",
  "",
  "進み具合が分からない短い待ちには、Spinnerを使います。",
  "表示される内容の形が決まっている場合は、Skeletonで場所と形を先に示します。",
  "進み具合が数値で分かる場合は、Progressで割合を示します。",
  "",
  "何を待っているのかを、labelの文字でも示します。",
  "進み具合は色や動きだけでなく、割合の文字でも示します。",
  "読み上げではroleとaria-liveで状態を伝え、Progressではaria-valuenowで割合を伝えます。",
  "Skeletonの図形自体は読み上げの対象にしません。",
  "",
  "動きを減らす設定では、Spinnerをゆっくりにし、Skeletonと進み具合の分からないProgressの動きを止めます。",
  "待ち時間が長くなる場合は、止まっているように見せないために、進み具合や理由の案内を添えます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const loadingCode = ({
  variant = "spinner",
  label = "読み込んでいます",
  description = "少しお待ちください。",
  size = "md",
  layout = "card",
  value = 65,
  indeterminate = false,
  showLabel = true,
  showValue = true,
  tone = "primary",
  align = "center",
} = {}) =>
  [
    "<Loading",
    `  variant=${JSON.stringify(variant)}`,
    `  label=${JSON.stringify(label)}`,
    `  description=${JSON.stringify(description)}`,
    `  size=${JSON.stringify(size)}`,
    `  layout=${JSON.stringify(layout)}`,
    `  value={${Number(value) || 0}}`,
    `  indeterminate={${indeterminate}}`,
    `  showLabel={${showLabel}}`,
    `  showValue={${showValue}}`,
    `  tone=${JSON.stringify(tone)}`,
    `  align=${JSON.stringify(align)}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  alignItems: "center",
  display: "flex",
  flexDirection: "column",
  fontFamily: sansFamily,
  gap: "40px",
};

const meta = {
  title: "Components/Loading",
  component: Loading,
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
    variant: {
      control: "select",
      options: ["spinner", "skeleton", "progress"],
      description: "待ち時間の示し方です。",
    },
    label: {
      control: "text",
      description: "何を待っているのかを示す文言です。",
    },
    description: {
      control: "text",
      description: "待ち時間に添える補足です。空文字では表示しません。",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "SpinnerとSkeletonとProgressの大きさです。",
    },
    layout: {
      control: "select",
      options: ["card", "list", "text"],
      description: "Skeletonで先に示す内容の形です。",
    },
    value: {
      control: { type: "range", min: 0, max: 100, step: 1 },
      description: "Progressの進み具合を0から100で示します。",
    },
    indeterminate: {
      control: "boolean",
      description: "Progressの進み具合が分からない状態にするかどうかです。",
    },
    showLabel: {
      control: "boolean",
      description: "文言を画面に表示するかどうかです。読み上げには残します。",
    },
    showValue: {
      control: "boolean",
      description: "Progressの割合を文字で表示するかどうかです。",
    },
    tone: {
      control: "select",
      options: ["primary", "neutral"],
      description: "SpinnerとProgressの色の強さです。",
    },
    align: {
      control: "select",
      options: ["center", "left"],
      description: "文言と図形の寄せ方です。",
    },
  },
  args: {
    variant: "spinner",
    label: "読み込んでいます",
    description: "少しお待ちください。",
    size: "md",
    layout: "card",
    value: 65,
    indeterminate: false,
    showLabel: true,
    showValue: true,
    tone: "primary",
    align: "center",
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで示し方と大きさと進み具合を切り替えて確認します。\nProgressでは、valueを動かすと割合の文字と帯の長さが連動します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => loadingCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Loading />
      <Loading
        variant="skeleton"
        label="お知らせを読み込んでいます"
        description=""
        align="left"
      />
      <Loading
        variant="progress"
        label="ファイルを送信しています"
        description="終わるまで画面を閉じないでください。"
        value={65}
        align="left"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "進み具合が分からない短い待ちには、Spinnerを使います。\n表示される内容の形が決まっている場合は、Skeletonで場所と形を先に示します。\n進み具合が数値で分かる場合は、Progressで割合を示します。",
      },
      source: {
        code: [
          loadingCode(),
          loadingCode({
            variant: "skeleton",
            label: "お知らせを読み込んでいます",
            description: "",
            align: "left",
          }),
          loadingCode({
            variant: "progress",
            label: "ファイルを送信しています",
            description: "終わるまで画面を閉じないでください。",
            value: 65,
            align: "left",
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
      <Loading
        variant="progress"
        label="処理しています"
        description="終わるまで少しお待ちください。"
        indeterminate
        showValue={false}
        align="left"
      />
      <Loading
        variant="progress"
        label="送信が完了しました"
        description=""
        value={100}
        align="left"
      />
      <Loading
        label="保存しています"
        description=""
        size="sm"
        showLabel={false}
        align="left"
      />
      <Loading
        variant="skeleton"
        label="記事を読み込んでいます"
        description=""
        layout="text"
        align="left"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "進み具合が分からない場合は、割合を出さずに処理中であることを示します。\n完了した場合は、割合だけでなく完了したことを文字で示します。\n文言を画面に出さない場合も、読み上げには何を待っているのかを残します。",
      },
      source: {
        code: [
          loadingCode({
            variant: "progress",
            label: "処理しています",
            description: "終わるまで少しお待ちください。",
            indeterminate: true,
            showValue: false,
            align: "left",
          }),
          loadingCode({
            variant: "progress",
            label: "送信が完了しました",
            description: "",
            value: 100,
            align: "left",
          }),
          loadingCode({
            label: "保存しています",
            description: "",
            size: "sm",
            showLabel: false,
            align: "left",
          }),
          loadingCode({
            variant: "skeleton",
            label: "記事を読み込んでいます",
            description: "",
            layout: "text",
            align: "left",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div style={sectionStyle}>
      <Loading
        variant="skeleton"
        label="お知らせを読み込んでいます"
        description=""
        layout="list"
        align="left"
      />
      <Loading
        variant="progress"
        label="写真を送信しています"
        description="sample.jpgを送信しています。"
        value={42}
        align="left"
      />
      <Loading
        label="保存しています"
        description=""
        size="sm"
        tone="neutral"
        align="left"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "一覧や記事の読み込みでは、Skeletonで表示される形を先に示します。\n送信や変換のように進み具合が分かる処理では、Progressで割合を示します。\n保存のような短い処理では、小さいSpinnerと文言で示します。",
      },
      source: {
        code: [
          loadingCode({
            variant: "skeleton",
            label: "お知らせを読み込んでいます",
            description: "",
            layout: "list",
            align: "left",
          }),
          loadingCode({
            variant: "progress",
            label: "写真を送信しています",
            description: "sample.jpgを送信しています。",
            value: 42,
            align: "left",
          }),
          loadingCode({
            label: "保存しています",
            description: "",
            size: "sm",
            tone: "neutral",
            align: "left",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
