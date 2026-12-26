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
import { Alert } from "./Alert.jsx";
import cssText from "./Alert.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "ページの中に残して伝える、重要なお知らせや結果を示す部品です。",
  "読み返しが必要な内容や、対応が必要な内容に使います。",
  "",
  "種類はvariantで、情報と成功と警告とエラーから選びます。",
  "見た目はappearanceで、薄い面と濃い面と枠線から選びます。",
  "色だけに頼らず、アイコンと文言でも内容を伝えます。",
  "エラーでは、場所と理由と直し方を示します。",
  "操作は1つまで置きます。",
  "押せる範囲は44px以上にします。",
  "",
  "閉じられる形は、閉じても困らないお知らせだけに使います。",
  "対応が終わるまで必要な内容は、閉じられる形にしません。",
  "短い結果だけを伝える場合は、トーストを使います。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白は、Foundationsのトークンを参照します。",
].join("\n");

const alertCode = ({
  title = "入力内容を確認してください",
  message = "未入力の項目が2件あります。示された項目を入力してください。",
  variant = "warning",
  appearance = "soft",
  actionLabel = "",
  actionHref = "#",
  dismissible = true,
  showIcon = true,
} = {}) =>
  [
    "<Alert",
    `  title=${JSON.stringify(title)}`,
    `  message=${JSON.stringify(message)}`,
    `  variant=${JSON.stringify(variant)}`,
    `  appearance=${JSON.stringify(appearance)}`,
    `  actionLabel=${JSON.stringify(actionLabel)}`,
    `  actionHref=${JSON.stringify(actionHref)}`,
    `  dismissible={${dismissible}}`,
    `  showIcon={${showIcon}}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "flex",
  flexDirection: "column",
  fontFamily: sansFamily,
  gap: "24px",
};

const meta = {
  title: "Components/Alert",
  component: Alert,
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
    title: { control: "text", description: "お知らせの見出しです。" },
    message: { control: "text", description: "お知らせの本文です。" },
    variant: {
      control: "select",
      options: ["info", "success", "warning", "error"],
      description: "お知らせの種類です。",
    },
    appearance: {
      control: "select",
      options: ["soft", "solid", "outline"],
      description: "面の見た目です。",
    },
    actionLabel: {
      control: "text",
      description: "操作の文言です。空にすると表示しません。",
    },
    actionHref: { control: "text", description: "操作のリンク先です。" },
    dismissible: {
      control: "boolean",
      description: "閉じるボタンを表示するかどうかです。",
    },
    showIcon: {
      control: "boolean",
      description: "アイコンを表示するかどうかです。",
    },
  },
  args: {
    title: "入力内容を確認してください",
    message: "未入力の項目が2件あります。示された項目を入力してください。",
    variant: "warning",
    appearance: "soft",
    actionLabel: "",
    actionHref: "#",
    dismissible: true,
    showIcon: true,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで文言と種類と見た目を切り替えて確認します。\n閉じるボタンを押すと、お知らせを閉じられます。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => alertCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Alert
        title="新しいお知らせがあります"
        message="内容を確認してください。"
        variant="info"
      />
      <Alert
        title="保存しました"
        message="入力した内容を保存しました。"
        variant="success"
      />
      <Alert variant="warning" />
      <Alert
        title="送信できませんでした"
        message="通信に失敗しました。時間をおいて、もう一度お試しください。"
        variant="error"
      />
      <Alert
        title="メンテナンスのお知らせ"
        message="明日午前2時から午前4時まで、一部の機能を利用できません。"
        variant="info"
        appearance="solid"
      />
      <Alert
        title="保存しました"
        message="入力した内容を保存しました。"
        variant="success"
        appearance="outline"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "種類は、情報と成功と警告とエラーから選びます。\n見た目は、薄い面を基本にし、強く伝えたい時だけ濃い面を使います。\n色だけに頼らず、アイコンと文言でも内容を伝えます。",
      },
      source: {
        code: [
          alertCode({
            title: "新しいお知らせがあります",
            message: "内容を確認してください。",
            variant: "info",
          }),
          alertCode({
            title: "保存しました",
            message: "入力した内容を保存しました。",
            variant: "success",
          }),
          alertCode({ variant: "warning" }),
          alertCode({
            title: "送信できませんでした",
            message: "通信に失敗しました。時間をおいて、もう一度お試しください。",
            variant: "error",
          }),
          alertCode({
            title: "メンテナンスのお知らせ",
            message: "明日午前2時から午前4時まで、一部の機能を利用できません。",
            variant: "info",
            appearance: "solid",
          }),
          alertCode({
            title: "保存しました",
            message: "入力した内容を保存しました。",
            variant: "success",
            appearance: "outline",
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
      <Alert
        title="入力内容を確認してください"
        message="未入力の項目が2件あります。示された項目を入力してください。"
        variant="error"
        actionLabel="入力項目へ移動"
        actionHref="#form"
        dismissible={false}
      />
      <Alert
        title="対応が必要です"
        message="登録したメールアドレスを確認してください。"
        variant="warning"
        dismissible={false}
      />
      <Alert
        title="新しいお知らせがあります"
        message="内容を確認してください。"
        variant="info"
        showIcon={false}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "操作は1つまで置きます。\n対応が終わるまで必要な内容は、閉じられる形にしません。\nアイコンを置かない場合も、文言だけで意味が伝わる形にします。",
      },
      source: {
        code: [
          alertCode({
            title: "入力内容を確認してください",
            message: "未入力の項目が2件あります。示された項目を入力してください。",
            variant: "error",
            actionLabel: "入力項目へ移動",
            actionHref: "#form",
            dismissible: false,
          }),
          alertCode({
            title: "対応が必要です",
            message: "登録したメールアドレスを確認してください。",
            variant: "warning",
            dismissible: false,
          }),
          alertCode({
            title: "新しいお知らせがあります",
            message: "内容を確認してください。",
            variant: "info",
            showIcon: false,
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
      <Alert
        title="入力内容に2件の誤りがあります"
        message="メールアドレスの形式と、必須項目の入力を確認してください。"
        variant="error"
        actionLabel="最初の誤りへ移動"
        actionHref="#email"
        dismissible={false}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォームの誤りは、送信後にページの中へ示します。\n場所と理由と直し方を示し、最初の誤りへ移動できる形にします。\n対応が終わるまで閉じられない形にします。",
      },
      source: {
        code: alertCode({
          title: "入力内容に2件の誤りがあります",
          message: "メールアドレスの形式と、必須項目の入力を確認してください。",
          variant: "error",
          actionLabel: "最初の誤りへ移動",
          actionHref: "#email",
          dismissible: false,
        }),
        language: "jsx",
      },
    },
  },
};
