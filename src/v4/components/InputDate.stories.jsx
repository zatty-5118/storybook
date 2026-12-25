import { useEffect, useId, useRef, useState } from "react";
import { Calendar, Clock } from "lucide-react";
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

const cssSnippet = `.c-date {
  display: grid;
  gap: var(--sp-8);
}

.c-date__label {
  color: var(--cl-text-primary);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.c-date__required {
  color: var(--cl-error-default);
  font-weight: 700;
  margin-left: var(--sp-4);
}

.c-date__field {
  box-sizing: border-box;
  position: relative;
  width: 100%;
}

.c-date__control {
  background: var(--cl-white-50);
  border: 1px solid var(--cl-border-strong);
  border-radius: var(--rd-control);
  box-sizing: border-box;
  color: var(--cl-text-primary);
  font: inherit;
  font-size: 16px;
  line-height: 1.5;
  -webkit-appearance: none;
  appearance: none;
  display: block;
  min-height: 44px;
  padding: 9px 44px 9px var(--sp-12);
  text-align: left;
  transition:
    border-color var(--mo-response) var(--mo-ease-standard),
    box-shadow var(--mo-response) var(--mo-ease-standard);
  width: 100%;
}

/* 標準ピッカーの印は隠し、右側44pxのボタンから開く */
.c-date__control::-webkit-calendar-picker-indicator {
  opacity: 0;
}

/* iOS Safariで日付文字が中央寄せ・全幅になるのを防ぐ */
.c-date__control::-webkit-datetime-edit,
.c-date__control::-webkit-datetime-edit-fields-wrapper {
  padding: 0;
  text-align: left;
}

.c-date__icon-button {
  align-items: center;
  background: transparent;
  border: 0;
  box-sizing: border-box;
  color: var(--cl-text-secondary);
  cursor: pointer;
  display: flex;
  height: 100%;
  justify-content: center;
  min-height: 44px;
  padding: 0;
  position: absolute;
  right: 0;
  top: 0;
  width: 44px;
}

.c-date__icon-button:disabled {
  color: var(--cl-text-disabled);
  cursor: not-allowed;
}

.c-date__control:hover:not(:disabled) {
  border-color: var(--cl-text-secondary);
}

.c-date__control:focus {
  border-color: var(--cl-focus-ring);
  box-shadow: 0 0 0 3px rgb(34 127 180 / 0.18);
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 1px;
}

.c-date__control:disabled {
  background: var(--cl-gray-50);
  border-color: var(--cl-border-default);
  color: var(--cl-text-disabled);
  cursor: not-allowed;
}

.c-date__control[readonly] {
  background: var(--cl-gray-50);
}

.c-date--error .c-date__control {
  border-color: var(--cl-error-default);
}

.c-date--error .c-date__control:focus {
  box-shadow: 0 0 0 3px rgb(236 0 0 / 0.14);
  outline-color: var(--cl-error-default);
}

.c-date__hint {
  color: var(--cl-text-secondary);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.c-date__error {
  color: var(--cl-error-default);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.7;
  margin: 0;
}

@media (prefers-reduced-motion: reduce) {
  .c-date__control {
    transition: none;
  }
}`;

