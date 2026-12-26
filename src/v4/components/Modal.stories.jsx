import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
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

const cssSnippet = `.c-modal {
  align-items: center;
  background: rgb(0 0 0 / 0.48);
  box-sizing: border-box;
  display: flex;
  inset: 0;
  justify-content: center;
  padding: var(--sp-16);
  position: fixed;
  z-index: var(--z-modal);
}

.c-modal__dialog {
  background: var(--cl-white-50);
  border-radius: var(--rd-modal);
  box-shadow: var(--sh-modal);
  box-sizing: border-box;
  color: var(--cl-text-primary);
  max-height: calc(100dvh - var(--sp-32));
  max-width: 560px;
  overflow: auto;
  padding: var(--sp-24);
  width: 100%;
}

.c-modal__dialog--sm {
  max-width: 400px;
}

.c-modal__dialog--lg {
  max-width: 720px;
}

.c-modal__header {
  align-items: flex-start;
  display: flex;
  gap: var(--sp-16);
  justify-content: space-between;
}

.c-modal__title {
  font-size: 20px;
  line-height: 1.5;
  margin: 0;
}

.c-modal__close {
  align-items: center;
  background: transparent;
  border: 0;
  border-radius: var(--rd-control);
  color: var(--cl-text-secondary);
  cursor: pointer;
  display: flex;
  flex-shrink: 0;
  height: 44px;
  justify-content: center;
  margin: calc(var(--sp-8) * -1) calc(var(--sp-8) * -1) 0 0;
  width: 44px;
}

.c-modal__close:hover {
  color: var(--cl-text-primary);
}

.c-modal__close:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

.c-modal__body {
  line-height: 1.7;
  margin-top: var(--sp-16);
}

.c-modal__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-12);
  margin-top: var(--sp-24);
}

@media (prefers-reduced-motion: reduce) {
  .c-modal__dialog {
    transition: none;
  }
}`;

const componentDescription = [
  "画面の上に重ねて、確認や入力を求める部品です。",
  "今の作業を止めて判断が必要な場合にだけ使います。",
  "",
  "見出しと本文と操作を、短く分けて示します。",
  "主役の操作は一番左に置きます。",
  "削除の確認では、削除の操作を一番左に置きます。",
  "押せる範囲は44px以上にします。",
  "",
  "開いたときは、モーダルの中へフォーカスを移します。",
  "閉じたときは、開いた場所へフォーカスを戻します。",
  "Escapeキーと閉じるボタンで閉じられます。",
  "背景を押して閉じるかどうかは、closeOnBackdropで決めます。",
  "モーダルの外へフォーカスが移らないようにします。",
  "",
  "長い内容や複雑な入力は、ページ遷移で示します。",
  "結果の知らせだけなら、通知を使います。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と影と速さは、Foundationsのトークンを参照します。",
].join("\n");

const sizeWidths = { sm: "400px", md: "560px", lg: "720px" };

const buttonStyle = (kind) => ({
  alignItems: "center",
  background:
    kind === "primary" ? "#227fb4" : kind === "danger" ? "#ec0000" : "#ffffff",
  border: kind === "secondary" ? "1px solid #999999" : "1px solid transparent",
  borderRadius: "8px",
  boxSizing: "border-box",
  color: kind === "secondary" ? "#333333" : "#ffffff",
  cursor: "pointer",
  display: "inline-flex",
  fontFamily: sansFamily,
  fontSize: "16px",
  fontWeight: 700,
  justifyContent: "center",
  lineHeight: 1.5,
  minHeight: "48px",
  padding: "10px 20px",
});

