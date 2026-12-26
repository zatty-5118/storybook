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
  "操作の結果を、画面上端に全幅の通知バナーとして示す部品です。",
  "保存や送信が終わったことなど、すぐに知らせたい結果に使います。",
  "",
  "種類はvariantで、情報と成功と警告とエラーから選びます。",
  "色だけに頼らず、アイコンと文言でも内容を伝えます。",
  "上端に固定し、すりガラスの面に下の角だけ丸みを付けます。",
  "一定時間で自動的に消えます。閉じるボタンはありません。",
  "表示と消去は上からの短い滑り込みとフェードで示し、動きを減らす設定では即時に切り替えます。",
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
  variant = "success",
  duration = 3000,
  defaultOpen = false,
} = {}) =>
  [
    "<Toast",
    `  title=${JSON.stringify(title)}`,
    `  message=${JSON.stringify(message)}`,
    `  triggerLabel=${JSON.stringify(triggerLabel)}`,
    `  variant=${JSON.stringify(variant)}`,
    `  duration={${duration}}`,
    `  defaultOpen={${defaultOpen}}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "flex",
  flexDirection: "column",
  fontFamily: sansFamily,
  gap: "32px",
};

/* Storybook preview only: the banner is position: fixed in real use,
 * so the story frame uses a transform to contain it at the frame's
 * top edge instead of the viewport's. */
const demoStyle = {
  minHeight: "160px",
  overflow: "hidden",
  position: "relative",
  transform: "translateZ(0)",
  width: "100%",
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
    variant: {
      control: "select",
      options: ["info", "success", "warning", "error"],
      description: "通知の種類です。",
    },
    duration: {
      control: { type: "number", min: 0, step: 1000 },
      description: "自動で閉じるまでの時間です。0にすると自動で閉じません。",
    },
    defaultOpen: {
      control: "boolean",
      description: "最初から表示している状態です。",
    },
  },
  args: {
    title: "保存しました",
    message: "入力した内容を保存しました。",
    triggerLabel: "通知を表示",
    variant: "success",
    duration: 3000,
    defaultOpen: false,
  },
};

export default meta;

export const Default = {
  render: (args) => <DemoToast {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで文言と種類を切り替えて確認します。\nボタンを押すと上端に通知バナーを表示します。\nShow codeはControlsの値に連動します。",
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
        triggerLabel="長めの通知を表示"
        duration={6000}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "一定時間で自動的に消えます。\ndurationを0にすると消えずに残ります。\n閉じるボタンはありません。",
      },
      source: {
        code: [
          toastCode({ triggerLabel: "最初から表示", defaultOpen: true, duration: 0 }),
          toastCode({
            title: "削除しました",
            message: "削除した項目は、元に戻すことができます。",
            triggerLabel: "長めの通知を表示",
            duration: 6000,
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
        }),
        language: "jsx",
      },
    },
  },
};
