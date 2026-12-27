import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Toast } from "./Toast.jsx";
import cssSource from "./Toast.module.css?raw";

const componentDescription = [
  "操作の結果を、画面上端の通知バナーとして示す部品です。",
  "",
  "保存や送信が終わったことなど、すぐに知らせたい短い結果に使います。読み返しが必要な内容や重要なエラーは、ページの中にも示します。",
  "",
  "上端中央に置く暗い半透明の面に、丸い状態アイコンとタイトルと本文を示します。種類はアイコンと文言でも示し、一定時間で自動的に消えます。",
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
  render: () => <Toast />,
  parameters: {
    docs: {
      description: {
        story:
          "標準の成功通知です。\nボタンを押すと画面上端に通知バナーを表示し、3秒で自動的に消えます。\n表示している間は、ボタンは押せません。",
      },
      source: {
        code: toastCode(),
        language: "jsx",
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div className="sb-demo-section">
      <Toast
        title="新しいお知らせがあります"
        message="内容を確認してください。"
        triggerLabel="情報の通知を表示"
        variant="info"
      />
      <Toast triggerLabel="成功の通知を表示" variant="success" />
      <Toast
        title="入力内容を確認してください"
        message="未入力の項目があります。"
        triggerLabel="警告の通知を表示"
        variant="warning"
      />
      <Toast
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
    <div className="sb-demo-section">
      <Toast triggerLabel="最初から表示" defaultOpen duration={6000} />
      <Toast
        title="削除しました"
        message="削除した項目は、元に戻すことができます。"
        triggerLabel="長めの通知を表示"
        duration={6000}
      />
      <Toast
        title="送信しました"
        message="受け付けた内容は、確認のメールでもお知らせします。"
        triggerLabel="短めの通知を表示"
        duration={1500}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "表示している間はボタンが押せず、一定時間で自動的に消えます。\ndurationで表示時間を変えられます。0にすると消えずに残るため、実使用では画面を覆い続けます。\n閉じるボタンはありません。",
      },
      source: {
        code: [
          toastCode({ triggerLabel: "最初から表示", defaultOpen: true, duration: 6000 }),
          toastCode({
            title: "削除しました",
            message: "削除した項目は、元に戻すことができます。",
            triggerLabel: "長めの通知を表示",
            duration: 6000,
          }),
          toastCode({
            title: "送信しました",
            message: "受け付けた内容は、確認のメールでもお知らせします。",
            triggerLabel: "短めの通知を表示",
            duration: 1500,
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-section">
      <Toast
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
