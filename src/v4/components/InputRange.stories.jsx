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

const cssSnippet = `.c-range {
  display: grid;
  gap: var(--sp-8);
}

.c-range__header {
  align-items: baseline;
  display: flex;
  gap: var(--sp-12);
  justify-content: space-between;
}

.c-range__label {
  color: var(--cl-text-primary);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.c-range__value {
  color: var(--cl-text-primary);
  font-size: 16px;
  font-variant-numeric: tabular-nums;
  line-height: 1.5;
}

.c-range__control {
  appearance: none;
  background: transparent;
  box-sizing: border-box;
  cursor: pointer;
  margin: 0;
  min-height: 44px;
  width: 100%;
}

.c-range__control::-webkit-slider-runnable-track {
  background: var(--cl-border-default);
  border-radius: var(--rd-pill);
  height: 6px;
}

.c-range__control::-webkit-slider-thumb {
  appearance: none;
  background: var(--cl-white-50);
  border: 2px solid var(--cl-focus-ring);
  border-radius: 50%;
  box-sizing: border-box;
  height: 24px;
  margin-top: -9px;
  transition: box-shadow var(--mo-response) var(--mo-ease-standard);
  width: 24px;
}

.c-range__control::-moz-range-track {
  background: var(--cl-border-default);
  border-radius: var(--rd-pill);
  height: 6px;
}

.c-range__control::-moz-range-thumb {
  background: var(--cl-white-50);
  border: 2px solid var(--cl-focus-ring);
  border-radius: 50%;
  box-sizing: border-box;
  height: 24px;
  transition: box-shadow var(--mo-response) var(--mo-ease-standard);
  width: 24px;
}

.c-range__control:focus-visible {
  border-radius: var(--rd-control);
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

.c-range__control:disabled {
  cursor: not-allowed;
}

.c-range__control:disabled::-webkit-slider-thumb {
  border-color: var(--cl-border-strong);
}

.c-range__control:disabled::-moz-range-thumb {
  border-color: var(--cl-border-strong);
}

.c-range--error .c-range__control::-webkit-slider-thumb {
  border-color: var(--cl-error-default);
}

.c-range--error .c-range__control::-moz-range-thumb {
  border-color: var(--cl-error-default);
}

.c-range--error .c-range__control:focus-visible {
  outline-color: var(--cl-error-default);
}

.c-range__scale {
  color: var(--cl-text-secondary);
  display: flex;
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  justify-content: space-between;
  line-height: 1.5;
}

.c-range__hint {
  color: var(--cl-text-secondary);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.c-range__error {
  color: var(--cl-error-default);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.7;
  margin: 0;
}

@media (prefers-reduced-motion: reduce) {
  .c-range__control::-webkit-slider-thumb {
    transition: none;
  }

  .c-range__control::-moz-range-thumb {
    transition: none;
  }
}`;

