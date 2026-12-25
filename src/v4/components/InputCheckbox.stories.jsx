import { useEffect, useId, useRef, useState } from "react";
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
import { Check, Minus } from "lucide-react";

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-checkbox {
  display: grid;
  gap: var(--sp-8);
}

.c-checkbox__row {
  align-items: center;
  cursor: pointer;
  display: flex;
  gap: var(--sp-12);
  min-height: 44px;
  position: relative;
}

.c-checkbox__input {
  height: 24px;
  left: 0;
  margin: 0;
  opacity: 0;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 24px;
}

.c-checkbox__box {
  align-items: center;
  background: var(--cl-white-50);
  border: 1px solid var(--cl-border-strong);
  border-radius: var(--rd-4);
  box-sizing: border-box;
  color: var(--cl-text-inverse);
  display: flex;
  flex-shrink: 0;
  height: 24px;
  justify-content: center;
  transition:
    background-color var(--mo-response) var(--mo-ease-standard),
    border-color var(--mo-response) var(--mo-ease-standard),
    box-shadow var(--mo-response) var(--mo-ease-standard);
  width: 24px;
}

.c-checkbox__icon {
  height: 16px;
  opacity: 0;
  width: 16px;
}

.c-checkbox__row:hover .c-checkbox__input:not(:disabled) + .c-checkbox__box {
  border-color: var(--cl-text-secondary);
}

.c-checkbox__input:checked + .c-checkbox__box,
.c-checkbox__input:indeterminate + .c-checkbox__box {
  background: var(--cl-focus-ring);
  border-color: var(--cl-focus-ring);
}

.c-checkbox__input:checked + .c-checkbox__box .c-checkbox__icon,
.c-checkbox__input:indeterminate + .c-checkbox__box .c-checkbox__icon {
  opacity: 1;
}

.c-checkbox__input:focus-visible + .c-checkbox__box {
  box-shadow: 0 0 0 3px rgb(34 127 180 / 0.18);
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 1px;
}

.c-checkbox__input:disabled + .c-checkbox__box {
  background: var(--cl-gray-50);
  border-color: var(--cl-border-default);
}

.c-checkbox__input:disabled:checked + .c-checkbox__box,
.c-checkbox__input:disabled:indeterminate + .c-checkbox__box {
  background: var(--cl-text-disabled);
  border-color: var(--cl-text-disabled);
}

.c-checkbox__text {
  display: grid;
  gap: var(--sp-4);
}

.c-checkbox__label {
  color: var(--cl-text-primary);
  font-size: 16px;
  line-height: 1.5;
}

.c-checkbox__required {
  color: var(--cl-error-default);
  font-size: 14px;
  font-weight: 700;
  margin-left: var(--sp-4);
}

.c-checkbox__description {
  color: var(--cl-text-secondary);
  font-size: 14px;
  line-height: 1.7;
}

.c-checkbox__row--disabled {
  cursor: not-allowed;
}

.c-checkbox__row--disabled .c-checkbox__label,
.c-checkbox__row--disabled .c-checkbox__description {
  color: var(--cl-text-disabled);
}

.c-checkbox--error .c-checkbox__box {
  border-color: var(--cl-error-default);
}

.c-checkbox--error .c-checkbox__input:focus-visible + .c-checkbox__box {
  box-shadow: 0 0 0 3px rgb(236 0 0 / 0.14);
  outline-color: var(--cl-error-default);
}

.c-checkbox__error {
  color: var(--cl-error-default);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.7;
  margin: 0;
  padding-left: calc(24px + var(--sp-12));
}

.c-checkbox-group {
  border: 0;
  display: grid;
  gap: var(--sp-4);
  margin: 0;
  padding: 0;
}

.c-checkbox-group__legend {
  color: var(--cl-text-primary);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
  margin-bottom: var(--sp-8);
  padding: 0;
}

