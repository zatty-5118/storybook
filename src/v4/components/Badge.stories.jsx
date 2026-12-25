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
import { Check, Info, Sparkles, Tag, TriangleAlert, X } from "lucide-react";

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-badge {
  align-items: center;
  border: 1px solid transparent;
  border-radius: var(--rd-pill);
  box-sizing: border-box;
  display: inline-flex;
  font-size: 14px;
  font-weight: 700;
  gap: var(--sp-4);
  line-height: 1.5;
  min-height: 28px;
  padding: 2px var(--sp-12);
  white-space: nowrap;
}

.c-badge--sm {
  font-size: 12px;
  min-height: 24px;
  padding: 1px var(--sp-8);
}

.c-badge--neutral.c-badge--solid {
  background: var(--cl-text-primary);
  color: var(--cl-text-inverse);
}

.c-badge--primary.c-badge--solid {
  background: var(--cl-info-default);
  color: var(--cl-text-inverse);
}

.c-badge--success.c-badge--solid {
  background: var(--cl-success-hover);
  color: var(--cl-text-inverse);
}

.c-badge--warning.c-badge--solid {
  background: var(--cl-warning-default);
  color: var(--cl-text-inverse);
}

.c-badge--error.c-badge--solid {
  background: var(--cl-error-hover);
  color: var(--cl-text-inverse);
}

.c-badge--info.c-badge--solid {
  background: var(--cl-info-hover);
  color: var(--cl-text-inverse);
}

.c-badge--neutral.c-badge--soft {
  background: var(--cl-gray-100);
  color: var(--cl-text-primary);
}

.c-badge--primary.c-badge--soft,
.c-badge--info.c-badge--soft {
  background: var(--cl-blue-100);
  color: var(--cl-info-hover);
}

.c-badge--success.c-badge--soft {
  background: var(--cl-green-100);
  color: var(--cl-green-800);
}

.c-badge--warning.c-badge--soft {
  background: var(--cl-yellow-100);
  color: var(--cl-yellow-800);
}

.c-badge--error.c-badge--soft {
  background: var(--cl-red-100);
  color: var(--cl-red-800);
}

.c-badge--outline {
  background: transparent;
}

.c-badge--neutral.c-badge--outline {
  border-color: var(--cl-border-strong);
  color: var(--cl-text-primary);
}

.c-badge--primary.c-badge--outline,
.c-badge--info.c-badge--outline {
  border-color: var(--cl-info-default);
  color: var(--cl-info-hover);
}

.c-badge--success.c-badge--outline {
  border-color: var(--cl-success-default);
  color: var(--cl-success-hover);
}

.c-badge--warning.c-badge--outline {
  border-color: var(--cl-warning-default);
  color: var(--cl-warning-hover);
}

.c-badge--error.c-badge--outline {
  border-color: var(--cl-error-default);
  color: var(--cl-error-hover);
}

.c-badge__dot {
  background: currentColor;
  border-radius: var(--rd-pill);
  flex: none;
  height: 8px;
  width: 8px;
}

