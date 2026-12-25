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

const cssSnippet = `.c-radio {
  display: grid;
  gap: var(--sp-8);
}

.c-radio__group {
  border: 0;
  margin: 0;
  padding: 0;
}

.c-radio__legend {
  color: var(--cl-text-primary);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
  margin-bottom: var(--sp-8);
  padding: 0;
}

.c-radio__required {
  color: var(--cl-error-default);
  font-weight: 700;
  margin-left: var(--sp-4);
}

.c-radio__options {
  display: grid;
  gap: var(--sp-4);
}

.c-radio__options--horizontal {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-4) var(--sp-24);
}

.c-radio__option {
  align-items: center;
  box-sizing: border-box;
  color: var(--cl-text-primary);
  cursor: pointer;
  display: flex;
  font-size: 16px;
  gap: var(--sp-12);
  line-height: 1.5;
  min-height: 44px;
  padding: 0 var(--sp-4);
}

.c-radio__option:has(.c-radio__control:disabled) {
  color: var(--cl-text-disabled);
  cursor: not-allowed;
}

.c-radio__control {
  appearance: none;
  background: var(--cl-white-50);
  border: 1px solid var(--cl-border-strong);
  border-radius: var(--rd-pill);
  box-sizing: border-box;
  cursor: inherit;
  flex: none;
  height: 24px;
  margin: 0;
  position: relative;
  transition:
    background-color var(--mo-response) var(--mo-ease-standard),
    border-color var(--mo-response) var(--mo-ease-standard);
  width: 24px;
}

.c-radio__control:checked {
  border-color: var(--cl-blue-600);
}

.c-radio__control:checked::after {
  background: var(--cl-blue-600);
  border-radius: var(--rd-pill);
  content: "";
  height: 12px;
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 12px;
}

.c-radio__control:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

.c-radio__control:disabled {
  background: var(--cl-gray-50);
  border-color: var(--cl-border-default);
}

.c-radio__control:checked:disabled {
  border-color: var(--cl-border-default);
}

.c-radio__control:checked:disabled::after {
  background: var(--cl-text-disabled);
}

.c-radio--error .c-radio__control:not(:disabled) {
  border-color: var(--cl-error-default);
}

.c-radio--error .c-radio__control:focus-visible {
  outline-color: var(--cl-error-default);
}

.c-radio__hint {
  color: var(--cl-text-secondary);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.c-radio__error {
  color: var(--cl-error-default);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.7;
  margin: 0;
}

@media (prefers-reduced-motion: reduce) {
  .c-radio__control {
    transition: none;
  }
}`;

const componentDescription = [
  "複数の選択肢から1つだけを選ぶための部品です。",
  "選択肢のまとまりにはfieldsetを使い、見出しにはlegendを使います。",
  "",
  "各選択肢の高さは44px以上にし、丸印は24pxにします。",
  "選択中は色だけでなく、丸印の中の点の有無でも示します。",
  "必須は色だけでなく「必須」の文字でも示します。",
  "",
  "選択肢が短い場合は横並びにできます。",
  "選択肢が多い場合や文が長い場合は縦並びにします。",
  "",
  "エラーは選択肢の近くに置き、理由と直し方を示します。",
  "エラー時はaria-invalidとaria-describedbyでまとまりと結び付けます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const defaultOptions = [
  { value: "email", label: "メール", disabled: false },
  { value: "phone", label: "電話", disabled: false },
  { value: "post", label: "郵送", disabled: false },
];

const wrapperStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "8px",
  maxWidth: "360px",
  width: "100%",
};

const groupStyle = {
  border: 0,
  margin: 0,
  padding: 0,
};

