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
import { Toast } from "./Toast.jsx";
import cssText from "./Toast.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "操作の結果を、画面の端に短い通知として示す部品です。",
  "保存や送信が終わったことなど、すぐに知らせたい結果に使います。",
  "",
  "種類はvariantで、情報と成功と警告とエラーから選びます。",
  "色だけに頼らず、アイコンと文言でも内容を伝えます。",
  "表示する位置は、placementで四隅から選びます。",
  "一定時間で閉じますが、マウスを重ねている間とフォーカスを受けている間は閉じません。",
  "閉じるボタンでも閉じられます。",
  "表示と消去は端からの短い滑り込みで示し、動きを減らす設定では即時に切り替えます。",
  "押せる範囲は44px以上にします。",
  "",
  "入力の直し方など、読み返しが必要な内容はトーストだけに置きません。",
  "重要なエラーは、ページの中にも示します。",
  "一度に多くの通知を重ねません。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と影と速さは、Foundationsのトークンを参照します。",
].join("\n");

const toastCode = ({
  title = "保存しました",
  message = "入力した内容を保存しました。",
  triggerLabel = "通知を表示",
  actionLabel = "",
  variant = "success",
  placement = "bottom-right",
  duration = 5000,
  defaultOpen = false,
  showCloseButton = true,
} = {}) =>
  [
    "<Toast",
    `  title=${JSON.stringify(title)}`,
    `  message=${JSON.stringify(message)}`,
    `  triggerLabel=${JSON.stringify(triggerLabel)}`,
    `  actionLabel=${JSON.stringify(actionLabel)}`,
    `  variant=${JSON.stringify(variant)}`,
    `  placement=${JSON.stringify(placement)}`,
    `  duration={${duration}}`,
    `  defaultOpen={${defaultOpen}}`,
    `  showCloseButton={${showCloseButton}}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "flex",
  flexDirection: "column",
  fontFamily: sansFamily,
  gap: "32px",
};

/* Storybook preview only: the component itself carries no demo box,
 * so the height that shows the panel area lives here. */
const demoStyle = {
  minHeight: "220px",
  width: "min(640px, 90vw)",
};

const DemoToast = (props) => (
  <div style={demoStyle}>
    <Toast {...props} />
  </div>
);

const meta = {
  title: "Components/Toast",
  component: Toast,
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
    title: { control: "text", description: "通知の見出しです。" },
    message: { control: "text", description: "通知の本文です。" },
    triggerLabel: { control: "text", description: "通知を表示するボタンの文言です。" },
    actionLabel: {
      control: "text",
      description: "通知の中の操作の文言です。空にすると表示しません。",
    },
    variant: {
      control: "select",
      options: ["info", "success", "warning", "error"],
      description: "通知の種類です。",
    },
    placement: {
      control: "select",
      options: ["bottom-right", "bottom-left", "top-right", "top-left"],
      description: "表示する位置です。",
    },
    duration: {
      control: { type: "number", min: 0, step: 1000 },
      description: "自動で閉じるまでの時間です。0にすると自動で閉じません。",
    },
    defaultOpen: {
      control: "boolean",
      description: "最初から表示している状態です。",
    },
    showCloseButton: {
      control: "boolean",
      description: "閉じるボタンを表示するかどうかです。",
    },
  },
  args: {
    title: "保存しました",
    message: "入力した内容を保存しました。",
    triggerLabel: "通知を表示",
    actionLabel: "",
    variant: "success",
    placement: "bottom-right",
    duration: 5000,
    defaultOpen: false,
    showCloseButton: true,
  },
};

export default meta;

export const Default = {
  render: (args) => <DemoToast {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで文言と種類と表示する位置を切り替えて確認します。\nボタンを押すと通知を表示します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => toastCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <DemoToast
        title="新しいお知らせがあります"
        message="内容を確認してください。"
        triggerLabel="情報の通知を表示"
        variant="info"
      />
      <DemoToast triggerLabel="成功の通知を表示" variant="success" />
      <DemoToast
        title="入力内容を確認してください"
        message="未入力の項目があります。"
        triggerLabel="警告の通知を表示"
        variant="warning"
      />
      <DemoToast
        title="保存できませんでした"
        message="時間をおいて、もう一度お試しください。"
        triggerLabel="エラーの通知を表示"
        variant="error"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "種類は、情報と成功と警告とエラーから選びます。\n色だけに頼らず、アイコンと文言でも内容を伝えます。\n重要なエラーは、ページの中にも示します。",
      },
      source: {
        code: [
          toastCode({
            title: "新しいお知らせがあります",
            message: "内容を確認してください。",
            triggerLabel: "情報の通知を表示",
            variant: "info",
          }),
          toastCode({ triggerLabel: "成功の通知を表示", variant: "success" }),
          toastCode({
            title: "入力内容を確認してください",
            message: "未入力の項目があります。",
            triggerLabel: "警告の通知を表示",
            variant: "warning",
          }),
          toastCode({
            title: "保存できませんでした",
            message: "時間をおいて、もう一度お試しください。",
            triggerLabel: "エラーの通知を表示",
            variant: "error",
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
      <DemoToast triggerLabel="最初から表示" defaultOpen duration={0} />
      <DemoToast
        title="削除しました"
        message="削除した項目は、元に戻すことができます。"
        triggerLabel="操作付きの通知を表示"
        actionLabel="元に戻す"
      />
      <DemoToast
        triggerLabel="閉じるボタンなしの通知を表示"
        showCloseButton={false}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "一定時間で閉じますが、マウスを重ねている間とフォーカスを受けている間は閉じません。\n元に戻すなどの操作は、通知の中に1つまで置きます。\n閉じるボタンでも閉じられます。",
      },
      source: {
        code: [
          toastCode({ triggerLabel: "最初から表示", defaultOpen: true, duration: 0 }),
          toastCode({
            title: "削除しました",
            message: "削除した項目は、元に戻すことができます。",
            triggerLabel: "操作付きの通知を表示",
            actionLabel: "元に戻す",
          }),
          toastCode({
            triggerLabel: "閉じるボタンなしの通知を表示",
            showCloseButton: false,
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
      <DemoToast
        title="送信しました"
        message="受け付けた内容は、確認のメールでもお知らせします。"
        triggerLabel="送信する"
        placement="bottom-left"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "保存や送信が終わったことなど、すぐに知らせたい結果に使います。\n読み返しが必要な内容は、ページの中にも示します。\n一度に多くの通知を重ねません。",
      },
      source: {
        code: toastCode({
          title: "送信しました",
          message: "受け付けた内容は、確認のメールでもお知らせします。",
          triggerLabel: "送信する",
          placement: "bottom-left",
        }),
        language: "jsx",
      },
    },
  },
};
