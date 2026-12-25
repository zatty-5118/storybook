const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const htmlSnippet = `<button class="c-button c-button--primary" type="button">
  保存する
</button>

<button class="c-button c-button--outline" type="button">
  キャンセル
</button>

<button class="c-button c-button--primary" type="button">
  <svg class="c-button__icon" aria-hidden="true" focusable="false">
    <!-- icon -->
  </svg>
  追加する
</button>

<button class="c-button c-button--primary" type="button" disabled aria-busy="true">
  <span class="c-button__spinner" aria-hidden="true"></span>
  送信中…
</button>`;

const cssSnippet = `.c-button {
  align-items: center;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--rd-control);
  box-sizing: border-box;
  color: var(--cl-text-primary);
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  font-size: 16px;
  font-weight: 700;
  gap: var(--sp-8);
  justify-content: center;
  line-height: 1.5;
  min-height: 48px;
  padding: 10px var(--sp-24);
  text-decoration: none;
  transition:
    background-color var(--mo-response) var(--mo-ease-standard),
    border-color var(--mo-response) var(--mo-ease-standard),
    color var(--mo-response) var(--mo-ease-standard),
    transform var(--mo-response) var(--mo-ease-standard);
}

.c-button--primary {
  background: var(--cl-blue-600);
  color: var(--cl-text-inverse);
}

.c-button--primary:hover {
  background: var(--cl-blue-700);
}

.c-button--primary:active {
  background: var(--cl-blue-800);
  transform: translateY(1px);
}

.c-button--secondary {
  background: var(--cl-blue-100);
  color: var(--cl-blue-800);
}

.c-button--secondary:hover {
  background: var(--cl-blue-200);
}

.c-button--outline {
  background: var(--cl-white-50);
  border-color: var(--cl-border-strong);
}

.c-button--outline:hover {
  background: var(--cl-gray-50);
}

.c-button--ghost {
  color: var(--cl-blue-800);
}

.c-button--ghost:hover {
  background: var(--cl-blue-100);
}

.c-button--danger {
  background: var(--cl-error-default);
  color: var(--cl-text-inverse);
}

.c-button--danger:hover {
  background: var(--cl-error-hover);
}

.c-button--sm {
  font-size: 14px;
  min-height: 44px;
  padding: var(--sp-8) var(--sp-16);
}

.c-button--lg {
  font-size: 18px;
  min-height: 56px;
  padding: 12px var(--sp-32);
}

.c-button:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

.c-button:disabled {
  background: var(--cl-gray-100);
  border-color: var(--cl-border-default);
  color: var(--cl-text-disabled);
  cursor: not-allowed;
  transform: none;
}

.c-button__icon {
  flex: none;
  height: 20px;
  width: 20px;
}

.c-button__spinner {
  animation: c-button-spin 800ms linear infinite;
  border: 2px solid rgb(255 255 255 / 0.45);
  border-radius: 50%;
  border-top-color: currentColor;
  box-sizing: border-box;
  flex: none;
  height: 20px;
  width: 20px;
}

@keyframes c-button-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .c-button {
    transition: none;
  }

  .c-button__spinner {
    animation-duration: 1600ms;
  }
}`;

const componentDescription = [
  "操作を実行するための部品です。",
  "移動だけが目的の場合は、リンクを使います。",
  "",
  "種類と大きさと状態の表し方は共通で固定します。",
  "押せる範囲は44px四方以上にし、Primaryは一番左に置きます。",
  "文言は「保存する」のように、動作が分かる形にします。",
  "",
  "Primaryの色はサイトごとに決めます。",
  "見本の青は一例で、色を替える時はホバーと押下も同じ色相の段階で揃えます。",
  "角丸を0にする方向も、Foundationsの段階として選べます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
  "",
  "## HTML",
  "",
  "```html",
  htmlSnippet,
  "```",
  "",
  "## CSS",
  "",
  "```css",
  cssSnippet,
  "```",
].join("\n");

const baseButtonStyle = {
  alignItems: "center",
  border: "1px solid transparent",
  borderRadius: "8px",
  boxSizing: "border-box",
  cursor: "pointer",
  display: "inline-flex",
  fontFamily: sansFamily,
  fontSize: "16px",
  fontWeight: 700,
  gap: "8px",
  justifyContent: "center",
  lineHeight: 1.5,
  minHeight: "48px",
  padding: "10px 24px",
  textDecoration: "none",
  transition:
    "background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), border-color 150ms cubic-bezier(0.22, 1, 0.36, 1), color 150ms cubic-bezier(0.22, 1, 0.36, 1), transform 150ms cubic-bezier(0.22, 1, 0.36, 1)",
};

