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
import { ChevronDown } from "lucide-react";

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-select {
  display: grid;
  gap: var(--sp-8);
}

.c-select__label {
  color: var(--cl-text-primary);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.c-select__required {
  color: var(--cl-error-default);
  font-weight: 700;
  margin-left: var(--sp-4);
}

.c-select__field {
  position: relative;
}

.c-select__control {
  appearance: none;
  background: var(--cl-white-50);
  border: 1px solid var(--cl-border-strong);
  border-radius: var(--rd-control);
  box-sizing: border-box;
  color: var(--cl-text-primary);
  cursor: pointer;
  font: inherit;
  font-size: 16px;
  line-height: 1.5;
  min-height: 44px;
  padding: 9px 40px 9px var(--sp-12);
  transition:
    border-color var(--mo-response) var(--mo-ease-standard),
    box-shadow var(--mo-response) var(--mo-ease-standard);
  width: 100%;
}

.c-select__control:hover:not(:disabled) {
  border-color: var(--cl-text-secondary);
}

.c-select__control:focus {
  border-color: var(--cl-focus-ring);
  box-shadow: 0 0 0 3px rgb(34 127 180 / 0.18);
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 1px;
}

.c-select__control:disabled {
  background: var(--cl-gray-50);
  border-color: var(--cl-border-default);
  color: var(--cl-text-disabled);
  cursor: not-allowed;
}

.c-select--error .c-select__control {
  border-color: var(--cl-error-default);
}

.c-select--error .c-select__control:focus {
  box-shadow: 0 0 0 3px rgb(236 0 0 / 0.14);
  outline-color: var(--cl-error-default);
}

.c-select__icon {
  color: var(--cl-text-secondary);
  height: 20px;
  pointer-events: none;
  position: absolute;
  right: var(--sp-12);
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
}

.c-select__hint {
  color: var(--cl-text-secondary);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.c-select__error {
  color: var(--cl-error-default);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.7;
  margin: 0;
}

@media (prefers-reduced-motion: reduce) {
  .c-select__control {
    transition: none;
  }
}`;

const componentDescription = [
  "用意した選択肢から1つを選ぶための部品です。",
  "ラベルは選択欄の上に置き、常に見える形にします。",
  "",
  "選択欄の高さは44px以上にし、文字は16pxにします。",
  "未選択の状態は、先頭の空の選択肢の文字で示します。",
  "必須は色だけでなく「必須」の文字でも示します。",
  "",
  "選択肢が多い場合は、まとまりごとに分けて示します。",
  "エラーは選択欄の近くに置き、理由と直し方を示します。",
  "エラー時はaria-invalidとaria-describedbyで選択欄と結び付けます。",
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
  appearance: "none",
  background: "#ffffff",
  border: "1px solid #999999",
  borderRadius: "8px",
  boxSizing: "border-box",
  color: "#333333",
  cursor: "pointer",
  fontFamily: sansFamily,
  fontSize: "16px",
  lineHeight: 1.5,
  minHeight: "44px",
  padding: "9px 40px 9px 12px",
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

const defaultOptions = [
  { value: "tokyo", label: "東京都" },
  { value: "osaka", label: "大阪府" },
  { value: "fukuoka", label: "福岡県" },
];

const Select = ({
  label = "都道府県",
  placeholder = "選択してください",
  defaultValue = "",
  options = defaultOptions,
  groups = [],
  required = false,
  disabled = false,
  hint = "",
  error = "",
  state = "default",
}) => {
  const generatedId = useId().replaceAll(":", "");
  const selectId = `c-select-${generatedId}`;
  const hintId = hint ? `${selectId}-hint` : undefined;
  const errorId = error ? `${selectId}-error` : undefined;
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
      <label htmlFor={selectId} style={labelStyle}>
        {label}
        {required ? (
          <span style={{ color: "#ec0000", marginLeft: "4px" }}>必須</span>
        ) : null}
      </label>
      <div style={fieldStyle}>
        <select
          id={selectId}
          defaultValue={defaultValue}
          required={required}
          disabled={disabled}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          style={{
            ...controlStyle,
            ...(error ? { borderColor: "#ec0000" } : {}),
            ...(disabled
              ? {
                  background: "#f7f7f7",
                  borderColor: "#dddddd",
                  color: "#999999",
                  cursor: "not-allowed",
                }
              : {}),
            ...stateStyle,
          }}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {groups.length > 0
            ? groups.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </optgroup>
              ))
            : options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          focusable="false"
          size={20}
          strokeWidth={2}
          style={{
            color: disabled ? "#999999" : "#666666",
            pointerEvents: "none",
            position: "absolute",
            right: "12px",
            top: "50%",
            transform: "translateY(-50%)",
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

const optionCode = (option, indent) =>
  `${indent}{ value: ${JSON.stringify(option.value)}, label: ${JSON.stringify(option.label)} },`;

const optionsCode = (options) =>
  options.length === 0
    ? "  options={[]}"
    : [
        "  options={[",
        ...options.map((option) => optionCode(option, "    ")),
        "  ]}",
      ].join("\n");

const groupsCode = (groups) =>
  groups.length === 0
    ? "  groups={[]}"
    : [
        "  groups={[",
        ...groups.flatMap((group) => [
          "    {",
          `      label: ${JSON.stringify(group.label)},`,
          "      options: [",
          ...group.options.map((option) => optionCode(option, "        ")),
          "      ],",
          "    },",
        ]),
        "  ]}",
      ].join("\n");

const selectCode = ({
  label = "都道府県",
  placeholder = "選択してください",
  defaultValue = "",
  options = defaultOptions,
  groups = [],
  required = false,
  disabled = false,
  hint = "",
  error = "",
} = {}) =>
  [
    "<Select",
    `  label=${JSON.stringify(label)}`,
    `  placeholder=${JSON.stringify(placeholder)}`,
    `  defaultValue=${JSON.stringify(defaultValue)}`,
    optionsCode(options),
    groupsCode(groups),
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

const prefectureGroups = [
  {
    label: "関東",
    options: [
      { value: "tokyo", label: "東京都" },
      { value: "kanagawa", label: "神奈川県" },
      { value: "chiba", label: "千葉県" },
    ],
  },
  {
    label: "関西",
    options: [
      { value: "osaka", label: "大阪府" },
      { value: "kyoto", label: "京都府" },
      { value: "hyogo", label: "兵庫県" },
    ],
  },
  {
    label: "九州",
    options: [
      { value: "fukuoka", label: "福岡県" },
      { value: "kumamoto", label: "熊本県" },
      { value: "kagoshima", label: "鹿児島県" },
    ],
  },
];

const meta = {
  title: "Components/Input/Select",
  component: Select,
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
      description: "選択欄の上に置くラベルです。",
    },
    placeholder: {
      control: "text",
      description: "未選択のときに示す、先頭の空の選択肢の文字です。",
    },
    defaultValue: {
      control: "text",
      description: "最初に選ばれている選択肢の値です。",
    },
    options: {
      control: false,
      description:
        "選択肢の配列です。各要素はvalueとlabelを持ちます。Controlsでは変更しません。",
    },
    groups: {
      control: false,
      description:
        "まとまりごとに分けた選択肢の配列です。各要素はlabelとoptionsを持ちます。空でない場合はoptionsより優先します。",
    },
    required: {
      control: "boolean",
      description: "必須の選択です。",
    },
    disabled: {
      control: "boolean",
      description: "選択できない状態です。",
    },
    hint: {
      control: "text",
      description: "選び方を示す補足です。",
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
    label: "都道府県",
    placeholder: "選択してください",
    defaultValue: "",
    options: defaultOptions,
    groups: [],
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
          "Controlsでラベルと状態を切り替えて確認します。\nShow codeはControlsの値に連動します。\n選択肢はoptionsとしてShow codeに示します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => selectCode(storyContext.args),
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <Select label="通常" />
      <Select label="フォーカス" state="focus" />
      <Select label="選択済み" defaultValue="tokyo" />
      <Select label="無効" disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォーカスの輪郭は消しません。\n開く向きを示すアイコンは装飾であり、読み上げの対象から外します。\n無効は選択も変更もできません。",
      },
      source: {
        code: [
          selectCode({ label: "通常" }),
          selectCode({ label: "選択済み", defaultValue: "tokyo" }),
          selectCode({ label: "無効", disabled: true }),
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
      <Select
        label="都道府県"
        required
        hint="お住まいの都道府県を選んでください。"
        error="都道府県が選ばれていません。選択肢から選んでください。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "エラーは色だけでなく、理由と直し方の文字でも示します。\n必須は「必須」の文字で示します。\n選択欄にはaria-invalidを付け、補足とエラーはaria-describedbyで結び付けます。",
      },
      source: {
        code: selectCode({
          label: "都道府県",
          required: true,
          hint: "お住まいの都道府県を選んでください。",
          error:
            "都道府県が選ばれていません。選択肢から選んでください。",
        }),
        language: "jsx",
      },
    },
  },
};

export const Groups = {
  render: () => (
    <div style={sectionStyle}>
      <Select
        label="都道府県"
        options={[]}
        groups={prefectureGroups}
        hint="地域ごとに分けて示しています。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選択肢が多い場合は、まとまりごとに分けて探しやすくします。\nまとまりの名前は選択肢そのものにはしません。\ngroupsが空でない場合は、optionsではなくgroupsを示します。",
      },
      source: {
        code: selectCode({
          label: "都道府県",
          options: [],
          groups: prefectureGroups,
          hint: "地域ごとに分けて示しています。",
        }),
        language: "jsx",
      },
    },
  },
};