const componentDescription = [
  "日付や時刻を入力するための部品です。",
  "入力欄と右側のアイコンのどちらを押しても、同じ選ぶ画面が開きます。",
  "選ぶ画面はブラウザー標準のものを使います。",
  "",
  "入力欄の高さは44px以上にし、文字は16pxにします。",
  "必須は色だけでなく「必須」の文字でも示します。",
  "選べる範囲や形式は、補足として入力欄の下に置きます。",
  "",
  "初期値と範囲は、種類に合う形式で指定します。",
  "日付は2026-12-25、時刻は09:30の形式で指定します。",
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
  WebkitAppearance: "none",
  appearance: "none",
  display: "block",
  textAlign: "left",
  padding: "9px 44px 9px 12px",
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

const InputDate = ({
  type = "date",
  label = "日付",
  defaultValue = "2026-12-25",
  min = "",
  max = "",
  required = false,
  disabled = false,
  readOnly = false,
  hint = "",
  error = "",
  state = "default",
}) => {
  const generatedId = useId().replaceAll(":", "");
  const [value, setValue] = useState(defaultValue);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);
  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue, type]);
  const inputId = `c-date-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const showFocus = focused || state === "focus";
  const Icon = type === "time" ? Clock : Calendar;
  const openPicker = () => {
    const input = inputRef.current;
    if (!input || disabled || readOnly) return;
    input.focus();
    try {
      input.showPicker();
    } catch {
      input.focus();
    }
  };

  return (
    <div style={wrapperStyle}>
      <label htmlFor={inputId} style={labelStyle}>
        {label}
        {required ? (
          <span style={{ color: "#ec0000", marginLeft: "4px" }}>必須</span>
        ) : null}
      </label>
      <div style={{ boxSizing: "border-box", position: "relative", width: "100%" }}>
        <style>
          {`.c-date__control { -webkit-appearance:none; appearance:none; text-align:left; } .c-date__control::-webkit-calendar-picker-indicator { opacity:0; } .c-date__control::-webkit-datetime-edit, .c-date__control::-webkit-datetime-edit-fields-wrapper { padding:0; text-align:left; }`}
        </style>
        <input
          ref={inputRef}
          className="c-date__control"
          id={inputId}
          type={type}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          min={min || undefined}
          max={max || undefined}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          style={{
            ...controlStyle,
            padding: "9px 44px 9px 12px",
            ...(error ? { borderColor: "#ec0000" } : {}),
            ...(showFocus
              ? {
                  borderColor: error ? "#ec0000" : "#227fb4",
                  boxShadow: error
                    ? "0 0 0 3px rgb(236 0 0 / 0.14)"
                    : "0 0 0 3px rgb(34 127 180 / 0.18)",
                  outline: `2px solid ${error ? "#ec0000" : "#227fb4"}`,
                  outlineOffset: "1px",
                }
              : {}),
            ...(disabled
              ? {
                  background: "#f7f7f7",
                  borderColor: "#dddddd",
                  color: "#999999",
                  cursor: "not-allowed",
                }
              : {}),
            ...(readOnly ? { background: "#f7f7f7" } : {}),
          }}
        />
        <button
          type="button"
          className="c-date__icon-button"
          aria-label={type === "time" ? "時刻を選ぶ" : "日付を選ぶ"}
          disabled={disabled || readOnly}
          onClick={openPicker}
          style={{
            alignItems: "center",
            background: "transparent",
            border: 0,
            boxSizing: "border-box",
            color: disabled ? "#999999" : "#666666",
            cursor: disabled || readOnly ? "not-allowed" : "pointer",
            display: "flex",
            height: "100%",
            justifyContent: "center",
            minHeight: "44px",
            padding: 0,
            position: "absolute",
            right: 0,
            top: 0,
            width: "44px",
            zIndex: 1,
          }}
        >
          <Icon aria-hidden="true" size={20} strokeWidth={2} />
        </button>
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

const dateCode = ({
  type = "date",
  label = "日付",
  defaultValue = "2026-12-25",
  min = "",
  max = "",
  required = false,
  disabled = false,
  readOnly = false,
  hint = "",
  error = "",
} = {}) =>
  [
    "<InputDate",
    `  type=${JSON.stringify(type)}`,
    `  label=${JSON.stringify(label)}`,
    `  defaultValue=${JSON.stringify(defaultValue)}`,
    `  min=${JSON.stringify(min)}`,
    `  max=${JSON.stringify(max)}`,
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
  maxWidth: "360px",
  width: "100%",
};

const meta = {
  title: "Components/Input/Date",
  component: InputDate,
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
      options: ["date", "datetime-local", "month", "week", "time"],
      description: "入力の種類です。内容に合うtypeを使います。",
    },
    label: {
      control: "text",
      description: "入力欄の上に置くラベルです。",
    },
    defaultValue: {
      control: "text",
      description: "初期値です。種類に合う形式で指定します。",
    },
    min: {
      control: "text",
      description: "選べる範囲の下限です。種類に合う形式で指定します。",
    },
    max: {
      control: "text",
      description: "選べる範囲の上限です。種類に合う形式で指定します。",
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
      description: "選べる範囲や形式を示す補足です。",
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
    type: "date",
    label: "日付",
    defaultValue: "2026-12-25",
    min: "",
    max: "",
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
          "Controlsで種類とラベルと状態を切り替えて確認します。\n種類を変えたら、初期値と範囲もその種類の形式に合わせます。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => dateCode(storyContext.args),
      },
    },
  },
};

export const Types = {
  render: () => (
    <div style={sectionStyle}>
      <InputDate
        type="date"
        label="日付"
        defaultValue="2026-12-25"
        hint="年月日を選んでください。"
      />
      <InputDate
        type="time"
        label="時刻"
        defaultValue="09:30"
        hint="時と分を選んでください。"
      />
      <InputDate
        type="datetime-local"
        label="日時"
        defaultValue="2026-12-25T09:30"
        hint="年月日と時刻を選んでください。"
      />
      <InputDate
        type="month"
        label="年月"
        defaultValue="2026-12"
        hint="年と月を選んでください。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "内容に合うtypeを使うと、選ぶための画面がその内容に合います。\n選ぶための画面の見た目はブラウザーによって異なります。\n初期値は種類に合う形式で指定します。",
      },
      source: {
        code: [
          dateCode({
            type: "date",
            label: "日付",
            defaultValue: "2026-12-25",
            hint: "年月日を選んでください。",
          }),
          dateCode({
            type: "time",
            label: "時刻",
            defaultValue: "09:30",
            hint: "時と分を選んでください。",
          }),
          dateCode({
            type: "datetime-local",
            label: "日時",
            defaultValue: "2026-12-25T09:30",
            hint: "年月日と時刻を選んでください。",
          }),
          dateCode({
            type: "month",
            label: "年月",
            defaultValue: "2026-12",
            hint: "年と月を選んでください。",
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
      <InputDate label="通常" />
      <InputDate label="フォーカス" state="focus" />
      <InputDate
        label="範囲指定"
        min="2026-12-01"
        max="2026-12-31"
        hint="2026年12月の中から選んでください。"
      />
      <InputDate label="読み取り専用" readOnly />
      <InputDate label="無効" disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォーカスの輪郭は消しません。\n選べる範囲は補足の文字でも示します。\n読み取り専用は値を読めますが変更できません。\n無効は入力も選択もできません。",
      },
      source: {
        code: [
          dateCode({ label: "通常" }),
          dateCode({
            label: "範囲指定",
            min: "2026-12-01",
            max: "2026-12-31",
            hint: "2026年12月の中から選んでください。",
          }),
          dateCode({ label: "読み取り専用", readOnly: true }),
          dateCode({ label: "無効", disabled: true }),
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
      <InputDate
        label="希望日"
        defaultValue="2027-01-10"
        max="2026-12-31"
        required
        hint="2026年12月31日まで選べます。"
        error="選べる範囲を超えています。2026年12月31日までの日付を選んでください。"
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
        code: dateCode({
          label: "希望日",
          defaultValue: "2027-01-10",
          max: "2026-12-31",
          required: true,
          hint: "2026年12月31日まで選べます。",
          error:
            "選べる範囲を超えています。2026年12月31日までの日付を選んでください。",
        }),
        language: "jsx",
      },
    },
  },
};