const Modal = ({
  title = "変更を保存しますか",
  content = "入力した内容を保存します。保存した内容は、あとから変更できます。",
  triggerLabel = "モーダルを開く",
  primaryLabel = "保存する",
  secondaryLabel = "キャンセル",
  variant = "default",
  size = "md",
  defaultOpen = false,
  closeOnBackdrop = true,
  showCloseButton = true,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const titleId = `c-modal-${generatedId}-title`;
  const bodyId = `c-modal-${generatedId}-body`;
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const triggerRef = useRef(null);
  const dialogRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    setIsOpen(defaultOpen);
  }, [defaultOpen]);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) triggerRef.current?.focus();
      wasOpenRef.current = false;
      return undefined;
    }
    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dialog = dialogRef.current;
    const focusable = dialog?.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    (focusable?.[0] ?? dialog)?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const items = Array.from(
        dialog.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);
  const primaryKind = variant === "danger" ? "danger" : "primary";

  return (
    <div style={{ fontFamily: sansFamily }}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
        style={buttonStyle("primary")}
      >
        {triggerLabel}
      </button>
      {isOpen ? (
        <div
          onMouseDown={(event) => {
            if (closeOnBackdrop && event.target === event.currentTarget) close();
          }}
          style={{
            alignItems: "center",
            background: "rgb(0 0 0 / 0.48)",
            boxSizing: "border-box",
            display: "flex",
            inset: 0,
            justifyContent: "center",
            padding: "16px",
            position: "fixed",
            zIndex: 400,
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={bodyId}
            tabIndex={-1}
            style={{
              background: "#ffffff",
              borderRadius: "16px",
              boxShadow: "0 24px 64px rgb(0 0 0 / 0.24)",
              boxSizing: "border-box",
              color: "#333333",
              maxHeight: "calc(100dvh - 32px)",
              maxWidth: sizeWidths[size] ?? sizeWidths.md,
              overflow: "auto",
              padding: "24px",
              width: "100%",
            }}
          >
            <div
              style={{
                alignItems: "flex-start",
                display: "flex",
                gap: "16px",
                justifyContent: "space-between",
              }}
            >
              <h2
                id={titleId}
                style={{ fontSize: "20px", lineHeight: 1.5, margin: 0 }}
              >
                {title}
              </h2>
              {showCloseButton ? (
                <button
                  type="button"
                  aria-label="閉じる"
                  onClick={close}
                  style={{
                    alignItems: "center",
                    background: "transparent",
                    border: 0,
                    borderRadius: "8px",
                    color: "#666666",
                    cursor: "pointer",
                    display: "flex",
                    flexShrink: 0,
                    height: "44px",
                    justifyContent: "center",
                    margin: "-8px -8px 0 0",
                    width: "44px",
                  }}
                >
                  <X aria-hidden="true" size={24} strokeWidth={2} />
                </button>
              ) : null}
            </div>
            <div
              id={bodyId}
              style={{ fontSize: "16px", lineHeight: 1.7, marginTop: "16px" }}
            >
              {content}
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                marginTop: "24px",
              }}
            >
              <button type="button" onClick={close} style={buttonStyle(primaryKind)}>
                {primaryLabel}
              </button>
              {secondaryLabel ? (
                <button type="button" onClick={close} style={buttonStyle("secondary")}>
                  {secondaryLabel}
                </button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

const modalCode = ({
  title = "変更を保存しますか",
  content = "入力した内容を保存します。保存した内容は、あとから変更できます。",
  triggerLabel = "モーダルを開く",
  primaryLabel = "保存する",
  secondaryLabel = "キャンセル",
  variant = "default",
  size = "md",
  defaultOpen = false,
  closeOnBackdrop = true,
  showCloseButton = true,
} = {}) =>
  [
    "<Modal",
    `  title=${JSON.stringify(title)}`,
    `  content=${JSON.stringify(content)}`,
    `  triggerLabel=${JSON.stringify(triggerLabel)}`,
    `  primaryLabel=${JSON.stringify(primaryLabel)}`,
    `  secondaryLabel=${JSON.stringify(secondaryLabel)}`,
    `  variant=${JSON.stringify(variant)}`,
    `  size=${JSON.stringify(size)}`,
    `  defaultOpen={${defaultOpen}}`,
    `  closeOnBackdrop={${closeOnBackdrop}}`,
    `  showCloseButton={${showCloseButton}}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
  justifyItems: "start",
};

const meta = {
  title: "Components/Modal",
  component: Modal,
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
    title: { control: "text", description: "見出しです。" },
    content: { control: "text", description: "本文です。" },
    triggerLabel: { control: "text", description: "開くボタンの文言です。" },
    primaryLabel: {
      control: "text",
      description: "一番左に置く主役の操作の文言です。",
    },
    secondaryLabel: {
      control: "text",
      description: "主役の隣に置く操作の文言です。空にすると表示しません。",
    },
    variant: {
      control: "select",
      options: ["default", "danger"],
      description: "操作の種類です。削除の確認ではdangerを使います。",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "モーダルの最大の幅です。",
    },
    defaultOpen: {
      control: "boolean",
      description: "最初から開いている状態です。",
    },
    closeOnBackdrop: {
      control: "boolean",
      description: "背景を押したときに閉じるかどうかです。",
    },
    showCloseButton: {
      control: "boolean",
      description: "右上の閉じるボタンを表示するかどうかです。",
    },
  },
  args: {
    title: "変更を保存しますか",
    content: "入力した内容を保存します。保存した内容は、あとから変更できます。",
    triggerLabel: "モーダルを開く",
    primaryLabel: "保存する",
    secondaryLabel: "キャンセル",
    variant: "default",
    size: "md",
    defaultOpen: false,
    closeOnBackdrop: true,
    showCloseButton: true,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで見出しと本文と操作を切り替えて確認します。\nボタンを押すとモーダルが開きます。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => modalCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Modal />
      <Modal
        title="この項目を削除しますか"
        content="削除すると、元に戻せません。必要な内容が残っていないか確認してください。"
        triggerLabel="削除の確認を開く"
        primaryLabel="削除する"
        variant="danger"
        size="sm"
      />
      <Modal
        title="詳しい内容"
        content="内容が多い場合は、幅を広げます。ただし、長くなりすぎる内容はページ遷移で示します。"
        triggerLabel="大きいモーダルを開く"
        primaryLabel="閉じる"
        secondaryLabel=""
        size="lg"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "基本の形は、確認とキャンセルを示します。\n削除の確認では、削除の操作を一番左に置きます。\n内容の量に合わせて、幅を選びます。",
      },
      source: {
        code: [
          modalCode(),
          modalCode({
            title: "この項目を削除しますか",
            content:
              "削除すると、元に戻せません。必要な内容が残っていないか確認してください。",
            triggerLabel: "削除の確認を開く",
            primaryLabel: "削除する",
            variant: "danger",
            size: "sm",
          }),
          modalCode({
            title: "詳しい内容",
            content:
              "内容が多い場合は、幅を広げます。ただし、長くなりすぎる内容はページ遷移で示します。",
            triggerLabel: "大きいモーダルを開く",
            primaryLabel: "閉じる",
            secondaryLabel: "",
            size: "lg",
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
      <Modal
        title="背景を押しても閉じません"
        content="判断が必要な確認では、背景を押しても閉じない形にできます。閉じるボタンとEscapeキーでは閉じられます。"
        triggerLabel="閉じない背景の例を開く"
        primaryLabel="分かりました"
        secondaryLabel=""
        closeOnBackdrop={false}
      />
      <Modal
        title="閉じるボタンなし"
        content="操作のボタンで判断する場合は、右上の閉じるボタンを省けます。Escapeキーでは閉じられます。"
        triggerLabel="閉じるボタンなしの例を開く"
        showCloseButton={false}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "開いたときは、モーダルの中へフォーカスを移します。\n閉じたときは、開いた場所へフォーカスを戻します。\nEscapeキーでは、どの形でも閉じられます。",
      },
      source: {
        code: [
          modalCode({
            title: "背景を押しても閉じません",
            content:
              "判断が必要な確認では、背景を押しても閉じない形にできます。閉じるボタンとEscapeキーでは閉じられます。",
            triggerLabel: "閉じない背景の例を開く",
            primaryLabel: "分かりました",
            secondaryLabel: "",
            closeOnBackdrop: false,
          }),
          modalCode({
            title: "閉じるボタンなし",
            content:
              "操作のボタンで判断する場合は、右上の閉じるボタンを省けます。Escapeキーでは閉じられます。",
            triggerLabel: "閉じるボタンなしの例を開く",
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
      <Modal
        title="送信しますか"
        content="入力した内容を送信します。送信後は、内容を変更できません。"
        triggerLabel="送信の確認を開く"
        primaryLabel="送信する"
        size="sm"
        closeOnBackdrop={false}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "元に戻せない操作の前に、結果を示して確認する場合に使います。\n見出しと本文で、起きることを短く示します。\n操作の文言は、結果が分かる言葉にします。",
      },
      source: {
        code: modalCode({
          title: "送信しますか",
          content: "入力した内容を送信します。送信後は、内容を変更できません。",
          triggerLabel: "送信の確認を開く",
          primaryLabel: "送信する",
          size: "sm",
          closeOnBackdrop: false,
        }),
        language: "jsx",
      },
    },
  },
};
