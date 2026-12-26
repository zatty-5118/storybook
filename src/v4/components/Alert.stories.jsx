import { useEffect, useState } from "react";
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from "lucide-react";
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

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-alert {
  align-items: flex-start;
  background: var(--cl-blue-100);
  border: 1px solid var(--cl-info-default);
  border-left: 4px solid var(--cl-info-default);
  border-radius: var(--rd-card);
  box-sizing: border-box;
  color: var(--cl-text-primary);
  display: flex;
  gap: var(--sp-12);
  padding: var(--sp-16);
}

.c-alert--success {
  background: var(--cl-green-100);
  border-color: var(--cl-success-default);
}

.c-alert--warning {
  background: var(--cl-yellow-100);
  border-color: var(--cl-warning-default);
}

.c-alert--error {
  background: var(--cl-red-100);
  border-color: var(--cl-error-default);
}

.c-alert--outline {
  background: var(--cl-white-50);
}

.c-alert--solid {
  background: var(--cl-info-hover);
  border-color: transparent;
  color: var(--cl-text-inverse);
}

.c-alert--success.c-alert--solid {
  background: var(--cl-success-hover);
}

.c-alert--warning.c-alert--solid {
  background: var(--cl-warning-default);
}

.c-alert--error.c-alert--solid {
  background: var(--cl-error-hover);
}

.c-alert__icon {
  color: var(--cl-info-default);
  flex: none;
  margin-top: 2px;
}

.c-alert--success .c-alert__icon {
  color: var(--cl-success-default);
}

.c-alert--warning .c-alert__icon {
  color: var(--cl-warning-default);
}

.c-alert--error .c-alert__icon {
  color: var(--cl-error-default);
}

.c-alert--solid .c-alert__icon {
  color: currentColor;
}

.c-alert__body {
  flex: 1;
  min-width: 0;
}

.c-alert__title {
  color: var(--cl-info-hover);
  font-weight: 700;
  line-height: 1.5;
}

.c-alert--success .c-alert__title {
  color: var(--cl-success-hover);
}

.c-alert--warning .c-alert__title {
  color: var(--cl-warning-hover);
}

.c-alert--error .c-alert__title {
  color: var(--cl-error-hover);
}

.c-alert--solid .c-alert__title {
  color: currentColor;
}

.c-alert__message {
  line-height: 1.7;
  margin-top: var(--sp-4);
}

.c-alert__action,
.c-alert__close {
  align-items: center;
  background: transparent;
  border: 0;
  border-radius: var(--rd-control);
  color: inherit;
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  justify-content: center;
  min-height: 44px;
  min-width: 44px;
  padding: var(--sp-8) var(--sp-12);
}

.c-alert__action {
  font-weight: 700;
  margin-left: calc(var(--sp-12) * -1);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.c-alert__close {
  flex: none;
  margin: calc(var(--sp-8) * -1) calc(var(--sp-8) * -1) 0 0;
}

.c-alert__action:focus-visible,
.c-alert__close:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}`;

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

const variantStyles = {
  info: {
    accent: "#1c6692",
    dark: "#154e6f",
    softBackground: "#e4eef4",
    solidBackground: "#154e6f",
    Icon: Info,
  },
  success: {
    accent: "#259d63",
    dark: "#197a4b",
    softBackground: "#e9f2e6",
    solidBackground: "#197a4b",
    Icon: CircleCheck,
  },
  warning: {
    accent: "#8a5a00",
    dark: "#6b4500",
    softBackground: "#fbf0c4",
    solidBackground: "#8a5a00",
    Icon: TriangleAlert,
  },
  error: {
    accent: "#ec0000",
    dark: "#ce0000",
    softBackground: "#f4e7e4",
    solidBackground: "#ce0000",
    Icon: CircleAlert,
  },
};

const Alert = ({
  title = "入力内容を確認してください",
  message = "未入力の項目が2件あります。示された項目を入力してください。",
  variant = "warning",
  appearance = "soft",
  actionLabel = "",
  actionHref = "#",
  dismissible = true,
  showIcon = true,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const { accent, dark, softBackground, solidBackground, Icon } =
    variantStyles[variant] ?? variantStyles.info;
  const isSolid = appearance === "solid";
  const isUrgent = variant === "error" || variant === "warning";

  useEffect(() => {
    setIsVisible(true);
  }, [appearance, dismissible, message, title, variant]);

  if (!isVisible) return null;

  return (
    <div
      role={isUrgent ? "alert" : "status"}
      style={{
        alignItems: "flex-start",
        background: isSolid
          ? solidBackground
          : appearance === "outline"
            ? "#ffffff"
            : softBackground,
        border: `1px solid ${isSolid ? "transparent" : accent}`,
        borderLeft: `4px solid ${isSolid ? "transparent" : accent}`,
        borderRadius: "12px",
        boxSizing: "border-box",
        color: isSolid ? "#ffffff" : "#333333",
        display: "flex",
        fontFamily: sansFamily,
        gap: "12px",
        padding: "16px",
        width: "min(640px, 90vw)",
      }}
    >
      {showIcon ? (
        <Icon
          aria-hidden="true"
          size={24}
          strokeWidth={2}
          style={{
            color: isSolid ? "currentColor" : accent,
            flex: "none",
            marginTop: "2px",
          }}
        />
      ) : null}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            color: isSolid ? "currentColor" : dark,
            fontSize: "16px",
            fontWeight: 700,
            lineHeight: 1.5,
          }}
        >
          {title}
        </div>
        {message ? (
          <div style={{ fontSize: "16px", lineHeight: 1.7, marginTop: "4px" }}>
            {message}
          </div>
        ) : null}
        {actionLabel ? (
          <a
            href={actionHref}
            onClick={(event) => event.preventDefault()}
            style={{
              alignItems: "center",
              borderRadius: "8px",
              color: "inherit",
              display: "inline-flex",
              fontSize: "16px",
              fontWeight: 700,
              justifyContent: "center",
              lineHeight: 1.5,
              marginLeft: "-12px",
              minHeight: "44px",
              minWidth: "44px",
              padding: "8px 12px",
              textDecoration: "underline",
              textUnderlineOffset: "3px",
            }}
          >
            {actionLabel}
          </a>
        ) : null}
      </div>
      {dismissible ? (
        <button
          type="button"
          aria-label={`「${title}」を閉じる`}
          onClick={() => setIsVisible(false)}
          style={{
            alignItems: "center",
            background: "transparent",
            border: 0,
            borderRadius: "8px",
            color: "inherit",
            cursor: "pointer",
            display: "inline-flex",
            flex: "none",
            justifyContent: "center",
            margin: "-8px -8px 0 0",
            minHeight: "44px",
            minWidth: "44px",
            padding: "8px",
          }}
        >
          <X aria-hidden="true" size={20} strokeWidth={2} />
        </button>
      ) : null}
    </div>
  );
};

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
          <Source code={cssSnippet} language="css" />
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
