import { useEffect, useRef, useState } from "react";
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

const cssSnippet = `.c-toast-region {
  display: flex;
  flex-direction: column;
  gap: var(--sp-12);
  max-width: min(420px, calc(100vw - var(--sp-32)));
  position: fixed;
  z-index: var(--z-toast);
}

.c-toast-region--bottom-right {
  bottom: var(--sp-24);
  right: var(--sp-24);
}

.c-toast-region--bottom-left {
  bottom: var(--sp-24);
  left: var(--sp-24);
}

.c-toast-region--top-right {
  right: var(--sp-24);
  top: var(--sp-24);
}

.c-toast-region--top-left {
  left: var(--sp-24);
  top: var(--sp-24);
}

.c-toast {
  align-items: flex-start;
  background: var(--cl-white-50);
  border: 1px solid var(--cl-border-default);
  border-left: 4px solid var(--cl-info-default);
  border-radius: var(--rd-card);
  box-shadow: var(--sh-dropdown);
  box-sizing: border-box;
  color: var(--cl-text-primary);
  display: flex;
  gap: var(--sp-12);
  padding: var(--sp-16);
  transition: opacity var(--mo-toggle) var(--mo-ease-standard);
}

.c-toast--success {
  border-left-color: var(--cl-success-default);
}

.c-toast--warning {
  border-left-color: var(--cl-warning-default);
}

.c-toast--error {
  border-left-color: var(--cl-error-default);
}

.c-toast__icon {
  flex: none;
  margin-top: 2px;
}

.c-toast__body {
  flex: 1;
  min-width: 0;
}

.c-toast__title {
  font-weight: 700;
  line-height: 1.5;
}

.c-toast__message {
  line-height: 1.7;
  margin-top: var(--sp-4);
}

.c-toast__action,
.c-toast__close {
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

.c-toast__action {
  font-weight: 700;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.c-toast__close {
  flex: none;
  margin: calc(var(--sp-8) * -1) calc(var(--sp-8) * -1) 0 0;
}

.c-toast__action:focus-visible,
.c-toast__close:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .c-toast {
    transition: none;
  }
}`;

const componentDescription = [
  "操作の結果を、画面の端に短い通知として示す部品です。",
  "保存や送信が終わったことなど、すぐに知らせたい結果に使います。",
  "",
  "種類はvariantで、情報と成功と警告とエラーから選びます。",
  "色だけに頼らず、アイコンと文言でも内容を伝えます。",
  "表示する位置は、placementで四隅から選びます。",
  "一定時間で閉じますが、マウスを重ねている間とフォーカスを受けている間は閉じません。",
  "閉じるボタンでも閉じられます。",
  "押せる範囲は44px以上にします。",
  "",
  "入力の直し方など、読み返しが必要な内容はトーストだけに置きません。",
  "重要なエラーは、ページの中にも示します。",
  "一度に多くの通知を重ねません。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と影と速さは、Foundationsのトークンを参照します。",
].join("\n");

const variantStyles = {
  info: { accent: "#1c6692", Icon: Info },
  success: { accent: "#259d63", Icon: CircleCheck },
  warning: { accent: "#8a5a00", Icon: TriangleAlert },
  error: { accent: "#ec0000", Icon: CircleAlert },
};

const placementStyle = (placement) => {
  if (placement === "bottom-left") return { bottom: "16px", left: "16px" };
  if (placement === "top-right") return { right: "16px", top: "16px" };
  if (placement === "top-left") return { left: "16px", top: "16px" };
  return { bottom: "16px", right: "16px" };
};

const Toast = ({
  title = "保存しました",
  message = "入力した内容を保存しました。",
  triggerLabel = "通知を表示",
  actionLabel = "",
  variant = "success",
  placement = "bottom-right",
  duration = 5000,
  defaultOpen = false,
  showCloseButton = true,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);
  const { accent, Icon } = variantStyles[variant] ?? variantStyles.info;
  const isUrgent = variant === "error" || variant === "warning";

  useEffect(() => {
    setIsOpen(defaultOpen);
  }, [defaultOpen]);

  useEffect(() => {
    if (!isOpen || isPaused || duration <= 0) return undefined;
    timerRef.current = window.setTimeout(() => setIsOpen(false), duration);
    return () => window.clearTimeout(timerRef.current);
  }, [duration, isOpen, isPaused]);

  return (
    <div
      style={{
        boxSizing: "border-box",
        fontFamily: sansFamily,
        minHeight: "220px",
        position: "relative",
        width: "min(640px, 90vw)",
      }}
    >
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        style={{
          alignItems: "center",
          background: "#ffffff",
          border: "1px solid #999999",
          borderRadius: "8px",
          boxSizing: "border-box",
          color: "#333333",
          cursor: "pointer",
          display: "inline-flex",
          fontFamily: sansFamily,
          fontSize: "16px",
          justifyContent: "center",
          lineHeight: 1.5,
          minHeight: "44px",
          padding: "8px 16px",
        }}
      >
        {triggerLabel}
      </button>
      {isOpen ? (
        <div
          role={isUrgent ? "alert" : "status"}
          aria-live={isUrgent ? "assertive" : "polite"}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          style={{
            ...placementStyle(placement),
            alignItems: "flex-start",
            background: "#ffffff",
            border: "1px solid #dddddd",
            borderLeft: `4px solid ${accent}`,
            borderRadius: "12px",
            boxShadow: "0 12px 24px rgb(0 0 0 / 0.12), 0 4px 8px rgb(0 0 0 / 0.08)",
            boxSizing: "border-box",
            color: "#333333",
            display: "flex",
            gap: "12px",
            maxWidth: "min(420px, calc(100% - 32px))",
            padding: "16px",
            position: "absolute",
            width: "max-content",
            zIndex: 500,
          }}
        >
          <Icon
            aria-hidden="true"
            size={24}
            strokeWidth={2}
            style={{ color: accent, flex: "none", marginTop: "2px" }}
          />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: "16px", fontWeight: 700, lineHeight: 1.5 }}>{title}</div>
            {message ? (
              <div style={{ fontSize: "16px", lineHeight: 1.7, marginTop: "4px" }}>{message}</div>
            ) : null}
            {actionLabel ? (
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                style={{
                  alignItems: "center",
                  background: "transparent",
                  border: 0,
                  borderRadius: "8px",
                  color: "#333333",
                  cursor: "pointer",
                  display: "inline-flex",
                  fontFamily: sansFamily,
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
              </button>
            ) : null}
          </div>
          {showCloseButton ? (
            <button
              type="button"
              aria-label="通知を閉じる"
              onClick={() => setIsOpen(false)}
              style={{
                alignItems: "center",
                background: "transparent",
                border: 0,
                borderRadius: "8px",
                color: "#333333",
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
      ) : null}
    </div>
  );
};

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
          <Source code={cssSnippet} language="css" />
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
    <div style={sectionStyle}>
      <Toast triggerLabel="最初から表示" defaultOpen duration={0} />
      <Toast
        title="削除しました"
        message="削除した項目は、元に戻すことができます。"
        triggerLabel="操作付きの通知を表示"
        actionLabel="元に戻す"
      />
      <Toast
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
      <Toast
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
