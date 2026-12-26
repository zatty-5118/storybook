import { useId, useRef, useState } from "react";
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
import { Check, TriangleAlert } from "lucide-react";

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-form {
  color: var(--cl-text-primary);
  display: grid;
  gap: var(--sp-24);
}

.c-form--card {
  border: 1px solid var(--cl-border-default);
  border-radius: var(--rd-card);
  padding: var(--sp-24);
}

.c-form__title {
  font-size: 24px;
  line-height: 1.5;
  margin: 0;
}

.c-form__description,
.c-form__required-note {
  color: var(--cl-text-secondary);
  line-height: 1.7;
  margin: var(--sp-8) 0 0;
}

.c-form__summary {
  background: var(--cl-red-100);
  border: 1px solid var(--cl-error-default);
  border-radius: var(--rd-card);
  padding: var(--sp-16);
}

.c-form__summary:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

.c-form__summary-title {
  color: var(--cl-error-default);
  font-weight: 700;
  line-height: 1.5;
  margin: 0;
}

.c-form__summary-list {
  line-height: 1.7;
  margin: var(--sp-8) 0 0;
  padding-left: var(--sp-24);
}

.c-form__summary-link {
  color: var(--cl-error-default);
}

.c-form__success {
  align-items: flex-start;
  background: var(--cl-green-100);
  border: 1px solid var(--cl-success-default);
  border-radius: var(--rd-card);
  display: flex;
  gap: var(--sp-8);
  line-height: 1.7;
  padding: var(--sp-16);
}

.c-form__fields {
  display: grid;
  gap: var(--sp-24);
}

.c-form__field {
  display: grid;
  gap: var(--sp-8);
}

.c-form__label {
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.c-form__required {
  color: var(--cl-error-default);
  margin-left: var(--sp-4);
}

.c-form__control {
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
  width: 100%;
}

.c-form__control:focus {
  border-color: var(--cl-focus-ring);
  box-shadow: 0 0 0 3px rgb(34 127 180 / 0.18);
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 1px;
}

.c-form__control:disabled {
  background: var(--cl-gray-50);
  border-color: var(--cl-border-default);
  color: var(--cl-text-disabled);
  cursor: not-allowed;
}

.c-form__field--error .c-form__control {
  border-color: var(--cl-error-default);
}

.c-form__field--error .c-form__control:focus {
  box-shadow: 0 0 0 3px rgb(236 0 0 / 0.14);
  outline-color: var(--cl-error-default);
}

.c-form__hint {
  color: var(--cl-text-secondary);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.c-form__error {
  color: var(--cl-error-default);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.7;
  margin: 0;
}

.c-form__checkbox {
  align-items: center;
  display: flex;
  gap: var(--sp-8);
  line-height: 1.7;
  min-height: 44px;
}

.c-form__checkbox input {
  flex-shrink: 0;
  height: 24px;
  margin: 0;
  width: 24px;
}

.c-form__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-12);
}

.c-form__submit,
.c-form__secondary {
  border-radius: var(--rd-control);
  cursor: pointer;
  font: inherit;
  font-weight: 700;
  min-height: 48px;
  padding: var(--sp-12) var(--sp-24);
}

.c-form__submit {
  background: var(--cl-blue-600);
  border: 1px solid var(--cl-blue-600);
  color: var(--cl-text-inverse);
}

.c-form__submit:hover:not(:disabled) {
  background: var(--cl-blue-700);
}

.c-form__secondary {
  background: var(--cl-white-50);
  border: 1px solid var(--cl-border-strong);
  color: var(--cl-text-primary);
}

.c-form__secondary:hover:not(:disabled) {
  background: var(--cl-gray-50);
}

.c-form__submit:focus-visible,
.c-form__secondary:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

