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

const cssSnippet = `.c-drawer {
  background: rgb(0 0 0 / 0.48);
  box-sizing: border-box;
  inset: 0;
  position: fixed;
  z-index: var(--z-modal);
}

.c-drawer__panel {
  background: var(--cl-white-50);
  box-shadow: var(--sh-modal);
  box-sizing: border-box;
  color: var(--cl-text-primary);
  display: flex;
  flex-direction: column;
  max-width: 400px;
  overflow: auto;
  padding: var(--sp-24);
  position: absolute;
  transition: transform var(--mo-modal) var(--mo-ease-standard);
  width: calc(100% - var(--sp-48));
}

.c-drawer__panel--right {
  bottom: 0;
  right: 0;
  top: 0;
}

.c-drawer__panel--left {
  bottom: 0;
  left: 0;
  top: 0;
}

.c-drawer__panel--bottom {
  border-radius: var(--rd-modal) var(--rd-modal) 0 0;
  bottom: 0;
  left: 0;
  max-height: calc(100dvh - var(--sp-48));
  max-width: none;
  right: 0;
  width: 100%;
}

.c-drawer__panel--sm {
  max-width: 320px;
}

.c-drawer__panel--lg {
  max-width: 520px;
}

.c-drawer__header {
  align-items: flex-start;
  display: flex;
  gap: var(--sp-16);
  justify-content: space-between;
}

.c-drawer__title {
  font-size: 20px;
  line-height: 1.5;
  margin: 0;
}

.c-drawer__close {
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

.c-drawer__close:hover {
  color: var(--cl-text-primary);
}

.c-drawer__close:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

.c-drawer__body {
  flex: 1;
  line-height: 1.7;
  margin-top: var(--sp-16);
}

.c-drawer__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-12);
  margin-top: var(--sp-24);
}

@media (prefers-reduced-motion: reduce) {
  .c-drawer__panel {
    transition: none;
  }
}`;

const componentDescription = [
  "画面の端から重ねて、補助的な内容や操作を示す部品です。",
  "今の画面を離れずに、詳細や絞り込みを確認する場合に使います。",
  "",
  "見出しと本文と操作を、短く分けて示します。",
  "主役の操作は一番左に置きます。",
  "押せる範囲は44px以上にします。",
  "開く位置は、placementで右と左と下から選びます。",
  "",
  "開いたときは、ドロワーの中へフォーカスを移します。",
  "閉じたときは、開いた場所へフォーカスを戻します。",
  "Escapeキーと閉じるボタンで閉じられます。",
  "背景を押して閉じるかどうかは、closeOnBackdropで決めます。",
  "ドロワーの外へフォーカスが移らないようにします。",
  "",
  "判断を止めて確認する場合は、Modalを使います。",
  "長い内容や複雑な入力は、ページ遷移で示します。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と影と速さは、Foundationsのトークンを参照します。",
].join("\n");

const sizeWidths = { sm: "320px", md: "400px", lg: "520px" };

