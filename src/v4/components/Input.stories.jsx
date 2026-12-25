import { useId } from "react";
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
import { Search } from "lucide-react";

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-input {
  display: grid;
  gap: var(--sp-8);
}

.c-input__label {
  color: var(--cl-text-primary);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.c-input__required {
  color: var(--cl-error-default);
  font-weight: 700;
  margin-left: var(--sp-4);
}

.c-input__field {
  position: relative;
}

.c-input__control {
  background: var(--cl-white-50);
  border: 1px solid var(--cl-border-strong);
  border-radius: var(--rd-control);
  box-sizing: border-box;
  color: var(--cl-text-primary);
  font: inherit;
  font-size: 16px;
  line-height: 1.5;
  min-height: 44px;
  padding: 9px var(--sp-12);
  transition:
    border-color var(--mo-response) var(--mo-ease-standard),
    box-shadow var(--mo-response) var(--mo-ease-standard);
  width: 100%;
}

.c-input__control::placeholder {
  color: var(--cl-text-secondary);
}

.c-input__control:hover:not(:disabled):not([readonly]) {
  border-color: var(--cl-text-secondary);
}

.c-input__control:focus {
  border-color: var(--cl-focus-ring);
  box-shadow: 0 0 0 3px rgb(34 127 180 / 0.18);
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 1px;
}

.c-input__control:disabled {
  background: var(--cl-gray-50);
  border-color: var(--cl-border-default);
  color: var(--cl-text-disabled);
  cursor: not-allowed;
}

.c-input__control[readonly] {
  background: var(--cl-gray-50);
}

.c-input--error .c-input__control {
  border-color: var(--cl-error-default);
}

.c-input--error .c-input__control:focus {
  box-shadow: 0 0 0 3px rgb(236 0 0 / 0.14);
  outline-color: var(--cl-error-default);
}

.c-input--with-icon .c-input__control {
  padding-left: 40px;
}

.c-input__icon {
  color: var(--cl-text-secondary);
  height: 20px;
  left: var(--sp-12);
  pointer-events: none;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
}

.c-input__hint {
  color: var(--cl-text-secondary);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.c-input__error {
  color: var(--cl-error-default);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.7;
  margin: 0;
}

@media (prefers-reduced-motion: reduce) {
  .c-input__control {
    transition: none;
  }
}`;

const componentDescription = [
  "1行の文字を入力するための部品です。",
  "ラベルは入力欄の上に置き、常に見える形にします。",
  "",
  "入力欄の高さは44px以上にし、文字は16pxにします。",
  "必須は色だけでなく「必須」の文字でも示します。",
  "形式や入力例は、補足として入力欄の下に置きます。",
  "",
  "エラーは入力欄の近くに置き、理由と直し方を示します。",
  "エラー時はaria-invalidとaria-describedbyで入力欄と結び付けます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const wrapperStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "8px",
  maxWidth: "360px",
  width: "100%",
};

const labelStyle = {
  color: "#333333",
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: 1.5,
};

const fieldStyle = {
  position: "relative",
};

const controlStyle = {
  background: "#ffffff",
  border: "1px solid #999999",
  borderRadius: "8px",
  boxSizing: "border-box",
  color: "#333333",
  fontFamily: sansFamily,
  fontSize: "16px",
  lineHeight: 1.5,
  minHeight: "44px",
  padding: "9px 12px",
  transition:
    "border-color 150ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 150ms cubic-bezier(0.22, 1, 0.36, 1)",
  width: "100%",
};

const hintStyle = {
  color: "#666666",
  fontSize: "14px",
  lineHeight: 1.7,
  margin: 0,
};

const errorStyle = {
  color: "#ec0000",
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: 1.7,
  margin: 0,
};

const Input = ({
  type = "text",
  label = "名前",
  placeholder = "山田 太郎",
  defaultValue = "",
  required = false,
  disabled = false,
  readOnly = false,
  hint = "",
  error = "",
  showIcon = false,
  state = "default",
}) => {
  const generatedId = useId().replaceAll(":", "");
  const inputId = `c-input-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const stateStyle =
    state === "focus"
      ? {
          borderColor: error ? "#ec0000" : "#227fb4",
          boxShadow: error
            ? "0 0 0 3px rgb(236 0 0 / 0.14)"
            : "0 0 0 3px rgb(34 127 180 / 0.18)",
          outline: `2px solid ${error ? "#ec0000" : "#227fb4"}`,
          outlineOffset: "1px",
        }
      : {};

  return (
    <div style={wrapperStyle}>
      <label htmlFor={inputId} style={labelStyle}>
        {label}
        {required ? (
          <span style={{ color: "#ec0000", marginLeft: "4px" }}>必須</span>
        ) : null}
      </label>
      <div style={fieldStyle}>
        {showIcon ? (
          <Search
            aria-hidden="true"
            focusable="false"
            size={20}
            strokeWidth={2}
            style={{
              color: "#666666",
              left: "12px",
              pointerEvents: "none",
              position: "absolute",
              top: "50%",
              transform: "translateY(-50%)",
            }}
          />
        ) : null}
        <input
          id={inputId}
          type={type}
          placeholder={placeholder}
          defaultValue={defaultValue}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          style={{
            ...controlStyle,
            ...(showIcon ? { paddingLeft: "40px" } : {}),
            ...(error ? { borderColor: "#ec0000" } : {}),
            ...(disabled
              ? {
                  background: "#f7f7f7",
                  borderColor: "#dddddd",
                  color: "#999999",
                  cursor: "not-allowed",
                }
              : {}),
            ...(readOnly ? { background: "#f7f7f7" } : {}),
            ...stateStyle,
          }}
        />
      </div>
      {hint ? (
        <p id={hintId} style={hintStyle}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} style={errorStyle}>
          {error}
        </p>
      ) : null}
    </div>
  );
};

