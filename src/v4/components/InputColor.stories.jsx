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

const monoFamily =
  'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace';

const cssSnippet = `.c-color {
  display: grid;
  gap: var(--sp-8);
}

.c-color__label {
  color: var(--cl-text-primary);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.c-color__required {
  color: var(--cl-error-default);
  font-weight: 700;
  margin-left: var(--sp-4);
}

.c-color__field {
  align-items: center;
  display: flex;
  gap: var(--sp-12);
}

.c-color__control {
  background: var(--cl-white-50);
  border: 1px solid var(--cl-border-strong);
  border-radius: var(--rd-control);
  box-sizing: border-box;
  cursor: pointer;
  height: 44px;
  min-height: 44px;
  padding: var(--sp-4);
  transition:
    border-color var(--mo-response) var(--mo-ease-standard),
    box-shadow var(--mo-response) var(--mo-ease-standard);
  width: 64px;
}

.c-color__control:hover:not(:disabled) {
  border-color: var(--cl-text-secondary);
}

.c-color__control:focus-visible {
  border-color: var(--cl-focus-ring);
  box-shadow: 0 0 0 3px rgb(34 127 180 / 0.18);
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 1px;
}

.c-color__control:disabled {
  background: var(--cl-gray-50);
  border-color: var(--cl-border-default);
  cursor: not-allowed;
}

.c-color--error .c-color__control {
  border-color: var(--cl-error-default);
}

.c-color--error .c-color__control:focus-visible {
  box-shadow: 0 0 0 3px rgb(236 0 0 / 0.14);
  outline-color: var(--cl-error-default);
}

.c-color__value {
  color: var(--cl-text-primary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 16px;
  font-variant-numeric: tabular-nums;
  line-height: 1.5;
}

.c-color--disabled .c-color__value {
  color: var(--cl-text-disabled);
}

.c-color__hint {
  color: var(--cl-text-secondary);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.c-color__error {
  color: var(--cl-error-default);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.7;
  margin: 0;
}

@media (prefers-reduced-motion: reduce) {
  .c-color__control {
    transition: none;
  }
}`;

const componentDescription = [
  "色を選ぶための部品です。",
  "ラベルは色見本の上に置き、常に見える形にします。",
  "",
  "色見本は高さ44px以上にし、押せる範囲を確保します。",
  "選んだ色は、色見本だけでなく16進数の文字でも表示します。",
  "色の違いだけに頼らず、値を確認できる形にします。",
  "",
  "必須は色だけでなく「必須」の文字でも示します。",
  "エラーは色見本の近くに置き、理由と直し方を示します。",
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
  alignItems: "center",
  display: "flex",
  gap: "12px",
};

const controlStyle = {
  background: "#ffffff",
  border: "1px solid #999999",
  borderRadius: "8px",
  boxSizing: "border-box",
  cursor: "pointer",
  height: "44px",
  minHeight: "44px",
  padding: "4px",
  transition:
    "border-color 150ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 150ms cubic-bezier(0.22, 1, 0.36, 1)",
  width: "64px",
};