const buttonStyle = (kind) => ({
  alignItems: "center",
  background: kind === "primary" ? "#227fb4" : "#ffffff",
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

const panelStyle = (placement, size) => {
  const base = {
    background: "#ffffff",
    boxShadow: "0 24px 64px rgb(0 0 0 / 0.24)",
    boxSizing: "border-box",
    color: "#333333",
    display: "flex",
    flexDirection: "column",
    overflow: "auto",
    padding: "24px",
    position: "absolute",
  };
  if (placement === "bottom") {
    return {
      ...base,
      borderRadius: "16px 16px 0 0",
      bottom: 0,
      left: 0,
      maxHeight: "calc(100dvh - 48px)",
      right: 0,
      width: "100%",
    };
  }
  return {
    ...base,
    bottom: 0,
    maxWidth: sizeWidths[size] ?? sizeWidths.md,
    top: 0,
    width: "calc(100% - 48px)",
    ...(placement === "left" ? { left: 0 } : { right: 0 }),
  };
};

const Drawer = ({
  title = "絞り込み",
  content = "条件を選ぶと、一覧の表示が変わります。条件はあとから変更できます。",
  triggerLabel = "ドロワーを開く",
  primaryLabel = "条件を適用する",
  secondaryLabel = "キャンセル",
  placement = "right",
  size = "md",
  defaultOpen = false,
  closeOnBackdrop = true,
  showCloseButton = true,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const titleId = `c-drawer-${generatedId}-title`;
  const bodyId = `c-drawer-${generatedId}-body`;
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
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
    const panel = panelRef.current;
    const focusable = panel?.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    (focusable?.[0] ?? panel)?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const items = Array.from(
        panel.querySelectorAll(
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
            background: "rgb(0 0 0 / 0.48)",
            boxSizing: "border-box",
            inset: 0,
            position: "fixed",
            zIndex: 400,
          }}
        >
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={bodyId}
            tabIndex={-1}
            style={panelStyle(placement, size)}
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
              style={{
                flex: 1,
                fontSize: "16px",
                lineHeight: 1.7,
                marginTop: "16px",
              }}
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
              <button type="button" onClick={close} style={buttonStyle("primary")}>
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

const drawerCode = ({
  title = "絞り込み",
  content = "条件を選ぶと、一覧の表示が変わります。条件はあとから変更できます。",
  triggerLabel = "ドロワーを開く",
  primaryLabel = "条件を適用する",
  secondaryLabel = "キャンセル",
  placement = "right",
  size = "md",
  defaultOpen = false,
  closeOnBackdrop = true,
  showCloseButton = true,
} = {}) =>
  [
    "<Drawer",
    `  title=${JSON.stringify(title)}`,
    `  content=${JSON.stringify(content)}`,
    `  triggerLabel=${JSON.stringify(triggerLabel)}`,
    `  primaryLabel=${JSON.stringify(primaryLabel)}`,
    `  secondaryLabel=${JSON.stringify(secondaryLabel)}`,
    `  placement=${JSON.stringify(placement)}`,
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
  title: "Components/Drawer",
  component: Drawer,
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
    placement: {
      control: "select",
      options: ["right", "left", "bottom"],
      description: "開く位置です。",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "横から開く場合の最大の幅です。",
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
    title: "絞り込み",
    content: "条件を選ぶと、一覧の表示が変わります。条件はあとから変更できます。",
    triggerLabel: "ドロワーを開く",
    primaryLabel: "条件を適用する",
    secondaryLabel: "キャンセル",
    placement: "right",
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
          "Controlsで見出しと本文と開く位置を切り替えて確認します。\nボタンを押すとドロワーが開きます。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => drawerCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Drawer />
      <Drawer
        title="メニュー"
        content="移動先を選んでください。今の画面は、閉じるとそのまま残ります。"
        triggerLabel="左から開く"
        primaryLabel="閉じる"
        secondaryLabel=""
        placement="left"
        size="sm"
      />
      <Drawer
        title="詳しい内容"
        content="狭い画面では、下から開く形も使えます。内容が多い場合は、ページ遷移で示します。"
        triggerLabel="下から開く"
        primaryLabel="閉じる"
        secondaryLabel=""
        placement="bottom"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "基本の形は、右から開きます。\n移動先を示す場合は、左から開く形も使えます。\n狭い画面では、下から開く形も使えます。",
      },
      source: {
        code: [
          drawerCode(),
          drawerCode({
            title: "メニュー",
            content: "移動先を選んでください。今の画面は、閉じるとそのまま残ります。",
            triggerLabel: "左から開く",
            primaryLabel: "閉じる",
            secondaryLabel: "",
            placement: "left",
            size: "sm",
          }),
          drawerCode({
            title: "詳しい内容",
            content:
              "狭い画面では、下から開く形も使えます。内容が多い場合は、ページ遷移で示します。",
            triggerLabel: "下から開く",
            primaryLabel: "閉じる",
            secondaryLabel: "",
            placement: "bottom",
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
      <Drawer
        title="背景を押しても閉じません"
        content="入力の途中で誤って閉じないようにする場合は、背景を押しても閉じない形にできます。閉じるボタンとEscapeキーでは閉じられます。"
        triggerLabel="閉じない背景の例を開く"
        primaryLabel="分かりました"
        secondaryLabel=""
        closeOnBackdrop={false}
      />
      <Drawer
        title="閉じるボタンなし"
        content="操作のボタンで閉じる場合は、右上の閉じるボタンを省けます。Escapeキーでは閉じられます。"
        triggerLabel="閉じるボタンなしの例を開く"
        primaryLabel="閉じる"
        secondaryLabel=""
        showCloseButton={false}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "開いたときは、ドロワーの中へフォーカスを移します。\n閉じたときは、開いた場所へフォーカスを戻します。\nEscapeキーでは、どの形でも閉じられます。",
      },
      source: {
        code: [
          drawerCode({
            title: "背景を押しても閉じません",
            content:
              "入力の途中で誤って閉じないようにする場合は、背景を押しても閉じない形にできます。閉じるボタンとEscapeキーでは閉じられます。",
            triggerLabel: "閉じない背景の例を開く",
            primaryLabel: "分かりました",
            secondaryLabel: "",
            closeOnBackdrop: false,
          }),
          drawerCode({
            title: "閉じるボタンなし",
            content:
              "操作のボタンで閉じる場合は、右上の閉じるボタンを省けます。Escapeキーでは閉じられます。",
            triggerLabel: "閉じるボタンなしの例を開く",
            primaryLabel: "閉じる",
            secondaryLabel: "",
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
      <Drawer
        title="項目の詳細"
        content="今の一覧を離れずに、選んだ項目の詳細を確認できます。閉じると、一覧の位置はそのまま残ります。"
        triggerLabel="詳細を開く"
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
          "今の画面を離れずに、詳細や絞り込みを確認する場合に使います。\n閉じたときに、元の位置へ戻れる形にします。\n判断を止めて確認する場合は、Modalを使います。",
      },
      source: {
        code: drawerCode({
          title: "項目の詳細",
          content:
            "今の一覧を離れずに、選んだ項目の詳細を確認できます。閉じると、一覧の位置はそのまま残ります。",
          triggerLabel: "詳細を開く",
          primaryLabel: "閉じる",
          secondaryLabel: "",
          size: "lg",
        }),
        language: "jsx",
      },
    },
  },
};