const variantStyles = {
  primary: { background: "#227fb4", color: "#ffffff" },
  secondary: { background: "#e4eef4", color: "#154e6f" },
  outline: { background: "#ffffff", borderColor: "#999999", color: "#333333" },
  ghost: { background: "transparent", color: "#154e6f" },
  danger: { background: "#ec0000", color: "#ffffff" },
};

const sizeStyles = {
  sm: { fontSize: "14px", minHeight: "44px", padding: "8px 16px" },
  md: {},
  lg: { fontSize: "18px", minHeight: "56px", padding: "12px 32px" },
};

const stateStyleFor = (variant, state) => {
  if (state === "hover") {
    return {
      background:
        variant === "danger"
          ? "#ce0000"
          : variant === "primary"
            ? "#1c6692"
            : "#d7e7f0",
    };
  }
  if (state === "active") {
    return {
      background:
        variant === "danger"
          ? "#b00000"
          : variant === "primary"
            ? "#154e6f"
            : "#c5e0ef",
      transform: "translateY(1px)",
    };
  }
  if (state === "focus") {
    return { outline: "2px solid #227fb4", outlineOffset: "2px" };
  }
  if (state === "disabled") {
    return {
      background: "#eeeeee",
      borderColor: "#dddddd",
      color: "#999999",
      cursor: "not-allowed",
    };
  }
  return {};
};

const PlusIcon = () => (
  <svg
    aria-hidden="true"
    focusable="false"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const Spinner = () => (
  <>
    <style>
      {`@keyframes c-button-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .c-button__spinner { animation-duration: 1600ms !important; }
}`}
    </style>
    <span
      aria-hidden="true"
      className="c-button__spinner"
      style={{
        animation: "c-button-spin 800ms linear infinite",
        border: "2px solid rgb(255 255 255 / 0.45)",
        borderRadius: "50%",
        borderTopColor: "currentColor",
        boxSizing: "border-box",
        display: "inline-block",
        flex: "none",
        height: "20px",
        width: "20px",
      }}
    />
  </>
);

const Button = ({
  variant = "primary",
  size = "md",
  label = "保存する",
  disabled = false,
  loading = false,
  showIcon = false,
  state = "default",
}) => {
  const isDisabled = disabled || loading;
  const effectiveState = isDisabled && !loading ? "disabled" : state;
  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading ? "true" : undefined}
      style={{
        ...baseButtonStyle,
        ...variantStyles[variant],
        ...sizeStyles[size],
        ...stateStyleFor(variant, effectiveState),
        ...(isDisabled ? { cursor: "not-allowed" } : {}),
      }}
    >
      {loading ? <Spinner /> : showIcon ? <PlusIcon /> : null}
      {loading ? "送信中…" : label}
    </button>
  );
};

const rowStyle = {
  alignItems: "center",
  display: "flex",
  flexWrap: "wrap",
  fontFamily: sansFamily,
  gap: "16px",
};

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
};

const captionStyle = {
  color: "#666666",
  fontSize: "14px",
  lineHeight: 1.7,
  margin: 0,
};

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: componentDescription,
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost", "danger"],
      description: "ボタンの種類です。",
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
      description: "ボタンの大きさです。標準はmdです。",
    },
    label: {
      control: "text",
      description: "動作が分かる文言です。",
    },
    disabled: {
      control: "boolean",
      description: "押せない状態です。",
    },
    loading: {
      control: "boolean",
      description: "送信中など、処理が進んでいる状態です。",
    },
    showIcon: {
      control: "boolean",
      description: "文言の前に装飾アイコンを添えます。",
    },
    state: {
      control: false,
      table: { disable: true },
    },
  },
  args: {
    variant: "primary",
    size: "md",
    label: "保存する",
    disabled: false,
    loading: false,
    showIcon: false,
  },
};

export default meta;