.c-badge__icon {
  flex: none;
}`;

const componentDescription = [
  "状態や分類を、短い文言で示すための部品です。",
  "見出しや一覧の項目に添えて、違いをひと目で分かるようにします。",
  "",
  "文言だけで意味が伝わる形にし、色だけに頼りません。",
  "状態を示す場合は、色と文言と印を組み合わせます。",
  "押せる要素にはせず、操作が必要な場合はボタンやリンクを使います。",
  "",
  "強調したいものだけに濃い面を使い、並べる時は薄い面を基本にします。",
  "同じ画面では、同じ意味に同じ色を使います。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白は、Foundationsのトークンを参照します。",
].join("\n");

const variantIcons = {
  neutral: Tag,
  primary: Sparkles,
  success: Check,
  warning: TriangleAlert,
  error: X,
  info: Info,
};

const solidStyles = {
  neutral: { background: "#333333", color: "#ffffff" },
  primary: { background: "#1c6692", color: "#ffffff" },
  success: { background: "#197a4b", color: "#ffffff" },
  warning: { background: "#8a5a00", color: "#ffffff" },
  error: { background: "#ce0000", color: "#ffffff" },
  info: { background: "#154e6f", color: "#ffffff" },
};

const softStyles = {
  neutral: { background: "#eeeeee", color: "#333333" },
  primary: { background: "#e4eef4", color: "#154e6f" },
  success: { background: "#e9f2e6", color: "#356520" },
  warning: { background: "#fbf0c4", color: "#785504" },
  error: { background: "#f4e7e4", color: "#953518" },
  info: { background: "#e4eef4", color: "#154e6f" },
};

const outlineStyles = {
  neutral: { borderColor: "#999999", color: "#333333" },
  primary: { borderColor: "#1c6692", color: "#154e6f" },
  success: { borderColor: "#259d63", color: "#197a4b" },
  warning: { borderColor: "#8a5a00", color: "#6b4500" },
  error: { borderColor: "#ec0000", color: "#ce0000" },
  info: { borderColor: "#1c6692", color: "#154e6f" },
};

const appearanceStyles = {
  solid: solidStyles,
  soft: softStyles,
  outline: outlineStyles,
};

const Badge = ({
  variant = "neutral",
  appearance = "soft",
  size = "md",
  label = "新着",
  showDot = false,
  showIcon = false,
}) => {
  const Icon = variantIcons[variant];
  const small = size === "sm";
  return (
    <span
      style={{
        alignItems: "center",
        border: "1px solid transparent",
        borderRadius: "9999px",
        boxSizing: "border-box",
        display: "inline-flex",
        fontFamily: sansFamily,
        fontSize: small ? "12px" : "14px",
        fontWeight: 700,
        gap: "4px",
        lineHeight: 1.5,
        minHeight: small ? "24px" : "28px",
        padding: small ? "1px 8px" : "2px 12px",
        whiteSpace: "nowrap",
        ...appearanceStyles[appearance][variant],
      }}
    >
      {showDot ? (
        <span
          aria-hidden="true"
          style={{
            background: "currentColor",
            borderRadius: "9999px",
            flex: "none",
            height: "8px",
            width: "8px",
          }}
        />
      ) : null}
      {showIcon ? (
        <Icon aria-hidden="true" size={small ? 14 : 16} strokeWidth={2} />
      ) : null}
      {label}
    </span>
  );
};

const badgeCode = ({
  variant = "neutral",
  appearance = "soft",
  size = "md",
  label = "新着",
  showDot = false,
  showIcon = false,
} = {}) =>
  [
    "<Badge",
    `  variant=${JSON.stringify(variant)}`,
    `  appearance=${JSON.stringify(appearance)}`,
    `  size=${JSON.stringify(size)}`,
    `  label=${JSON.stringify(label)}`,
    `  showDot={${showDot}}`,
    `  showIcon={${showIcon}}`,
    "/>",
  ].join("\n");

const rowStyle = {
  alignItems: "center",
  display: "flex",
  flexWrap: "wrap",
  fontFamily: sansFamily,
  gap: "12px",
};

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "16px",
  justifyItems: "start",
};

const usageRowStyle = {
  alignItems: "center",
  color: "#333333",
  display: "flex",
  flexWrap: "wrap",
  fontSize: "16px",
  gap: "8px",
  lineHeight: 1.7,
};

const meta = {
  title: "Components/Badge",
  component: Badge,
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
    variant: {
      control: "select",
      options: ["neutral", "primary", "success", "warning", "error", "info"],
      description: "意味に合わせた色の種類です。",
    },
    appearance: {
      control: "radio",
      options: ["solid", "soft", "outline"],
      description: "濃い面、薄い面、枠線の見せ方です。",
    },
    size: {
      control: "radio",
      options: ["sm", "md"],
      description: "文字と余白の大きさです。",
    },
    label: {
      control: "text",
      description: "状態や分類を示す短い文言です。",
    },
    showDot: {
      control: "boolean",
      description: "文言の前に丸い印を表示します。",
    },
    showIcon: {
      control: "boolean",
      description: "意味に合わせたアイコンを表示します。",
    },
  },
  args: {
    variant: "primary",
    appearance: "soft",
    size: "md",
    label: "新着",
    showDot: false,
    showIcon: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで種類と見せ方と文言を切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => badgeCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={rowStyle}>
      <Badge variant="neutral" label="分類" />
      <Badge variant="primary" label="新着" />
      <Badge variant="success" label="完了" showIcon />
      <Badge variant="warning" label="確認中" showIcon />
      <Badge variant="error" label="エラー" showIcon />
      <Badge variant="info" label="お知らせ" showIcon />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "分類には落ち着いた色を使います。\n完了やエラーなどの状態は、意味に合う色と文言で示します。\n色だけでは伝わらないため、文言を必ず添えます。",
      },
      source: {
        code: [
          badgeCode({ variant: "neutral", label: "分類" }),
          badgeCode({ variant: "primary", label: "新着" }),
          badgeCode({ variant: "success", label: "完了", showIcon: true }),
          badgeCode({ variant: "warning", label: "確認中", showIcon: true }),
          badgeCode({ variant: "error", label: "エラー", showIcon: true }),
          badgeCode({ variant: "info", label: "お知らせ", showIcon: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Appearance = {
  render: () => (
    <div style={sectionStyle}>
      <div style={rowStyle}>
        <Badge variant="primary" appearance="solid" label="濃い面" />
        <Badge variant="success" appearance="solid" label="完了" showIcon />
        <Badge variant="error" appearance="solid" label="エラー" showIcon />
      </div>
      <div style={rowStyle}>
        <Badge variant="primary" appearance="soft" label="薄い面" />
        <Badge variant="success" appearance="soft" label="完了" showIcon />
        <Badge variant="error" appearance="soft" label="エラー" showIcon />
      </div>
      <div style={rowStyle}>
        <Badge variant="primary" appearance="outline" label="枠線" />
        <Badge variant="success" appearance="outline" label="完了" showIcon />
        <Badge variant="error" appearance="outline" label="エラー" showIcon />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "濃い面は、特に目立たせたいものだけに使います。\n薄い面は、並べる時の基本にします。\n枠線は、面の色を増やしたくない時に使います。",
      },
      source: {
        code: [
          badgeCode({ variant: "primary", appearance: "solid", label: "濃い面" }),
          badgeCode({ variant: "primary", appearance: "soft", label: "薄い面" }),
          badgeCode({ variant: "primary", appearance: "outline", label: "枠線" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Sizes = {
  render: () => (
    <div style={rowStyle}>
      <Badge size="sm" label="小さい" />
      <Badge size="md" label="標準" />
      <Badge size="sm" variant="success" label="完了" showDot />
      <Badge size="md" variant="success" label="完了" showDot />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "標準は14pxの文字にします。\n小さい方は、表や一覧の中で添える時に使います。\n最小の文字は12pxを下回りません。",
      },
      source: {
        code: [
          badgeCode({ size: "sm", label: "小さい" }),
          badgeCode({ size: "md", label: "標準" }),
          badgeCode({ size: "sm", variant: "success", label: "完了", showDot: true }),
          badgeCode({ size: "md", variant: "success", label: "完了", showDot: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div style={sectionStyle}>
      <div style={usageRowStyle}>
        <span>デザインガイドライン</span>
        <Badge variant="primary" label="更新" />
      </div>
      <div style={usageRowStyle}>
        <span>申請の状態</span>
        <Badge variant="warning" label="確認中" showDot />
      </div>
      <div style={usageRowStyle}>
        <span>未読のお知らせ</span>
        <Badge variant="error" appearance="solid" size="sm" label="3件" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "見出しや項目名の横に置き、主役の文字より目立たせすぎません。\n件数を示す場合は、数字だけでなく単位も添えます。\n状態は色と文言の両方で伝えます。",
      },
      source: {
        code: [
          badgeCode({ variant: "primary", label: "更新" }),
          badgeCode({ variant: "warning", label: "確認中", showDot: true }),
          badgeCode({
            variant: "error",
            appearance: "solid",
            size: "sm",
            label: "3件",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