const componentDescription = [
  "範囲の中から数値を選ぶための部品です。",
  "ラベルはスライダーの上に置き、常に見える形にします。",
  "",
  "スライダーの行は高さ44px以上にし、つまみは24px以上にします。",
  "現在の値は、単位を付けて文字でも表示します。",
  "値の表示は、桁が変わっても位置がずれない形にします。",
  "",
  "正確な数値の入力が必要な場合は、数値入力と併用します。",
  "エラーはスライダーの近くに置き、理由と直し方を示します。",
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

const headerStyle = {
  alignItems: "baseline",
  display: "flex",
  gap: "12px",
  justifyContent: "space-between",
};

const labelStyle = {
  color: "#333333",
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: 1.5,
};

const valueStyle = {
  color: "#333333",
  fontSize: "16px",
  fontVariantNumeric: "tabular-nums",
  lineHeight: 1.5,
};

const controlStyle = {
  accentColor: "#227fb4",
  boxSizing: "border-box",
  cursor: "pointer",
  margin: 0,
  minHeight: "44px",
  width: "100%",
};

const scaleStyle = {
  color: "#666666",
  display: "flex",
  fontSize: "14px",
  fontVariantNumeric: "tabular-nums",
  justifyContent: "space-between",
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

const InputRange = ({
  label = "音量",
  min = 0,
  max = 100,
  step = 1,
  defaultValue = 50,
  unit = "%",
  showValue = true,
  disabled = false,
  hint = "",
  error = "",
  showScale = false,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const inputId = `c-range-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  return (
    <div style={wrapperStyle}>
      <div style={headerStyle}>
        <label htmlFor={inputId} style={labelStyle}>
          {label}
        </label>
        {showValue ? (
          <span aria-hidden="true" style={valueStyle}>
            {value}
            {unit}
          </span>
        ) : null}
      </div>
      <input
        id={inputId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        aria-valuetext={unit ? `${value}${unit}` : undefined}
        onChange={(event) => setValue(Number(event.target.value))}
        style={{
          ...controlStyle,
          ...(error ? { accentColor: "#ec0000" } : {}),
          ...(disabled ? { cursor: "not-allowed" } : {}),
        }}
      />
      {showScale ? (
        <div aria-hidden="true" style={scaleStyle}>
          <span>
            {min}
            {unit}
          </span>
          <span>
            {max}
            {unit}
          </span>
        </div>
      ) : null}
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

const rangeCode = ({
  label = "音量",
  min = 0,
  max = 100,
  step = 1,
  defaultValue = 50,
  unit = "%",
  showValue = true,
  disabled = false,
  hint = "",
  error = "",
} = {}) =>
  [
    "<InputRange",
    `  label=${JSON.stringify(label)}`,
    `  min={${min}}`,
    `  max={${max}}`,
    `  step={${step}}`,
    `  defaultValue={${defaultValue}}`,
    `  unit=${JSON.stringify(unit)}`,
    `  showValue={${showValue}}`,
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

const meta = {
  title: "Components/Input/Range",
  component: InputRange,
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
      description: "スライダーの上に置くラベルです。",
    },
    min: {
      control: "number",
      description: "選択できる最小値です。",
    },
    max: {
      control: "number",
      description: "選択できる最大値です。",
    },
    step: {
      control: "number",
      description: "値が変わる刻みです。",
    },
    defaultValue: {
      control: "number",
      description: "初期値です。",
    },
    unit: {
      control: "text",
      description: "値の表示に付ける単位です。空の場合は付けません。",
    },
    showValue: {
      control: "boolean",
      description: "現在の値を文字で表示します。",
    },
    disabled: {
      control: "boolean",
      description: "操作できない状態です。",
    },
    hint: {
      control: "text",
      description: "範囲や刻みを示す補足です。",
    },
    error: {
      control: "text",
      description: "理由と直し方を示すエラーメッセージです。",
    },
    showScale: {
      control: false,
      table: { disable: true },
    },
  },
  args: {
    label: "音量",
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 50,
    unit: "%",
    showValue: true,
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
          "Controlsで範囲と刻みと状態を切り替えて確認します。\nShow codeはControlsの値に連動します。\nスライダーを動かすと、値の表示が更新されます。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => rangeCode(storyContext.args),
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <InputRange label="通常" />
      <InputRange label="無効" disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォーカスの輪郭は消しません。\n無効はスライダーを操作できません。\n現在の値は、単位を付けて文字でも表示します。",
      },
      source: {
        code: [
          rangeCode({ label: "通常" }),
          rangeCode({ label: "無効", disabled: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const WithScale = {
  name: "With Scale",
  render: () => (
    <div style={sectionStyle}>
      <InputRange label="明るさ" defaultValue={70} showScale />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "最小値と最大値をスライダーの両端に表示します。\n範囲の意味が伝わりにくい場合に添えます。",
      },
      source: {
        code: [
          rangeCode({ label: "明るさ", defaultValue: 70 }),
          "",
          "// 最小値と最大値はスライダーの両端に表示します。",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Steps = {
  render: () => (
    <div style={sectionStyle}>
      <InputRange
        label="音量"
        step={10}
        hint="10%ずつ調整できます。"
      />
      <InputRange
        label="再生速度"
        min={0.5}
        max={2}
        step={0.25}
        defaultValue={1}
        unit="倍"
        hint="0.25倍ずつ調整できます。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "刻みは、選ぶ値の細かさに合わせて決めます。\n刻みが大きい場合は、補足で示します。",
      },
      source: {
        code: [
          rangeCode({ label: "音量", step: 10, hint: "10%ずつ調整できます。" }),
          rangeCode({
            label: "再生速度",
            min: 0.5,
            max: 2,
            step: 0.25,
            defaultValue: 1,
            unit: "倍",
            hint: "0.25倍ずつ調整できます。",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