const legendStyle = {
  color: "#333333",
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: 1.5,
  marginBottom: "8px",
  padding: 0,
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

const InputRadio = ({
  label = "連絡方法",
  name = "contact-method",
  defaultValue = "email",
  orientation = "vertical",
  required = false,
  disabled = false,
  hint = "",
  error = "",
  options = defaultOptions,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const groupId = `c-radio-${generatedId}`;
  const hintId = hint ? `${groupId}-hint` : undefined;
  const errorId = error ? `${groupId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const [selected, setSelected] = useState(defaultValue);
  const [focusedValue, setFocusedValue] = useState("");

  useEffect(() => {
    setSelected(defaultValue);
  }, [defaultValue]);

  return (
    <div style={wrapperStyle}>
      <fieldset
        style={groupStyle}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
      >
        <legend style={legendStyle}>
          {label}
          {required ? (
            <span style={{ color: "#ec0000", marginLeft: "4px" }}>必須</span>
          ) : null}
        </legend>
        <div
          style={
            orientation === "horizontal"
              ? {
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "4px 24px",
                }
              : {
                  display: "grid",
                  gap: "4px",
                }
          }
        >
          {options.map((option) => {
            const optionDisabled = disabled || Boolean(option.disabled);
            const checked = selected === option.value;
            const focused = focusedValue === option.value;

            return (
              <label
                key={option.value}
                style={{
                  alignItems: "center",
                  boxSizing: "border-box",
                  color: optionDisabled ? "#999999" : "#333333",
                  cursor: optionDisabled ? "not-allowed" : "pointer",
                  display: "flex",
                  fontSize: "16px",
                  gap: "12px",
                  lineHeight: 1.5,
                  minHeight: "44px",
                  padding: "0 4px",
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    flex: "none",
                    height: "24px",
                    position: "relative",
                    width: "24px",
                  }}
                >
                  <input
                    type="radio"
                    name={name || groupId}
                    value={option.value}
                    checked={checked}
                    required={required}
                    disabled={optionDisabled}
                    onChange={() => setSelected(option.value)}
                    onFocus={() => setFocusedValue(option.value)}
                    onBlur={() => setFocusedValue("")}
                    style={{
                      appearance: "none",
                      background: optionDisabled ? "#f7f7f7" : "#ffffff",
                      border: `1px solid ${
                        optionDisabled
                          ? "#dddddd"
                          : error
                            ? "#ec0000"
                            : checked
                              ? "#227fb4"
                              : "#999999"
                      }`,
                      borderRadius: "9999px",
                      boxSizing: "border-box",
                      cursor: "inherit",
                      height: "24px",
                      margin: 0,
                      outline: focused
                        ? `2px solid ${error ? "#ec0000" : "#227fb4"}`
                        : "none",
                      outlineOffset: "2px",
                      transition:
                        "background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), border-color 150ms cubic-bezier(0.22, 1, 0.36, 1)",
                      width: "24px",
                    }}
                  />
                  {checked ? (
                    <span
                      aria-hidden="true"
                      style={{
                        background: optionDisabled ? "#999999" : "#227fb4",
                        borderRadius: "9999px",
                        height: "12px",
                        left: "50%",
                        pointerEvents: "none",
                        position: "absolute",
                        top: "50%",
                        transform: "translate(-50%, -50%)",
                        width: "12px",
                      }}
                    />
                  ) : null}
                </span>
                {option.label}
              </label>
            );
          })}
        </div>
      </fieldset>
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

const radioCode = ({
  label = "連絡方法",
  name = "contact-method",
  defaultValue = "email",
  orientation = "vertical",
  required = false,
  disabled = false,
  hint = "",
  error = "",
  options = defaultOptions,
} = {}) =>
  [
    "<InputRadio",
    `  label=${JSON.stringify(label)}`,
    `  name=${JSON.stringify(name)}`,
    `  defaultValue=${JSON.stringify(defaultValue)}`,
    `  orientation=${JSON.stringify(orientation)}`,
    `  required={${required}}`,
    `  disabled={${disabled}}`,
    `  hint=${JSON.stringify(hint)}`,
    `  error=${JSON.stringify(error)}`,
    "  options={[",
    ...options.map(
      (option) =>
        `    { value: ${JSON.stringify(option.value)}, label: ${JSON.stringify(option.label)}, disabled: ${Boolean(option.disabled)} },`,
    ),
    "  ]}",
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
  title: "Components/Input/Radio",
  component: InputRadio,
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
      description: "選択肢のまとまりの見出しです。",
    },
    name: {
      control: "text",
      description: "同じまとまりの選択肢で共通させる名前です。",
    },
    defaultValue: {
      control: "text",
      description: "最初に選ばれている選択肢の値です。",
    },
    orientation: {
      control: "select",
      options: ["vertical", "horizontal"],
      description: "選択肢の並び方です。",
    },
    required: {
      control: "boolean",
      description: "必ず1つ選ぶ必要があるまとまりです。",
    },
    disabled: {
      control: "boolean",
      description: "まとまり全体を選べない状態です。",
    },
    hint: {
      control: "text",
      description: "選び方を示す補足です。",
    },
    error: {
      control: "text",
      description: "理由と直し方を示すエラーメッセージです。",
    },
    options: {
      control: false,
      table: { disable: true },
    },
  },
  args: {
    label: "連絡方法",
    name: "contact-method",
    defaultValue: "email",
    orientation: "vertical",
    required: false,
    disabled: false,
    hint: "",
    error: "",
    options: defaultOptions,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで見出しと並び方と状態を切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => radioCode(storyContext.args),
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <InputRadio label="選択済み" name="state-selected" />
      <InputRadio label="未選択" name="state-unselected" defaultValue="" />
      <InputRadio label="無効" name="state-disabled" disabled />
      <InputRadio
        label="選べない選択肢が選択済み"
        name="state-disabled-option"
        defaultValue="express"
        options={[
          { value: "standard", label: "通常配送", disabled: false },
          { value: "express", label: "速達", disabled: true },
          { value: "pickup", label: "店舗受取", disabled: false },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選択中は丸印の中の点で示します。\n無効なまとまりは選択を変更できません。\n選べない選択肢が選ばれている場合は、点と薄い色でその状態を示します。",
      },
      source: {
        code: [
          radioCode({ label: "選択済み", name: "state-selected" }),
          radioCode({
            label: "未選択",
            name: "state-unselected",
            defaultValue: "",
          }),
          radioCode({
            label: "無効",
            name: "state-disabled",
            disabled: true,
          }),
          radioCode({
            label: "選べない選択肢が選択済み",
            name: "state-disabled-option",
            defaultValue: "express",
            options: [
              { value: "standard", label: "通常配送", disabled: false },
              { value: "express", label: "速達", disabled: true },
              { value: "pickup", label: "店舗受取", disabled: false },
            ],
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Error = {
  render: () => (
    <div style={sectionStyle}>
      <InputRadio
        name="error-contact-method"
        defaultValue=""
        required
        hint="連絡が取りやすい方法を選んでください。"
        error="連絡方法が選ばれていません。1つ選んでください。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "エラーは色だけでなく、理由と直し方の文字でも示します。\n必須は「必須」の文字で示します。\nまとまりにはaria-invalidを付け、補足とエラーはaria-describedbyで結び付けます。",
      },
      source: {
        code: radioCode({
          name: "error-contact-method",
          defaultValue: "",
          required: true,
          hint: "連絡が取りやすい方法を選んでください。",
          error: "連絡方法が選ばれていません。1つ選んでください。",
        }),
        language: "jsx",
      },
    },
  },
};

export const Horizontal = {
  render: () => (
    <div style={sectionStyle}>
      <InputRadio
        label="通知を受け取りますか"
        name="notification"
        defaultValue="yes"
        orientation="horizontal"
        options={[
          { value: "yes", label: "はい", disabled: false },
          { value: "no", label: "いいえ", disabled: false },
        ]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "横並びは選択肢が少なく、文が短い場合に使います。\n横並びでも各選択肢の高さは44px以上にします。",
      },
      source: {
        code: radioCode({
          label: "通知を受け取りますか",
          name: "notification",
          defaultValue: "yes",
          orientation: "horizontal",
          options: [
            { value: "yes", label: "はい", disabled: false },
            { value: "no", label: "いいえ", disabled: false },
          ],
        }),
        language: "jsx",
      },
    },
  },
};
