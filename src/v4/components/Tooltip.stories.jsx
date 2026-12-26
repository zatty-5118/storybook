import { useEffect, useId, useState } from "react";
import { Info } from "lucide-react";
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

const cssSnippet = `.c-tooltip {
  display: inline-flex;
  position: relative;
}

.c-tooltip__trigger {
  align-items: center;
  background: transparent;
  border: 1px solid var(--cl-border-strong);
  border-radius: var(--rd-control);
  color: var(--cl-text-primary);
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  gap: var(--sp-8);
  justify-content: center;
  min-height: 44px;
  min-width: 44px;
  padding: var(--sp-8) var(--sp-16);
}

.c-tooltip__trigger:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

.c-tooltip__bubble {
  background: var(--cl-gray-900);
  border-radius: var(--rd-control);
  box-shadow: var(--sh-dropdown);
  box-sizing: border-box;
  color: var(--cl-text-inverse);
  font-size: 14px;
  line-height: 1.5;
  max-width: 280px;
  padding: var(--sp-8) var(--sp-12);
  pointer-events: none;
  position: absolute;
  transition: opacity var(--mo-response) var(--mo-ease-standard);
  width: max-content;
  z-index: var(--z-dropdown);
}

.c-tooltip__bubble--light {
  background: var(--cl-white-50);
  border: 1px solid var(--cl-border-default);
  color: var(--cl-text-primary);
}

.c-tooltip__bubble--top {
  bottom: calc(100% + var(--sp-8));
  left: 50%;
  transform: translateX(-50%);
}

.c-tooltip__bubble--bottom {
  left: 50%;
  top: calc(100% + var(--sp-8));
  transform: translateX(-50%);
}

.c-tooltip__bubble--left {
  right: calc(100% + var(--sp-8));
  top: 50%;
  transform: translateY(-50%);
}

.c-tooltip__bubble--right {
  left: calc(100% + var(--sp-8));
  top: 50%;
  transform: translateY(-50%);
}

.c-tooltip__arrow {
  background: inherit;
  height: 8px;
  position: absolute;
  transform: rotate(45deg);
  width: 8px;
}

.c-tooltip__bubble--top .c-tooltip__arrow {
  bottom: -4px;
  left: calc(50% - 4px);
}

.c-tooltip__bubble--bottom .c-tooltip__arrow {
  left: calc(50% - 4px);
  top: -4px;
}

.c-tooltip__bubble--left .c-tooltip__arrow {
  right: -4px;
  top: calc(50% - 4px);
}

.c-tooltip__bubble--right .c-tooltip__arrow {
  left: -4px;
  top: calc(50% - 4px);
}

@media (prefers-reduced-motion: reduce) {
  .c-tooltip__bubble {
    transition: none;
  }
}`;

const componentDescription = [
  "操作や項目の近くに、短い補足を重ねて示す部品です。",
  "普段は隠しておき、必要なときだけ確認できる場合に使います。",
  "",
  "マウスを重ねたときと、フォーカスを受けたときに表示します。",
  "Escapeキーで閉じられます。",
  "押せる範囲は44px以上にします。",
  "表示する位置は、placementで上と下と左と右から選びます。",
  "",
  "操作に必要な情報は、ツールチップの中だけに置きません。",
  "長い説明やリンクや操作を含む場合は、ページの中に示します。",
  "タッチ操作だけでは開けない形にしません。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と影と速さは、Foundationsのトークンを参照します。",
].join("\n");

const bubbleStyle = (placement, variant) => {
  const base = {
    background: variant === "light" ? "#ffffff" : "#111111",
    border: variant === "light" ? "1px solid #dddddd" : "1px solid transparent",
    borderRadius: "8px",
    boxShadow: "0 12px 32px rgb(0 0 0 / 0.18)",
    boxSizing: "border-box",
    color: variant === "light" ? "#333333" : "#ffffff",
    fontSize: "14px",
    lineHeight: 1.5,
    maxWidth: "280px",
    padding: "8px 12px",
    pointerEvents: "none",
    position: "absolute",
    textAlign: "left",
    width: "max-content",
    zIndex: 100,
  };
  if (placement === "bottom") {
    return { ...base, left: "50%", top: "calc(100% + 8px)", transform: "translateX(-50%)" };
  }
  if (placement === "left") {
    return { ...base, right: "calc(100% + 8px)", top: "50%", transform: "translateY(-50%)" };
  }
  if (placement === "right") {
    return { ...base, left: "calc(100% + 8px)", top: "50%", transform: "translateY(-50%)" };
  }
  return { ...base, bottom: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" };
};

const arrowStyle = (placement, variant) => {
  const base = {
    background: variant === "light" ? "#ffffff" : "#111111",
    height: "8px",
    position: "absolute",
    transform: "rotate(45deg)",
    width: "8px",
  };
  if (placement === "bottom") return { ...base, left: "calc(50% - 4px)", top: "-5px" };
  if (placement === "left") return { ...base, right: "-5px", top: "calc(50% - 4px)" };
  if (placement === "right") return { ...base, left: "-5px", top: "calc(50% - 4px)" };
  return { ...base, bottom: "-5px", left: "calc(50% - 4px)" };
};

const Tooltip = ({
  label = "補足を見る",
  content = "入力した内容は、送信するまで保存されません。",
  placement = "top",
  variant = "dark",
  defaultOpen = false,
  showArrow = true,
  showIcon = true,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const tooltipId = `c-tooltip-${generatedId}`;
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    setIsOpen(defaultOpen);
    setIsDismissed(false);
  }, [defaultOpen]);

  const open = () => {
    if (!isDismissed) setIsOpen(true);
  };
  const close = () => {
    setIsOpen(false);
    setIsDismissed(false);
  };

  return (
    <span
      style={{ display: "inline-flex", fontFamily: sansFamily, position: "relative" }}
      onMouseEnter={open}
      onMouseLeave={close}
    >
      <button
        type="button"
        aria-describedby={isOpen ? tooltipId : undefined}
        onFocus={open}
        onBlur={close}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setIsOpen(false);
            setIsDismissed(true);
          }
        }}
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
          gap: "8px",
          justifyContent: "center",
          lineHeight: 1.5,
          minHeight: "44px",
          minWidth: "44px",
          padding: "8px 16px",
        }}
      >
        {showIcon ? <Info aria-hidden="true" size={20} strokeWidth={2} /> : null}
        {label}
      </button>
      {isOpen ? (
        <span id={tooltipId} role="tooltip" style={bubbleStyle(placement, variant)}>
          {content}
          {showArrow ? <span aria-hidden="true" style={arrowStyle(placement, variant)} /> : null}
        </span>
      ) : null}
    </span>
  );
};