export const Playground = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで種類と大きさと状態を切り替えて確認します。\n文言もその場で変えられます。",
      },
      source: {
        code: htmlSnippet,
        language: "html",
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={rowStyle}>
      <Button variant="primary" label="保存する" />
      <Button variant="secondary" label="下書き保存" />
      <Button variant="outline" label="キャンセル" />
      <Button variant="ghost" label="詳しく見る" />
      <Button variant="danger" label="削除する" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "主役はPrimaryを1つだけ置きます。\nDangerは削除など、結果が重い操作だけに使います。",
      },
      source: {
        code: [
          '<button class="c-button c-button--primary" type="button">保存する</button>',
          '<button class="c-button c-button--secondary" type="button">下書き保存</button>',
          '<button class="c-button c-button--outline" type="button">キャンセル</button>',
          '<button class="c-button c-button--ghost" type="button">詳しく見る</button>',
          '<button class="c-button c-button--danger" type="button">削除する</button>',
        ].join("\n"),
        language: "html",
      },
    },
  },
};

export const Sizes = {
  render: () => (
    <div style={rowStyle}>
      <Button size="sm" label="Small" />
      <Button size="md" label="Medium" />
      <Button size="lg" label="Large" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "標準はMediumです。\nSmallでも押せる範囲は44px四方を下回りません。",
      },
      source: {
        code: [
          '<button class="c-button c-button--primary c-button--sm" type="button">Small</button>',
          '<button class="c-button c-button--primary" type="button">Medium</button>',
          '<button class="c-button c-button--primary c-button--lg" type="button">Large</button>',
        ].join("\n"),
        language: "html",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={rowStyle}>
      <Button label="通常" />
      <Button label="ホバー" state="hover" />
      <Button label="押下" state="active" />
      <Button label="フォーカス" state="focus" />
      <Button label="無効" disabled />
      <Button label="送信中…" loading />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "状態は色だけでなく、輪郭や文言でも分かるようにします。\nフォーカスの輪郭は消しません。\n読み込み中は回転表示と進行中の文言を出し、disabledとaria-busyを付けます。",
      },
      source: {
        code: [
          "/* Hover */",
          ".c-button--primary:hover { background: var(--cl-blue-700); }",
          "",
          "/* Active */",
          ".c-button--primary:active {",
          "  background: var(--cl-blue-800);",
          "  transform: translateY(1px);",
          "}",
          "",
          "/* Focus */",
          ".c-button:focus-visible {",
          "  outline: 2px solid var(--cl-focus-ring);",
          "  outline-offset: 2px;",
          "}",
          "",
          "/* Disabled / Loading */",
          '<button class="c-button c-button--primary" type="button" disabled>無効</button>',
          '<button class="c-button c-button--primary" type="button" disabled aria-busy="true">',
          '  <span class="c-button__spinner" aria-hidden="true"></span>',
          "  送信中…",
          "</button>",
        ].join("\n"),
        language: "html",
      },
    },
  },
};

export const IconAndPlacement = {
  name: "Icon and Placement",
  render: () => (
    <div style={sectionStyle}>
      <div>
        <p style={captionStyle}>アイコンは文字の補助として添えます。</p>
        <div style={{ ...rowStyle, marginTop: "12px" }}>
          <Button label="追加する" showIcon />
          <Button variant="outline" label="追加する" showIcon />
        </div>
      </div>
      <div>
        <p style={captionStyle}>
          ボタンを並べる時はPrimaryを一番左に置きます。
        </p>
        <div style={{ ...rowStyle, marginTop: "12px" }}>
          <Button label="保存する" />
          <Button variant="outline" label="キャンセル" />
        </div>
      </div>
      <div>
        <p style={captionStyle}>
          削除の確認では、Dangerを左に置き、キャンセルを右に置きます。
        </p>
        <div style={{ ...rowStyle, marginTop: "12px" }}>
          <Button variant="danger" label="削除する" />
          <Button variant="outline" label="キャンセル" />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "アイコンだけでは意味を伝えず、動作の文言を必ず添えます。\n装飾のアイコンは読み上げの対象から外します。\n並び順は画面ごとに変えません。",
      },
      source: {
        code: [
          '<button class="c-button c-button--primary" type="button">',
          '  <svg class="c-button__icon" aria-hidden="true" focusable="false">',
          "    <!-- icon -->",
          "  </svg>",
          "  追加する",
          "</button>",
          "",
          '<button class="c-button c-button--primary" type="button">保存する</button>',
          '<button class="c-button c-button--outline" type="button">キャンセル</button>',
          "",
          '<button class="c-button c-button--danger" type="button">削除する</button>',
          '<button class="c-button c-button--outline" type="button">キャンセル</button>',
        ].join("\n"),
        language: "html",
      },
    },
  },
};
