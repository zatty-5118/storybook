import { useEffect, useState } from "react";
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
import { Hash, X } from "lucide-react";

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-tag {
  align-items: center;
  background: var(--cl-gray-100);
  border: 1px solid transparent;
  border-radius: var(--rd-pill);
  box-sizing: border-box;
  color: var(--cl-text-primary);
  display: inline-flex;
  font-size: 14px;
  font-weight: 700;
  gap: var(--sp-4);
  line-height: 1.5;
  min-height: 36px;
  padding: 4px var(--sp-12);
  text-decoration: none;
  transition:
    background-color var(--mo-response) var(--mo-ease-standard),
    border-color var(--mo-response) var(--mo-ease-standard),
    color var(--mo-response) var(--mo-ease-standard);
  white-space: nowrap;
}

.c-tag--sm {
  font-size: 12px;
  min-height: 28px;
  padding: 2px var(--sp-8);
}

.c-tag--primary {
  background: var(--cl-blue-100);
  color: var(--cl-info-hover);
}

.c-tag--outline {
  background: transparent;
  border-color: var(--cl-border-strong);
}

a.c-tag:hover,
button.c-tag:hover:not(:disabled) {
  background: var(--cl-gray-200);
}

a.c-tag--primary:hover,
button.c-tag--primary:hover:not(:disabled) {
  background: var(--cl-blue-200);
}

.c-tag--selected {
  background: var(--cl-info-default);
  border-color: var(--cl-info-default);
  color: var(--cl-text-inverse);
}

a.c-tag--selected:hover,
button.c-tag--selected:hover:not(:disabled) {
  background: var(--cl-info-hover);
}

.c-tag:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

.c-tag--disabled {
  color: var(--cl-text-disabled);
  cursor: not-allowed;
}

.c-tag__icon {
  flex: none;
}

.c-tag__remove {
  align-items: center;
  background: transparent;
  border: 0;
  border-radius: var(--rd-pill);
  color: inherit;
  cursor: pointer;
  display: inline-flex;
  flex: none;
  height: 24px;
  justify-content: center;
  margin-right: calc(var(--sp-4) * -1);
  padding: 0;
  width: 24px;
}

.c-tag__remove:hover:not(:disabled) {
  background: rgb(0 0 0 / 0.08);
}

.c-tag__remove:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 1px;
}