.c-form__submit:disabled,
.c-form__secondary:disabled {
  background: var(--cl-gray-100);
  border-color: var(--cl-border-default);
  color: var(--cl-text-disabled);
  cursor: not-allowed;
}`;

const componentDescription = [
  "ラベルと入力欄と補足とエラーを組み立てて、送信までを受け持つフォームです。",
  "お問い合わせや申し込みや設定の変更に使います。",
  "",
  "入力項目はfieldsの配列で渡します。",
  "項目にはidとnameとlabelとtypeとplaceholderとdefaultValueとrequiredとhintとerrorとdisabledとautoCompleteとminLengthとpatternとpatternMessageとrowsとoptionsを指定します。",
  "画面ごとにfieldsだけを変えて使い回します。",
  "typeはtextとemailとtelとpasswordとtextareaとselectとcheckboxを使えます。",
  "",
  "ラベルは入力欄の上に置き、常に見える形にします。",
  "必須は色だけでなく「必須」の文字でも示します。",
  "入力欄の高さは44px以上にし、文字は16pxにします。",
  "",
  "送信時に必須とメールアドレスの形式と最小文字数とpatternを検証します。",
  "誤りがある場合は、理由と直し方を入力欄の近くに示します。",
  "あわせて、誤りの場所へ移動できるまとめをフォームの上部に示します。",
  "エラー時はaria-invalidとaria-describedbyで入力欄と結び付けます。",
  "",
  "送信ボタンは一番左に置き、文言は動作で示します。",
  "送信できた場合は、結果を文字でも示します。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白は、Foundationsのトークンを参照します。",
].join("\n");

const emptyField = {
  id: "",
  name: "",
  label: "",
  type: "text",
  placeholder: "",
  defaultValue: "",
  required: false,
  hint: "",
  error: "",
  disabled: false,
  autoComplete: "",
  minLength: 0,
  pattern: "",
  patternMessage: "",
  rows: 4,
  options: [],
};

const defaultFields = [
  {
    ...emptyField,
    id: "name",
    name: "name",
    label: "名前",
    type: "text",
    placeholder: "山田 太郎",
    required: true,
    autoComplete: "name",
  },
  {
    ...emptyField,
    id: "email",
    name: "email",
    label: "メールアドレス",
    type: "email",
    placeholder: "name@example.com",
    required: true,
    hint: "半角英数字で入力してください。",
    autoComplete: "email",
  },
  {
    ...emptyField,
    id: "message",
    name: "message",
    label: "お問い合わせ内容",
    type: "textarea",
    placeholder: "内容を入力してください。",
    required: true,
    hint: "10文字以上で入力してください。",
    minLength: 10,
    rows: 5,
  },
];

const initialValues = (fields) =>
  Object.fromEntries(
    fields.map((field) => [
      field.id,
      field.type === "checkbox"
        ? Boolean(field.defaultValue)
        : String(field.defaultValue ?? ""),
    ]),
  );

const initialErrors = (fields) =>
  Object.fromEntries(
    fields.filter((field) => field.error).map((field) => [field.id, field.error]),
  );

const validateField = (field, value) => {
  const text = typeof value === "string" ? value.trim() : value;
  if (field.required && (text === "" || text === false)) {
    return field.type === "checkbox"
      ? `${field.label}に同意してください。`
      : `${field.label}を入力してください。`;
  }
  if (text === "" || text === false) {
    return "";
  }
  if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
    return "メールアドレスの形式が正しくありません。@を含めて入力してください。";
  }
  if (field.minLength > 0 && String(text).length < field.minLength) {
    return `${field.label}は${field.minLength}文字以上で入力してください。`;
  }
  if (field.pattern && !new RegExp(field.pattern).test(String(text))) {
    return field.patternMessage || `${field.label}の形式が正しくありません。入力例に合わせて入力してください。`;
  }
  return "";
};

const FormInner = ({
  title = "お問い合わせ",
  description = "内容を入力して送信してください。",
  fields = defaultFields,
  submitLabel = "送信する",
  secondaryLabel = "入力を消す",
  variant = "plain",
  showRequiredNote = true,
  successMessage = "送信しました。内容を確認して連絡します。",
  defaultSuccess = false,
  disabled = false,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const formId = `c-form-${generatedId}`;
  const summaryRef = useRef(null);
  const fieldRefs = useRef({});
  const [values, setValues] = useState(() => initialValues(fields));
  const [errors, setErrors] = useState(() => initialErrors(fields));
  const [submitted, setSubmitted] = useState(false);
  const [succeeded, setSucceeded] = useState(defaultSuccess);
  const errorFields = fields.filter((field) => errors[field.id]);

  const updateValue = (field, value) => {
    setValues((current) => ({ ...current, [field.id]: value }));
    setSucceeded(false);
    if (submitted || errors[field.id]) {
      setErrors((current) => ({
        ...current,
        [field.id]: validateField(field, value),
      }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = Object.fromEntries(
      fields.map((field) => [field.id, validateField(field, values[field.id])]),
    );
    setErrors(nextErrors);
    setSubmitted(true);
    if (Object.values(nextErrors).some(Boolean)) {
      setSucceeded(false);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setSucceeded(true);
  };

  const handleReset = () => {
    setValues(initialValues(fields));
    setErrors({});
    setSubmitted(false);
    setSucceeded(false);
  };

  const controlStyle = (field) => ({
    background: field.disabled || disabled ? "#f7f7f7" : "#ffffff",
    border: `1px solid ${errors[field.id] ? "#ec0000" : field.disabled || disabled ? "#dddddd" : "#999999"}`,
    borderRadius: "8px",
    boxSizing: "border-box",
    color: field.disabled || disabled ? "#999999" : "#333333",
    cursor: field.disabled || disabled ? "not-allowed" : undefined,
    fontFamily: sansFamily,
    fontSize: "16px",
    lineHeight: 1.5,
    minHeight: "44px",
    padding: "9px 12px",
    width: "100%",
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      style={{
        background: "#ffffff",
        border: variant === "card" ? "1px solid #dddddd" : undefined,
        borderRadius: variant === "card" ? "12px" : undefined,
        boxSizing: "border-box",
        color: "#333333",
        display: "grid",
        fontFamily: sansFamily,
        fontSize: "16px",
        gap: "24px",
        padding: variant === "card" ? "24px" : undefined,
        width: "min(640px, 90vw)",
      }}
    >
      <div>
        {title ? (
          <h2 style={{ fontSize: "24px", lineHeight: 1.5, margin: 0 }}>
            {title}
          </h2>
        ) : null}
        {description ? (
          <p style={{ color: "#666666", lineHeight: 1.7, margin: "8px 0 0" }}>
            {description}
          </p>
        ) : null}
        {showRequiredNote ? (
          <p style={{ color: "#666666", lineHeight: 1.7, margin: "8px 0 0" }}>
            「必須」と付いた項目は、必ず入力してください。
          </p>
        ) : null}
      </div>

      {errorFields.length > 0 ? (
        <div
          ref={summaryRef}
          role="alert"
          tabIndex={-1}
          style={{
            background: "#fdecec",
            border: "1px solid #ec0000",
            borderRadius: "12px",
            padding: "16px",
          }}
        >
          <p
            style={{
              alignItems: "center",
              color: "#ec0000",
              display: "flex",
              fontWeight: 700,
              gap: "8px",
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            <TriangleAlert aria-hidden="true" size={20} strokeWidth={2} />
            入力内容を確認してください。
          </p>
          <ul style={{ lineHeight: 1.7, margin: "8px 0 0", paddingLeft: "24px" }}>
            {errorFields.map((field) => (
              <li key={field.id}>
                <a
                  href={`#${formId}-${field.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    fieldRefs.current[field.id]?.focus();
                  }}
                  style={{ color: "#ec0000" }}
                >
                  {field.label}：{errors[field.id]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {succeeded && successMessage ? (
        <p
          role="status"
          style={{
            alignItems: "flex-start",
            background: "#e6f4ec",
            border: "1px solid #259d63",
            borderRadius: "12px",
            display: "flex",
            gap: "8px",
            lineHeight: 1.7,
            margin: 0,
            padding: "16px",
          }}
        >
          <Check
            aria-hidden="true"
            size={20}
            strokeWidth={2}
            style={{ color: "#197a4b", flexShrink: 0, marginTop: "3px" }}
          />
          <span>{successMessage}</span>
        </p>
      ) : null}

      <div style={{ display: "grid", gap: "24px" }}>
        {fields.map((field) => {
          const inputId = `${formId}-${field.id}`;
          const hintId = field.hint ? `${inputId}-hint` : undefined;
          const errorId = errors[field.id] ? `${inputId}-error` : undefined;
          const describedBy =
            [hintId, errorId].filter(Boolean).join(" ") || undefined;
          const commonProps = {
            id: inputId,
            name: field.name || field.id,
            required: field.required,
            disabled: field.disabled || disabled,
            "aria-invalid": errors[field.id] ? "true" : undefined,
            "aria-describedby": describedBy,
            ref: (element) => {
              fieldRefs.current[field.id] = element;
            },
          };
          return (
            <div key={field.id} style={{ display: "grid", gap: "8px" }}>
              {field.type === "checkbox" ? (
                <label
                  htmlFor={inputId}
                  style={{
                    alignItems: "center",
                    color: field.disabled || disabled ? "#999999" : "#333333",
                    display: "flex",
                    gap: "8px",
                    lineHeight: 1.7,
                    minHeight: "44px",
                  }}
                >
                  <input
                    {...commonProps}
                    type="checkbox"
                    checked={Boolean(values[field.id])}
                    onChange={(event) =>
                      updateValue(field, event.target.checked)
                    }
                    style={{
                      flexShrink: 0,
                      height: "24px",
                      margin: 0,
                      width: "24px",
                    }}
                  />
                  <span>
                    {field.label}
                    {field.required ? (
                      <span style={{ color: "#ec0000", marginLeft: "4px" }}>
                        必須
                      </span>
                    ) : null}
                  </span>
                </label>
              ) : (
                <>
                  <label
                    htmlFor={inputId}
                    style={{ fontSize: "14px", fontWeight: 700, lineHeight: 1.5 }}
                  >
                    {field.label}
                    {field.required ? (
                      <span style={{ color: "#ec0000", marginLeft: "4px" }}>
                        必須
                      </span>
                    ) : null}
                  </label>
                  {field.type === "textarea" ? (
                    <textarea
                      {...commonProps}
                      placeholder={field.placeholder}
                      rows={field.rows || 4}
                      value={values[field.id] ?? ""}
                      onChange={(event) =>
                        updateValue(field, event.target.value)
                      }
                      style={{ ...controlStyle(field), resize: "vertical" }}
                    />
                  ) : field.type === "select" ? (
                    <select
                      {...commonProps}
                      value={values[field.id] ?? ""}
                      onChange={(event) =>
                        updateValue(field, event.target.value)
                      }
                      style={controlStyle(field)}
                    >
                      <option value="">{field.placeholder || "選択してください"}</option>
                      {(field.options || []).map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      {...commonProps}
                      type={field.type}
                      placeholder={field.placeholder}
                      autoComplete={field.autoComplete || undefined}
                      value={values[field.id] ?? ""}
                      onChange={(event) =>
                        updateValue(field, event.target.value)
                      }
                      style={controlStyle(field)}
                    />
                  )}
                </>
              )}
              {field.hint ? (
                <p
                  id={hintId}
                  style={{
                    color: "#666666",
                    fontSize: "14px",
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {field.hint}
                </p>
              ) : null}
              {errors[field.id] ? (
                <p
                  id={errorId}
                  style={{
                    color: "#ec0000",
                    fontSize: "14px",
                    fontWeight: 700,
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {errors[field.id]}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
        <button
          type="submit"
          disabled={disabled}
          style={{
            background: disabled ? "#f2f2f2" : "#227fb4",
            border: `1px solid ${disabled ? "#dddddd" : "#227fb4"}`,
            borderRadius: "8px",
            color: disabled ? "#999999" : "#ffffff",
            cursor: disabled ? "not-allowed" : "pointer",
            fontFamily: sansFamily,
            fontSize: "16px",
            fontWeight: 700,
            minHeight: "48px",
            padding: "12px 24px",
          }}
        >
          {submitLabel}
        </button>
        {secondaryLabel ? (
          <button
            type="button"
            disabled={disabled}
            onClick={handleReset}
            style={{
              background: disabled ? "#f2f2f2" : "#ffffff",
              border: `1px solid ${disabled ? "#dddddd" : "#999999"}`,
              borderRadius: "8px",
              color: disabled ? "#999999" : "#333333",
              cursor: disabled ? "not-allowed" : "pointer",
              fontFamily: sansFamily,
              fontSize: "16px",
              fontWeight: 700,
              minHeight: "48px",
              padding: "12px 24px",
            }}
          >
            {secondaryLabel}
          </button>
        ) : null}
      </div>
    </form>
  );
};

const Form = (props) => (
  <FormInner
    key={JSON.stringify(props.fields || defaultFields)}
    {...props}
  />
);

const fieldCode = (field) => {
  const merged = { ...emptyField, ...field };
  const options = (merged.options || [])
    .map(
      (option) =>
        `{ value: ${JSON.stringify(option.value || "")}, label: ${JSON.stringify(option.label || "")} }`,
    )
    .join(", ");
  return `    { id: ${JSON.stringify(merged.id)}, name: ${JSON.stringify(merged.name)}, label: ${JSON.stringify(merged.label)}, type: ${JSON.stringify(merged.type)}, placeholder: ${JSON.stringify(merged.placeholder)}, defaultValue: ${JSON.stringify(merged.defaultValue)}, required: ${Boolean(merged.required)}, hint: ${JSON.stringify(merged.hint)}, error: ${JSON.stringify(merged.error)}, disabled: ${Boolean(merged.disabled)}, autoComplete: ${JSON.stringify(merged.autoComplete)}, minLength: ${Number(merged.minLength) || 0}, pattern: ${JSON.stringify(merged.pattern)}, patternMessage: ${JSON.stringify(merged.patternMessage)}, rows: ${Number(merged.rows) || 4}, options: [${options}] },`;
};

const formCode = ({
  title = "お問い合わせ",
  description = "内容を入力して送信してください。",
  fields = defaultFields,
  submitLabel = "送信する",
  secondaryLabel = "入力を消す",
  variant = "plain",
  showRequiredNote = true,
  successMessage = "送信しました。内容を確認して連絡します。",
  defaultSuccess = false,
  disabled = false,
} = {}) =>
  [
    "<Form",
    `  title=${JSON.stringify(title)}`,
    `  description=${JSON.stringify(description)}`,
    "  fields={[",
    ...fields.map(fieldCode),
    "  ]}",
    `  submitLabel=${JSON.stringify(submitLabel)}`,
    `  secondaryLabel=${JSON.stringify(secondaryLabel)}`,
    `  variant=${JSON.stringify(variant)}`,
    `  showRequiredNote={${showRequiredNote}}`,
    `  successMessage=${JSON.stringify(successMessage)}`,
    `  defaultSuccess={${defaultSuccess}}`,
    `  disabled={${disabled}}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "flex",
  flexDirection: "column",
  fontFamily: sansFamily,
  gap: "40px",
};

const meta = {
  title: "Components/Form",
  component: Form,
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
    title: {
      control: "text",
      description: "フォームの見出しです。",
    },
    description: {
      control: "text",
      description: "入力の目的や進め方を示す説明です。",
    },
    fields: {
      control: "object",
      description:
        "入力項目の配列です。idとnameとlabelとtypeとplaceholderとdefaultValueとrequiredとhintとerrorとdisabledとautoCompleteとminLengthとpatternとpatternMessageとrowsとoptionsを指定します。",
    },
    submitLabel: {
      control: "text",
      description: "一番左に置く送信ボタンの文言です。",
    },
    secondaryLabel: {
      control: "text",
      description: "入力を消すボタンの文言です。空文字では表示しません。",
    },
    variant: {
      control: "select",
      options: ["plain", "card"],
      description: "枠で囲むかどうかです。",
    },
    showRequiredNote: {
      control: "boolean",
      description: "必須項目の案内を表示するかどうかです。",
    },
    successMessage: {
      control: "text",
      description: "送信できた時に表示する文言です。",
    },
    defaultSuccess: {
      control: "boolean",
      description: "最初から送信できた状態を表示するかどうかです。",
    },
    disabled: {
      control: "boolean",
      description: "フォーム全体を操作できない状態にするかどうかです。",
    },
  },
  args: {
    title: "お問い合わせ",
    description: "内容を入力して送信してください。",
    fields: defaultFields,
    submitLabel: "送信する",
    secondaryLabel: "入力を消す",
    variant: "plain",
    showRequiredNote: true,
    successMessage: "送信しました。内容を確認して連絡します。",
    defaultSuccess: false,
    disabled: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで見出しと入力項目とボタンを切り替えて確認します。\n空のまま送信すると、誤りのまとめと項目ごとの理由が表示されます。\n正しく入力して送信すると、送信できたことが表示されます。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => formCode(storyContext.args),
      },
    },
  },
};

const applicationFields = [
  {
    ...emptyField,
    id: "category",
    name: "category",
    label: "申し込みの種類",
    type: "select",
    placeholder: "選択してください",
    required: true,
    options: [
      { value: "event", label: "イベント" },
      { value: "seminar", label: "セミナー" },
      { value: "other", label: "その他" },
    ],
  },
  {
    ...emptyField,
    id: "tel",
    name: "tel",
    label: "電話番号",
    type: "tel",
    placeholder: "090-1234-5678",
    hint: "数字とハイフンで入力してください。",
    autoComplete: "tel",
    pattern: "^[0-9-]+$",
    patternMessage:
      "電話番号の形式が正しくありません。数字とハイフンで入力してください。",
  },
  {
    ...emptyField,
    id: "agree",
    name: "agree",
    label: "利用条件に同意する",
    type: "checkbox",
    defaultValue: false,
    required: true,
  },
];

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Form />
      <Form
        title="申し込み"
        description="種類を選んで申し込んでください。"
        fields={applicationFields}
        submitLabel="申し込む"
        secondaryLabel=""
        variant="card"
        successMessage="申し込みを受け付けました。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "枠のない形を基本にします。\nまとまりを強く示したい時だけ、枠で囲む形を使います。\n選択とチェックボックスも、fieldsのtypeで切り替えます。",
      },
      source: {
        code: [
          formCode(),
          formCode({
            title: "申し込み",
            description: "種類を選んで申し込んでください。",
            fields: applicationFields,
            submitLabel: "申し込む",
            secondaryLabel: "",
            variant: "card",
            successMessage: "申し込みを受け付けました。",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

const errorFields = defaultFields.map((field) =>
  field.id === "email"
    ? {
        ...field,
        defaultValue: "name.example.com",
        error:
          "メールアドレスの形式が正しくありません。@を含めて入力してください。",
      }
    : field.id === "name"
      ? { ...field, defaultValue: "山田 太郎" }
      : {
          ...field,
          defaultValue: "短い",
          error: "お問い合わせ内容は10文字以上で入力してください。",
        },
);

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <Form fields={errorFields} variant="card" />
      <Form
        fields={defaultFields.map((field) => ({
          ...field,
          defaultValue:
            field.id === "name"
              ? "山田 太郎"
              : field.id === "email"
                ? "name@example.com"
                : "内容について教えてください。",
        }))}
        defaultSuccess
      />
      <Form title="送信中" description="" disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "誤りは色だけでなく、理由と直し方の文字でも示します。\n誤りのまとめから、各項目へ移動できます。\n送信中など操作できない間は、入力とボタンを止めます。",
      },
      source: {
        code: [
          formCode({ fields: errorFields, variant: "card" }),
          formCode({
            fields: defaultFields.map((field) => ({
              ...field,
              defaultValue:
                field.id === "name"
                  ? "山田 太郎"
                  : field.id === "email"
                    ? "name@example.com"
                    : "内容について教えてください。",
            })),
            defaultSuccess: true,
          }),
          formCode({ title: "送信中", description: "", disabled: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

const contactFields = [
  {
    ...emptyField,
    id: "company",
    name: "company",
    label: "会社名",
    type: "text",
    placeholder: "株式会社サンプル",
    autoComplete: "organization",
  },
  ...defaultFields,
  {
    ...emptyField,
    id: "password",
    name: "password",
    label: "パスワード",
    type: "password",
    placeholder: "8文字以上",
    required: true,
    hint: "8文字以上で入力してください。",
    autoComplete: "new-password",
    minLength: 8,
  },
];

export const Usage = {
  render: () => (
    <div style={sectionStyle}>
      <Form
        title="アカウント登録"
        description="登録に必要な内容を入力してください。"
        fields={contactFields}
        submitLabel="登録する"
        secondaryLabel="入力を消す"
        variant="card"
        successMessage="登録しました。確認メールを送信しました。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "登録や申し込みのように、複数の項目をまとめて送信する内容に使います。\n任意の項目は、必須の項目より前に置いても「必須」の文字で区別できます。\n送信ボタンは一番左に置きます。",
      },
      source: {
        code: formCode({
          title: "アカウント登録",
          description: "登録に必要な内容を入力してください。",
          fields: contactFields,
          submitLabel: "登録する",
          secondaryLabel: "入力を消す",
          variant: "card",
          successMessage: "登録しました。確認メールを送信しました。",
        }),
        language: "jsx",
      },
    },
  },
};