const valueStyle = {
  color: "#333333",
  fontFamily: monoFamily,
  fontSize: "16px",
  fontVariantNumeric: "tabular-nums",
  lineHeight: 1.5,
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

const InputColor = ({
  label = "テーマカラー",
  defaultValue = "#227fb4",
  showValue = true,
  required = false,
  disabled = false,
  hint = "",
  error = "",
  onValueChange = undefined,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const inputId = `c-color-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  return (
    <div style={wrapperStyle}>
      <label htmlFor={inputId} style={labelStyle}>
        {label}
        {required ? (
          <span style={{ color: "#ec0000", marginLeft: "4px" }}>必須</span>
        ) : null}
      </label>
      <div style={fieldStyle}>
        <input
          id={inputId}
          type="color"
          value={value}
          required={required}
          disabled={disabled}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          onChange={(event) => {
            setValue(event.target.value);
            onValueChange?.(event.target.value);
          }}
          style={{
            ...controlStyle,
            ...(error ? { borderColor: "#ec0000" } : {}),
            ...(disabled
              ? {
                  background: "#f7f7f7",
                  borderColor: "#dddddd",
                  cursor: "not-allowed",
                }
              : {}),
          }}
        />
        {showValue ? (
          <span
            aria-hidden="true"
            style={{
              ...valueStyle,
              ...(disabled ? { color: "#999999" } : {}),
            }}
          >
            {value.toUpperCase()}
          </span>
        ) : null}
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

const colorCode = ({
  label = "テーマカラー",
  defaultValue = "#227fb4",
  showValue = true,
  required = false,
  disabled = false,
  hint = "",
  error = "",
} = {}) =>
  [
    "<InputColor",
    `  label=${JSON.stringify(label)}`,
    `  defaultValue=${JSON.stringify(defaultValue)}`,
    `  showValue={${showValue}}`,
    `  required={${required}}`,
    `  disabled={${disabled}}`,
    `  hint=${JSON.stringify(hint)}`,
    `  error=${JSON.stringify(error)}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
  maxWidth: "360px",
  width: "100%",
};

const presetColors = ["#227fb4", "#008a5a", "#b35c00", "#c2185b", "#333333"];

const SwatchesExample = () => {
  const [value, setValue] = useState("#227fb4");

  return (
    <div style={sectionStyle}>
      <InputColor
        label="テーマカラー"
        defaultValue={value}
        onValueChange={setValue}
      />
      <div style={{ display: "grid", gap: "8px" }}>
        <span style={labelStyle}>プリセット</span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {presetColors.map((preset) => (
            <button
              key={preset}
              type="button"
              aria-label={`色 ${preset.toUpperCase()} を選択`}
              aria-pressed={value.toLowerCase() === preset}
              onClick={() => setValue(preset)}
              style={{
                background: preset,
                border:
                  value.toLowerCase() === preset
                    ? "2px solid #227fb4"
                    : "1px solid #999999",
                borderRadius: "8px",
                boxSizing: "border-box",
                cursor: "pointer",
                height: "44px",
                outline:
                  value.toLowerCase() === preset
                    ? "2px solid #227fb4"
                    : "none",
                outlineOffset: "2px",
                width: "44px",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const meta = {
  title: "Components/Input/Color",
  component: InputColor,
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
      description: "色見本の上に置くラベルです。",
    },
    defaultValue: {
      control: "color",
      description: "初期値です。16進数の色で指定します。",
    },
    showValue: {
      control: "boolean",
      description: "選んだ色を16進数の文字で表示します。",
    },
    required: {
      control: "boolean",
      description: "必須の入力です。",
    },
    disabled: {
      control: "boolean",
      description: "選択できない状態です。",
    },
    hint: {
      control: "text",
      description: "色の選び方を示す補足です。",
    },
    error: {
      control: "text",
      description: "理由と直し方を示すエラーメッセージです。",
    },
    onValueChange: {
      control: false,
      table: { disable: true },
    },
  },
  args: {
    label: "テーマカラー",
    defaultValue: "#227fb4",
    showValue: true,
    required: false,
    disabled: false,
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
          "Controlsでラベルと初期値と状態を切り替えて確認します。\nShow codeはControlsの値に連動します。\n色を選ぶと、16進数の表示が更新されます。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => colorCode(storyContext.args),
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <InputColor label="通常" />
      <InputColor label="無効" disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォーカスの輪郭は消しません。\n無効は色を選択できません。\n選んだ色は、色見本だけでなく16進数の文字でも表示します。",
      },
      source: {
        code: [
          colorCode({ label: "通常" }),
          colorCode({ label: "無効", disabled: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Swatches = {
  render: () => <SwatchesExample />,
  parameters: {
    docs: {
      description: {
        story:
          "よく使う色は、プリセットとして並べます。\nプリセットを選ぶと、色見本と16進数の表示が更新されます。\n選択中のプリセットは、色だけでなく輪郭でも示します。",
      },
      source: {
        code: [
          colorCode({ label: "テーマカラー", defaultValue: "#227fb4" }),
          "",
          "// プリセットのボタンで、選択する色を設定します。",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Error = {
  render: () => (
    <div style={sectionStyle}>
      <InputColor
        label="文字色"
        defaultValue="#999999"
        required
        hint="背景とのコントラストが十分な色を選択してください。"
        error="この色は背景とのコントラストが不足しています。濃い色を選択してください。"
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
        code: colorCode({
          label: "文字色",
          defaultValue: "#999999",
          required: true,
          hint: "背景とのコントラストが十分な色を選択してください。",
          error:
            "この色は背景とのコントラストが不足しています。濃い色を選択してください。",
        }),
        language: "jsx",
      },
    },
  },
};