.c-tag__remove:disabled {
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .c-tag {
    transition: none;
  }
}`;

const componentDescription = [
  "分類やキーワードを示し、絞り込みや移動の手がかりにするための部品です。",
  "記事や一覧の項目に添えて、関連する内容へ進めるようにします。",
  "",
  "状態だけを示す場合はBadgeを使い、Tagは分類とキーワードに使います。",
  "選ばれている状態は、色だけでなく太さや印でも分かる形にします。",
  "取り除ける場合は、文言とは別に取り除くためのボタンを置きます。",
  "",
  "同じ画面では、同じ分類に同じ見た目を使います。",
  "数が多い場合は、重要なものから並べて間隔をそろえます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const variantStyles = {
  neutral: { background: "#eeeeee", color: "#333333" },
  primary: { background: "#e4eef4", color: "#154e6f" },
  outline: {
    background: "transparent",
    borderColor: "#999999",
    color: "#333333",
  },
};

const Tag = ({
  variant = "neutral",
  size = "md",
  label = "デザイン",
  href = "",
  selected = false,
  disabled = false,
  removable = false,
  showIcon = false,
}) => {
  const [removed, setRemoved] = useState(false);
  const [isSelected, setIsSelected] = useState(selected);

  useEffect(() => {
    setRemoved(false);
  }, [label, removable]);

  useEffect(() => {
    setIsSelected(selected);
  }, [selected]);

  if (removed) {
    return null;
  }

  const small = size === "sm";
  const style = {
    alignItems: "center",
    border: "1px solid transparent",
    borderRadius: "9999px",
    boxSizing: "border-box",
    cursor: disabled ? "not-allowed" : href || removable ? "pointer" : "default",
    display: "inline-flex",
    fontFamily: sansFamily,
    fontSize: small ? "12px" : "14px",
    fontWeight: 700,
    gap: "4px",
    lineHeight: 1.5,
    minHeight: small ? "28px" : "36px",
    padding: small ? "2px 8px" : "4px 12px",
    textDecoration: "none",
    transition:
      "background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), border-color 150ms cubic-bezier(0.22, 1, 0.36, 1), color 150ms cubic-bezier(0.22, 1, 0.36, 1)",
    whiteSpace: "nowrap",
    ...variantStyles[variant],
    ...(isSelected
      ? {
          background: "#1c6692",
          borderColor: "#1c6692",
          color: "#ffffff",
        }
      : {}),
    ...(disabled ? { color: "#999999" } : {}),
  };

  const content = (
    <>
      {showIcon ? (
        <Hash aria-hidden="true" size={small ? 14 : 16} strokeWidth={2} />
      ) : null}
      <span>{label}</span>
      {removable ? (
        <button
          type="button"
          aria-label={`${label}を取り除く`}
          disabled={disabled}
          onClick={() => setRemoved(true)}
          style={{
            alignItems: "center",
            background: "transparent",
            border: 0,
            borderRadius: "9999px",
            color: "inherit",
            cursor: disabled ? "not-allowed" : "pointer",
            display: "inline-flex",
            flex: "none",
            height: "24px",
            justifyContent: "center",
            marginRight: "-4px",
            padding: 0,
            width: "24px",
          }}
        >
          <X aria-hidden="true" size={14} strokeWidth={2} />
        </button>
      ) : null}
    </>
  );

  if (href && !removable) {
    return (
      <a
        href={href}
        aria-current={isSelected ? "true" : undefined}
        aria-disabled={disabled || undefined}
        onClick={(event) => {
          event.preventDefault();
          if (!disabled) {
            setIsSelected((current) => !current);
          }
        }}
        style={style}
      >
        {content}
      </a>
    );
  }

  return <span style={style}>{content}</span>;
};

const tagCode = ({
  variant = "neutral",
  size = "md",
  label = "デザイン",
  href = "",
  selected = false,
  disabled = false,
  removable = false,
  showIcon = false,
} = {}) =>
  [
    "<Tag",
    `  variant=${JSON.stringify(variant)}`,
    `  size=${JSON.stringify(size)}`,
    `  label=${JSON.stringify(label)}`,
    `  href=${JSON.stringify(href)}`,
    `  selected={${selected}}`,
    `  disabled={${disabled}}`,
    `  removable={${removable}}`,
    `  showIcon={${showIcon}}`,
    "/>",
  ].join("\n");

const rowStyle = {
  alignItems: "center",
  display: "flex",
  flexWrap: "wrap",
  fontFamily: sansFamily,
  gap: "8px",
};

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "16px",
  justifyItems: "start",
};

const usageStyle = {
  color: "#333333",
  display: "grid",
  fontSize: "16px",
  gap: "8px",
  lineHeight: 1.7,
};

const meta = {
  title: "Components/Tag",
  component: Tag,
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
      control: "radio",
      options: ["neutral", "primary", "outline"],
      description: "面と枠線の見せ方です。",
    },
    size: {
      control: "radio",
      options: ["sm", "md"],
      description: "文字と余白の大きさです。",
    },
    label: {
      control: "text",
      description: "分類やキーワードを示す文言です。",
    },
    href: {
      control: "text",
      description: "関連する内容へのリンク先です。空の場合はリンクにしません。",
    },
    selected: {
      control: "boolean",
      description: "絞り込みなどで選ばれている状態です。",
    },
    disabled: {
      control: "boolean",
      description: "選べない状態です。",
    },
    removable: {
      control: "boolean",
      description: "取り除くためのボタンを表示します。",
    },
    showIcon: {
      control: "boolean",
      description: "文言の前にアイコンを表示します。",
    },
  },
  args: {
    variant: "neutral",
    size: "md",
    label: "デザイン",
    href: "",
    selected: false,
    disabled: false,
    removable: false,
    showIcon: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで見せ方と文言と状態を切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => tagCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={rowStyle}>
      <Tag variant="neutral" label="デザイン" />
      <Tag variant="primary" label="フロントエンド" />
      <Tag variant="outline" label="アクセシビリティ" />
      <Tag variant="neutral" label="React" showIcon />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "基本は薄い面にします。\n強調したい分類だけに色の面を使います。\n枠線は、面の色を増やしたくない時に使います。",
      },
      source: {
        code: [
          tagCode({ variant: "neutral", label: "デザイン" }),
          tagCode({ variant: "primary", label: "フロントエンド" }),
          tagCode({ variant: "outline", label: "アクセシビリティ" }),
          tagCode({ variant: "neutral", label: "React", showIcon: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <div style={rowStyle}>
        <Tag label="通常" href="/tags/design" />
        <Tag label="選択中" href="/tags/frontend" selected />
        <Tag label="選べない" href="/tags/archive" disabled />
      </div>
      <div style={rowStyle}>
        <Tag label="デザイン" removable />
        <Tag label="React" variant="primary" removable />
        <Tag label="CSS" variant="outline" removable disabled />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選択中は濃い面にして、選ばれていないものと区別します。\n取り除けるものは、右側のボタンで取り除けます。\n選べないものは、色を落として操作できないことを示します。",
      },
      source: {
        code: [
          tagCode({ label: "通常", href: "/tags/design" }),
          tagCode({ label: "選択中", href: "/tags/frontend", selected: true }),
          tagCode({ label: "選べない", href: "/tags/archive", disabled: true }),
          tagCode({ label: "デザイン", removable: true }),
          tagCode({ label: "React", variant: "primary", removable: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Sizes = {
  render: () => (
    <div style={rowStyle}>
      <Tag size="sm" label="小さい" />
      <Tag size="md" label="標準" />
      <Tag size="sm" variant="primary" label="React" showIcon />
      <Tag size="md" variant="primary" label="React" showIcon />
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
          tagCode({ size: "sm", label: "小さい" }),
          tagCode({ size: "md", label: "標準" }),
          tagCode({
            size: "sm",
            variant: "primary",
            label: "React",
            showIcon: true,
          }),
          tagCode({
            size: "md",
            variant: "primary",
            label: "React",
            showIcon: true,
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
      <div style={usageStyle}>
        <span>記事の分類</span>
        <div style={rowStyle}>
          <Tag label="デザイン" href="/tags/design" />
          <Tag label="フロントエンド" href="/tags/frontend" />
          <Tag label="アクセシビリティ" href="/tags/accessibility" />
        </div>
      </div>
      <div style={usageStyle}>
        <span>絞り込みの条件</span>
        <div style={rowStyle}>
          <Tag label="React" selected removable />
          <Tag label="CSS" removable />
          <Tag label="Storybook" removable />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "記事の分類は、関連する記事へ進めるリンクにします。\n絞り込みの条件は、取り除ける形にして現在の条件を示します。\n並べる時は間隔をそろえ、折り返しても読みやすくします。",
      },
      source: {
        code: [
          tagCode({ label: "デザイン", href: "/tags/design" }),
          tagCode({ label: "React", selected: true, removable: true }),
          tagCode({ label: "CSS", removable: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
