import { useEffect, useId, useState } from "react";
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

const cssSnippet = `.c-textarea {
  display: grid;
  gap: var(--sp-8);
}

.c-textarea__label {
  color: var(--cl-text-primary);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.c-textarea__required {
  color: var(--cl-error-default);
  font-weight: 700;
  margin-left: var(--sp-4);
}

.c-textarea__control {
  background: var(--cl-white-50);
  border: 1px solid var(--cl-border-strong);
  border-radius: var(--rd-control);
  box-sizing: border-box;
  color: var(--cl-text-primary);
  font: inherit;
  font-size: 16px;
  line-height: 1.5;
  min-height: 44px;
  padding: var(--sp-12);
  resize: vertical;
  transition:
    border-color var(--mo-response) var(--mo-ease-standard),
    box-shadow var(--mo-response) var(--mo-ease-standard);
  width: 100%;
}

.c-textarea__control::placeholder {
  color: var(--cl-text-secondary);
}

.c-textarea__control:hover:not(:disabled):not([readonly]) {
  border-color: var(--cl-text-secondary);
}

.c-textarea__control:focus {
  border-color: var(--cl-focus-ring);
  box-shadow: 0 0 0 3px rgb(34 127 180 / 0.18);
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 1px;
}

.c-textarea__control:disabled {
  background: var(--cl-gray-50);
  border-color: var(--cl-border-default);
  color: var(--cl-text-disabled);
  cursor: not-allowed;
  resize: none;
}

.c-textarea__control[readonly] {
  background: var(--cl-gray-50);
}

.c-textarea--error .c-textarea__control {
  border-color: var(--cl-error-default);
}

.c-textarea--error .c-textarea__control:focus {
  box-shadow: 0 0 0 3px rgb(236 0 0 / 0.14);
  outline-color: var(--cl-error-default);
}

.c-textarea__footer {
  align-items: start;
  display: flex;
  gap: var(--sp-16);
  justify-content: space-between;
}

.c-textarea__messages {
  display: grid;
  gap: var(--sp-4);
}

.c-textarea__hint {
  color: var(--cl-text-secondary);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.c-textarea__error {
  color: var(--cl-error-default);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.7;
  margin: 0;
}

.c-textarea__count {
  color: var(--cl-text-secondary);
  flex-shrink: 0;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  line-height: 1.7;
  margin: 0 0 0 auto;
}

@media (prefers-reduced-motion: reduce) {
  .c-textarea__control {
    transition: none;
  }
}`;

const componentDescription = [
  "複数行の文字を入力するための部品です。",
  "ラベルは入力欄の上に置き、常に見える形にします。",
  "",
  "文字は16pxにし、行数は内容の量に合わせて決めます。",
  "必須は色だけでなく「必須」の文字でも示します。",
  "入力の目安は、補足として入力欄の下に置きます。",
  "",
  "文字数の上限がある場合は、上限と現在の文字数を示します。",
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
  maxWidth: "640px",
  width: "min(640px, 90vw)",
};

const labelStyle = {
  color: "#333333",
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: 1.5,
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
  padding: "12px",
  resize: "vertical",
  transition:
    "border-color 150ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 150ms cubic-bezier(0.22, 1, 0.36, 1)",
  width: "100%",
};

const footerStyle = {
  alignItems: "start",
  display: "flex",
  gap: "16px",
  justifyContent: "space-between",
};