@media (prefers-reduced-motion: reduce) {
  .c-checkbox__box {
    transition: none;
  }
}`;

const componentDescription = [
  "選ぶか選ばないかを切り替えるための部品です。",
  "ラベルは四角の横に置き、行全体を押せる形にします。",
  "",
  "押せる範囲の高さは44px以上にし、四角は24pxにします。",
  "選ばれている状態は、色だけでなく印の形でも示します。",
  "一部だけ選ばれている状態は、横線の印で示します。",
  "",
  "必須は色だけでなく「必須」の文字でも示します。",
  "複数を並べる場合は、まとまりの名前と一緒に示します。",
  "エラーは近くに置き、理由と直し方を示します。",
  "エラー時はaria-invalidとaria-describedbyで結び付けます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const wrapperStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "8px",
  maxWidth: "420px",
  width: "100%",
};

const rowStyle = {
  alignItems: "center",
  cursor: "pointer",
  display: "flex",
  gap: "12px",
  minHeight: "44px",
  position: "relative",
};

const inputStyle = {
  height: "24px",
  left: 0,
  margin: 0,
  opacity: 0,
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  width: "24px",
  zIndex: 1,
};

const boxStyle = {
  alignItems: "center",
  background: "#ffffff",
  border: "1px solid #999999",
  borderRadius: "4px",
  boxSizing: "border-box",
  color: "#ffffff",
  display: "flex",
  flexShrink: 0,
  height: "24px",
  justifyContent: "center",
  transition:
    "background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), border-color 150ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 150ms cubic-bezier(0.22, 1, 0.36, 1)",
  width: "24px",
};

const textStyle = {
  display: "grid",
  gap: "4px",
};

const labelStyle = {
  color: "#333333",
  fontSize: "16px",
  lineHeight: 1.5,
};

const descriptionStyle = {
  color: "#666666",
  fontSize: "14px",
  lineHeight: 1.7,
};

const errorStyle = {
  color: "#ec0000",
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: 1.7,
  margin: 0,
  paddingLeft: "36px",
};

const Checkbox = ({
  label = "お知らせメールを受け取る",
  description = "",
  defaultChecked = false,
  indeterminate = false,
  required = false,
  disabled = false,
  error = "",
}) => {
  const generatedId = useId().replaceAll(":", "");
  const checkboxId = `c-checkbox-${generatedId}`;
  const descriptionId = description
    ? `${checkboxId}-description`
    : undefined;
  const errorId = error ? `${checkboxId}-error` : undefined;
  const describedBy =
    [descriptionId, errorId].filter(Boolean).join(" ") || undefined;
  const [checked, setChecked] = useState(defaultChecked);
  const [focusVisible, setFocusVisible] = useState(false);
  const inputRef = useRef(null);
  const marked = checked || indeterminate;

  useEffect(() => {
    setChecked(defaultChecked);
  }, [defaultChecked]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate, checked]);

  return (
    <div style={wrapperStyle}>
      <label
        style={{
          ...rowStyle,
          ...(disabled ? { cursor: "not-allowed" } : {}),
        }}
      >
        <input
          ref={inputRef}
          id={checkboxId}
          type="checkbox"
          checked={checked}
          required={required}
          disabled={disabled}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          onChange={(event) => setChecked(event.target.checked)}
          onFocus={(event) =>
            setFocusVisible(event.currentTarget.matches(":focus-visible"))
          }
          onBlur={() => setFocusVisible(false)}
          style={inputStyle}
        />
        <span
          aria-hidden="true"
          style={{
            ...boxStyle,
            ...(marked
              ? { background: "#227fb4", borderColor: "#227fb4" }
              : {}),
            ...(error && !marked ? { borderColor: "#ec0000" } : {}),
            ...(disabled && !marked
              ? { background: "#f7f7f7", borderColor: "#dddddd" }
              : {}),
            ...(disabled && marked
              ? { background: "#999999", borderColor: "#999999" }
              : {}),
            ...(focusVisible
              ? {
                  boxShadow: error
                    ? "0 0 0 3px rgb(236 0 0 / 0.14)"
                    : "0 0 0 3px rgb(34 127 180 / 0.18)",
                  outline: `2px solid ${error ? "#ec0000" : "#227fb4"}`,
                  outlineOffset: "1px",
                }
              : {}),
          }}
        >
          <span
            style={{
              alignItems: "center",
              color: "#ffffff",
              display: "flex",
              height: "16px",
              justifyContent: "center",
              opacity: marked ? 1 : 0,
              width: "16px",
            }}
          >
            {indeterminate ? (
              <Minus size={16} strokeWidth={3} />
            ) : (
              <Check size={16} strokeWidth={3} />
            )}
          </span>
        </span>
        <span style={textStyle}>
          <span
            style={{
              ...labelStyle,
              ...(disabled ? { color: "#999999" } : {}),
            }}
          >
            {label}
            {required ? (
              <span
                style={{
                  color: "#ec0000",
                  fontSize: "14px",
                  fontWeight: 700,
                  marginLeft: "4px",
                }}
              >
                必須
              </span>
            ) : null}
          </span>
          {description ? (
            <span
              id={descriptionId}
              style={{
                ...descriptionStyle,
                ...(disabled ? { color: "#999999" } : {}),
              }}
            >
              {description}
            </span>
          ) : null}
        </span>
      </label>
      {error ? (
        <p id={errorId} style={errorStyle}>
          {error}
        </p>
      ) : null}
    </div>
  );
};

const checkboxCode = ({
  label = "お知らせメールを受け取る",
  description = "",
  defaultChecked = false,
  indeterminate = false,
  required = false,
  disabled = false,
  error = "",
} = {}) =>
  [
    "<Checkbox",
    `  label=${JSON.stringify(label)}`,
    `  description=${JSON.stringify(description)}`,
    `  defaultChecked={${defaultChecked}}`,
    `  indeterminate={${indeterminate}}`,
    `  required={${required}}`,
    `  disabled={${disabled}}`,
    `  error=${JSON.stringify(error)}`,
    "/>",
  ].join("\n");

const indentCode = (code) =>
  code
    .split("\n")
    .map((line) => `  ${line}`)
    .join("\n");

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "8px",
  maxWidth: "420px",
  width: "100%",
};

const groupStyle = {
  border: 0,
  display: "grid",
  fontFamily: sansFamily,
  gap: "4px",
  margin: 0,
  maxWidth: "420px",
  padding: 0,
  width: "100%",
};

const legendStyle = {
  color: "#333333",
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: 1.5,
  marginBottom: "8px",
  padding: 0,
};

const groupItems = [
  { label: "デザイン", description: "", defaultChecked: true },
  { label: "開発", description: "", defaultChecked: false },
  {
    label: "マーケティング",
    description: "集客や広告に関するお知らせです。",
    defaultChecked: false,
  },
];

const meta = {
  title: "Components/Input/Checkbox",
  component: Checkbox,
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
      description: "四角の横に置くラベルです。",
    },
    description: {
      control: "text",
      description: "ラベルの下に置く補足です。",
    },
    defaultChecked: {
      control: "boolean",
      description: "最初から選ばれている状態です。",
    },
    indeterminate: {
      control: "boolean",
      description: "一部だけ選ばれている状態です。横線の印で示します。",
    },
    required: {
      control: "boolean",
      description: "必須の選択です。",
    },
    disabled: {
      control: "boolean",
      description: "切り替えられない状態です。",
    },
    error: {
      control: "text",
      description: "理由と直し方を示すエラーメッセージです。",
    },
  },
  args: {
    label: "お知らせメールを受け取る",
    description: "新しいお知らせをメールで受け取ります。",
    defaultChecked: false,
    indeterminate: false,
    required: false,
    disabled: false,
    error: "",
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsでラベルと状態を切り替えて確認します。\nShow codeはControlsの値に連動します。\n行全体を押して切り替えられます。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => checkboxCode(storyContext.args),
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <Checkbox label="未選択" />
      <Checkbox label="選択済み" defaultChecked />
      <Checkbox label="一部だけ選択済み" indeterminate />
      <Checkbox label="無効で未選択" disabled />
      <Checkbox label="無効で選択済み" defaultChecked disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選ばれている状態は、色だけでなく印の形でも示します。\n一部だけ選ばれている状態は、横線の印で示します。\nキーボードで移動したときは、輪郭で位置を示します。\n無効は切り替えられません。",
      },
      source: {
        code: [
          checkboxCode({ label: "未選択" }),
          checkboxCode({ label: "選択済み", defaultChecked: true }),
          checkboxCode({ label: "一部だけ選択済み", indeterminate: true }),
          checkboxCode({ label: "無効で未選択", disabled: true }),
          checkboxCode({
            label: "無効で選択済み",
            defaultChecked: true,
            disabled: true,
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Group = {
  render: () => (
    <fieldset style={groupStyle}>
      <legend style={legendStyle}>興味のある分野</legend>
      {groupItems.map((item) => (
        <Checkbox
          key={item.label}
          label={item.label}
          description={item.description}
          defaultChecked={item.defaultChecked}
        />
      ))}
    </fieldset>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "複数を並べる場合は、まとまりの名前と一緒に示します。\nまとまりはfieldsetとlegendで結び付けます。\nそれぞれを独立して選べます。",
      },
      source: {
        code: [
          "<fieldset>",
          "  <legend>興味のある分野</legend>",
          ...groupItems.map((item) =>
            indentCode(
              checkboxCode({
                label: item.label,
                description: item.description,
                defaultChecked: item.defaultChecked,
              }),
            ),
          ),
          "</fieldset>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Error = {
  render: () => (
    <div style={sectionStyle}>
      <Checkbox
        label="利用規約に同意する"
        description="利用規約とプライバシーポリシーを確認してください。"
        required
        error="同意が必要です。内容を確認して、同意してください。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "エラーは色だけでなく、理由と直し方の文字でも示します。\n必須は「必須」の文字で示します。\naria-invalidを付け、補足とエラーはaria-describedbyで結び付けます。",
      },
      source: {
        code: checkboxCode({
          label: "利用規約に同意する",
          description:
            "利用規約とプライバシーポリシーを確認してください。",
          required: true,
          error: "同意が必要です。内容を確認して、同意してください。",
        }),
        language: "jsx",
      },
    },
  },
};