const inputCode = ({
  type = "text",
  label = "名前",
  placeholder = "山田 太郎",
  defaultValue = "",
  required = false,
  disabled = false,
  readOnly = false,
  hint = "",
  error = "",
  showIcon = false,
} = {}) =>
  [
    "<Input",
    `  type=${JSON.stringify(type)}`,
    `  label=${JSON.stringify(label)}`,
    `  placeholder=${JSON.stringify(placeholder)}`,
    `  defaultValue=${JSON.stringify(defaultValue)}`,
    `  required={${required}}`,
    `  disabled={${disabled}}`,
    `  readOnly={${readOnly}}`,
    `  hint=${JSON.stringify(hint)}`,
    `  error=${JSON.stringify(error)}`,
    `  showIcon={${showIcon}}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
  maxWidth: "360px",
  width: "100%",
};

const meta = {
  title: "Components/Input/Text",
  component: Input,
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
    type: {
      control: "select",
      options: ["text", "email", "password", "search", "tel", "url", "number"],
      description: "入力の種類です。内容に合うtypeを使います。",
    },
    label: {
      control: "text",
      description: "入力欄の上に置くラベルです。",
    },
    placeholder: {
      control: "text",
      description: "入力例です。ラベルの代わりには使いません。",
    },
    defaultValue: {
      control: "text",
      description: "初期値です。",
    },
    required: {
      control: "boolean",
      description: "必須の入力です。",
    },
    disabled: {
      control: "boolean",
      description: "入力できない状態です。",
    },
    readOnly: {
      control: "boolean",
      description: "値は読めるが変更できない状態です。",
    },
    hint: {
      control: "text",
      description: "形式や入力例を示す補足です。",
    },
    error: {
      control: "text",
      description: "理由と直し方を示すエラーメッセージです。",
    },
    showIcon: {
      control: "boolean",
      description: "入力欄の左に装飾アイコンを添えます。",
    },
    state: {
      control: false,
      table: { disable: true },
    },
  },
  args: {
    type: "text",
    label: "名前",
    placeholder: "山田 太郎",
    defaultValue: "",
    required: false,
    disabled: false,
    readOnly: false,
    hint: "",
    error: "",
    showIcon: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで種類とラベルと状態を切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => inputCode(storyContext.args),
      },
    },
  },
};

export const Types = {
  render: () => (
    <div style={sectionStyle}>
      <Input type="text" label="名前" placeholder="山田 太郎" />
      <Input
        type="email"
        label="メールアドレス"
        placeholder="name@example.com"
        hint="半角英数字で入力してください。"
      />
      <Input type="password" label="パスワード" placeholder="8文字以上" />
      <Input type="tel" label="電話番号" placeholder="090-1234-5678" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "内容に合うtypeを使うと、スマートフォンで適したキーボードが開きます。\nplaceholderは入力例であり、ラベルの代わりには使いません。",
      },
      source: {
        code: [
          inputCode({ type: "text", label: "名前", placeholder: "山田 太郎" }),
          inputCode({
            type: "email",
            label: "メールアドレス",
            placeholder: "name@example.com",
            hint: "半角英数字で入力してください。",
          }),
          inputCode({
            type: "password",
            label: "パスワード",
            placeholder: "8文字以上",
          }),
          inputCode({
            type: "tel",
            label: "電話番号",
            placeholder: "090-1234-5678",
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
      <Input label="通常" placeholder="山田 太郎" />
      <Input label="フォーカス" placeholder="山田 太郎" state="focus" />
      <Input label="入力済み" defaultValue="山田 太郎" />
      <Input label="読み取り専用" defaultValue="山田 太郎" readOnly />
      <Input label="無効" placeholder="山田 太郎" disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォーカスの輪郭は消しません。\n読み取り専用は値を読めますが変更できません。\n無効は入力も選択もできません。",
      },
      source: {
        code: [
          inputCode({ label: "通常", placeholder: "山田 太郎" }),
          inputCode({ label: "入力済み", defaultValue: "山田 太郎" }),
          inputCode({
            label: "読み取り専用",
            defaultValue: "山田 太郎",
            readOnly: true,
          }),
          inputCode({ label: "無効", placeholder: "山田 太郎", disabled: true }),
          "",
          "// フォーカスはCSSの:focusで表します。",
          "// 詳細はDocs末尾のCSSを参照してください。",
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Error = {
  render: () => (
    <div style={sectionStyle}>
      <Input
        type="email"
        label="メールアドレス"
        placeholder="name@example.com"
        defaultValue="name.example.com"
        required
        hint="半角英数字で入力してください。"
        error="メールアドレスの形式が正しくありません。@を含めて入力してください。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "エラーは色だけでなく、理由と直し方の文字でも示します。\n必須は「必須」の文字で示します。\n入力欄にはaria-invalidを付け、補足とエラーはaria-describedbyで結び付けます。",
      },
      source: {
        code: inputCode({
          type: "email",
          label: "メールアドレス",
          placeholder: "name@example.com",
          defaultValue: "name.example.com",
          required: true,
          hint: "半角英数字で入力してください。",
          error:
            "メールアドレスの形式が正しくありません。@を含めて入力してください。",
        }),
        language: "jsx",
      },
    },
  },
};

export const WithIcon = {
  name: "With Icon",
  render: () => (
    <div style={sectionStyle}>
      <Input
        type="search"
        label="キーワード"
        placeholder="検索する"
        showIcon
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "アイコンは入力内容の補助として添えます。\n装飾のアイコンは読み上げの対象から外します。\nラベルはアイコンがある場合も省略しません。",
      },
      source: {
        code: inputCode({
          type: "search",
          label: "キーワード",
          placeholder: "検索する",
          showIcon: true,
        }),
        language: "jsx",
      },
    },
  },
};