const tooltipCode = ({
  label = "補足を見る",
  content = "入力した内容は、送信するまで保存されません。",
  placement = "top",
  variant = "dark",
  defaultOpen = false,
  showArrow = true,
  showIcon = true,
} = {}) =>
  [
    "<Tooltip",
    `  label=${JSON.stringify(label)}`,
    `  content=${JSON.stringify(content)}`,
    `  placement=${JSON.stringify(placement)}`,
    `  variant=${JSON.stringify(variant)}`,
    `  defaultOpen={${defaultOpen}}`,
    `  showArrow={${showArrow}}`,
    `  showIcon={${showIcon}}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "flex",
  flexWrap: "wrap",
  fontFamily: sansFamily,
  gap: "64px 96px",
  justifyContent: "center",
  padding: "64px 96px",
};

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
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
    label: { control: "text", description: "開くボタンの文言です。" },
    content: { control: "text", description: "補足の文です。" },
    placement: {
      control: "select",
      options: ["top", "bottom", "left", "right"],
      description: "表示する位置です。",
    },
    variant: {
      control: "select",
      options: ["dark", "light"],
      description: "補足の見た目です。",
    },
    defaultOpen: {
      control: "boolean",
      description: "最初から表示している状態です。",
    },
    showArrow: {
      control: "boolean",
      description: "対象を指す小さな矢印を表示するかどうかです。",
    },
    showIcon: {
      control: "boolean",
      description: "ボタンのアイコンを表示するかどうかです。",
    },
  },
  args: {
    label: "補足を見る",
    content: "入力した内容は、送信するまで保存されません。",
    placement: "top",
    variant: "dark",
    defaultOpen: false,
    showArrow: true,
    showIcon: true,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで文言と表示する位置を切り替えて確認します。\nボタンにマウスを重ねるか、フォーカスを受けると表示します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => tooltipCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Tooltip label="上に表示" placement="top" />
      <Tooltip label="下に表示" placement="bottom" />
      <Tooltip label="左に表示" placement="left" />
      <Tooltip label="右に表示" placement="right" />
      <Tooltip label="明るい見た目" variant="light" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "基本の形は、対象の上に表示します。\n画面の端では、はみ出さない位置を選びます。\n明るい見た目は、暗い背景の上で使います。",
      },
      source: {
        code: [
          tooltipCode({ label: "上に表示", placement: "top" }),
          tooltipCode({ label: "下に表示", placement: "bottom" }),
          tooltipCode({ label: "左に表示", placement: "left" }),
          tooltipCode({ label: "右に表示", placement: "right" }),
          tooltipCode({ label: "明るい見た目", variant: "light" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <Tooltip label="最初から表示" defaultOpen />
      <Tooltip
        label="長い補足"
        content="補足は短くまとめます。説明が長くなる場合は、ツールチップに押し込まず、ページの中に示します。"
      />
      <Tooltip label="矢印なし" showArrow={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "マウスを重ねたときと、フォーカスを受けたときに表示します。\nEscapeキーで閉じられます。\n補足は短くまとめます。",
      },
      source: {
        code: [
          tooltipCode({ label: "最初から表示", defaultOpen: true }),
          tooltipCode({
            label: "長い補足",
            content:
              "補足は短くまとめます。説明が長くなる場合は、ツールチップに押し込まず、ページの中に示します。",
          }),
          tooltipCode({ label: "矢印なし", showArrow: false }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div style={sectionStyle}>
      <Tooltip
        label="保存について"
        content="下書きは、この端末の中だけに保存されます。"
        showIcon={false}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "普段は隠しておき、必要なときだけ確認できる補足に使います。\n操作に必要な情報は、ツールチップの中だけに置きません。\n長い説明は、ページの中に示します。",
      },
      source: {
        code: tooltipCode({
          label: "保存について",
          content: "下書きは、この端末の中だけに保存されます。",
          showIcon: false,
        }),
        language: "jsx",
      },
    },
  },
};