const messagesStyle = {
  display: "grid",
  gap: "4px",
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

const countStyle = {
  color: "#666666",
  flexShrink: 0,
  fontSize: "14px",
  fontVariantNumeric: "tabular-nums",
  lineHeight: 1.7,
  margin: "0 0 0 auto",
};

const Textarea = ({
  label = "お問い合わせ内容",
  placeholder = "ご質問やご相談の内容を入力してください",
  defaultValue = "",
  rows = 4,
  maxLength = 0,
  showCount = false,
  required = false,
  disabled = false,
  readOnly = false,
  hint = "",
  error = "",
  state = "default",
}) => {
  const generatedId = useId().replaceAll(":", "");
  const textareaId = `c-textarea-${generatedId}`;
  const hintId = hint ? `${textareaId}-hint` : undefined;
  const errorId = error ? `${textareaId}-error` : undefined;
  const countId = showCount ? `${textareaId}-count` : undefined;
  const describedBy =
    [hintId, errorId, countId].filter(Boolean).join(" ") || undefined;
  const [value, setValue] = useState(defaultValue);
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

  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  return (
    <div style={wrapperStyle}>
      <label htmlFor={textareaId} style={labelStyle}>
        {label}
        {required ? (
          <span style={{ color: "#ec0000", marginLeft: "4px" }}>必須</span>
        ) : null}
      </label>
      <textarea
        id={textareaId}
        placeholder={placeholder}
        value={value}
        rows={rows}
        maxLength={maxLength > 0 ? maxLength : undefined}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        onChange={(event) => setValue(event.target.value)}
        style={{
          ...controlStyle,
          ...(error ? { borderColor: "#ec0000" } : {}),
          ...(disabled
            ? {
                background: "#f7f7f7",
                borderColor: "#dddddd",
                color: "#999999",
                cursor: "not-allowed",
                resize: "none",
              }
            : {}),
          ...(readOnly ? { background: "#f7f7f7" } : {}),
          ...stateStyle,
        }}
      />
      {hint || error || showCount ? (
        <div style={footerStyle}>
          <div style={messagesStyle}>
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
          {showCount ? (
            <p id={countId} style={countStyle}>
              {maxLength > 0
                ? `${value.length} / ${maxLength}`
                : `${value.length}`}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

const textareaCode = ({
  label = "お問い合わせ内容",
  placeholder = "ご質問やご相談の内容を入力してください",
  defaultValue = "",
  rows = 4,
  maxLength = 0,
  showCount = false,
  required = false,
  disabled = false,
  readOnly = false,
  hint = "",
  error = "",
} = {}) =>
  [
    "<Textarea",
    `  label=${JSON.stringify(label)}`,
    `  placeholder=${JSON.stringify(placeholder)}`,
    `  defaultValue=${JSON.stringify(defaultValue)}`,
    `  rows={${rows}}`,
    `  maxLength={${maxLength}}`,
    `  showCount={${showCount}}`,
    `  required={${required}}`,
    `  disabled={${disabled}}`,
    `  readOnly={${readOnly}}`,
    `  hint=${JSON.stringify(hint)}`,
    `  error=${JSON.stringify(error)}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
  maxWidth: "640px",
  width: "min(640px, 90vw)",
};

const meta = {
  title: "Components/Input/Textarea",
  component: Textarea,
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
    rows: {
      control: { type: "number", min: 1, max: 12 },
      description: "最初に見せる行数です。",
    },
    maxLength: {
      control: { type: "number", min: 0 },
      description: "入力できる文字数の上限です。0の場合は上限を付けません。",
    },
    showCount: {
      control: "boolean",
      description: "現在の文字数を入力欄の下に示します。",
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
      description: "入力の目安を示す補足です。",
    },
    error: {
      control: "text",
      description: "理由と直し方を示すエラーメッセージです。",
    },
    state: {
      control: false,
      table: { disable: true },
    },
  },
  args: {
    label: "お問い合わせ内容",
    placeholder: "ご質問やご相談の内容を入力してください",
    defaultValue: "",
    rows: 4,
    maxLength: 0,
    showCount: false,
    required: false,
    disabled: false,
    readOnly: false,
    hint: "",
    error: "",
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsでラベルと行数と状態を切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => textareaCode(storyContext.args),
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <Textarea
        label="通常"
        placeholder="ご質問やご相談の内容を入力してください"
      />
      <Textarea
        label="フォーカス"
        placeholder="ご質問やご相談の内容を入力してください"
        state="focus"
      />
      <Textarea
        label="入力済み"
        defaultValue="来月の予定について確認したいことがあります。"
      />
      <Textarea
        label="読み取り専用"
        defaultValue="来月の予定について確認したいことがあります。"
        readOnly
      />
      <Textarea
        label="無効"
        placeholder="ご質問やご相談の内容を入力してください"
        disabled
      />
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
          textareaCode({
            label: "通常",
            placeholder: "ご質問やご相談の内容を入力してください",
          }),
          textareaCode({
            label: "入力済み",
            defaultValue: "来月の予定について確認したいことがあります。",
          }),
          textareaCode({
            label: "読み取り専用",
            defaultValue: "来月の予定について確認したいことがあります。",
            readOnly: true,
          }),
          textareaCode({
            label: "無効",
            placeholder: "ご質問やご相談の内容を入力してください",
            disabled: true,
          }),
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
      <Textarea
        label="お問い合わせ内容"
        placeholder="ご質問やご相談の内容を入力してください"
        defaultValue="質問です"
        required
        hint="10文字以上で入力してください。"
        error="入力が短すぎます。内容をもう少し詳しく入力してください。"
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
        code: textareaCode({
          label: "お問い合わせ内容",
          placeholder: "ご質問やご相談の内容を入力してください",
          defaultValue: "質問です",
          required: true,
          hint: "10文字以上で入力してください。",
          error:
            "入力が短すぎます。内容をもう少し詳しく入力してください。",
        }),
        language: "jsx",
      },
    },
  },
};

export const CharacterCount = {
  name: "Character Count",
  render: () => (
    <div style={sectionStyle}>
      <Textarea
        label="自己紹介"
        placeholder="自己紹介を入力してください"
        defaultValue="フロントエンドの開発をしています。"
        rows={4}
        maxLength={200}
        showCount
        hint="200文字以内で入力してください。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "上限がある場合は、上限と現在の文字数を入力欄の下に示します。\n文字数は入力に合わせて更新します。\n上限そのものは補足の文字でも示します。",
      },
      source: {
        code: textareaCode({
          label: "自己紹介",
          placeholder: "自己紹介を入力してください",
          defaultValue: "フロントエンドの開発をしています。",
          rows: 4,
          maxLength: 200,
          showCount: true,
          hint: "200文字以内で入力してください。",
        }),
        language: "jsx",
      },
    },
  },
};
