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

const cssSnippet = `.c-switch {
  display: grid;
  gap: var(--sp-8);
}

.c-switch__row {
  align-items: center;
  box-sizing: border-box;
  cursor: pointer;
  display: flex;
  gap: var(--sp-16);
  justify-content: space-between;
  min-height: 44px;
}

.c-switch__row:has(.c-switch__control:disabled) {
  cursor: not-allowed;
}

.c-switch__text {
  display: grid;
  flex: 1;
  gap: var(--sp-4);
}

.c-switch__label {
  color: var(--cl-text-primary);
  font-size: 16px;
  line-height: 1.5;
}

.c-switch__row:has(.c-switch__control:disabled) .c-switch__label {
  color: var(--cl-text-disabled);
}

.c-switch__required {
  color: var(--cl-error-default);
  font-size: 14px;
  font-weight: 700;
  margin-left: var(--sp-4);
}

.c-switch__description {
  color: var(--cl-text-secondary);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.c-switch__control {
  appearance: none;
  background: var(--cl-gray-200);
  border: 1px solid var(--cl-border-strong);
  border-radius: var(--rd-pill);
  box-sizing: border-box;
  cursor: inherit;
  flex: none;
  height: 32px;
  margin: 0;
  position: relative;
  transition:
    background-color var(--mo-toggle) var(--mo-ease-standard),
    border-color var(--mo-toggle) var(--mo-ease-standard);
  width: 52px;
}

.c-switch__control::after {
  background: var(--cl-white-50);
  border: 1px solid var(--cl-border-strong);
  border-radius: var(--rd-pill);
  box-sizing: border-box;
  content: "";
  height: 24px;
  left: 3px;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  transition: transform var(--mo-toggle) var(--mo-ease-standard);
  width: 24px;
}

.c-switch__control:checked {
  background: var(--cl-blue-600);
  border-color: var(--cl-blue-600);
}

.c-switch__control:checked::after {
  border-color: var(--cl-white-50);
  transform: translate(22px, -50%);
}

.c-switch__control:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

.c-switch__control:disabled {
  background: var(--cl-gray-50);
  border-color: var(--cl-border-default);
}

.c-switch__control:checked:disabled {
  background: var(--cl-blue-200);
  border-color: var(--cl-border-default);
}

.c-switch__control:disabled::after {
  border-color: var(--cl-border-default);
}

.c-switch--error .c-switch__control:not(:disabled) {
  border-color: var(--cl-error-default);
}

.c-switch--error .c-switch__control:focus-visible {
  outline-color: var(--cl-error-default);
}

.c-switch__error {
  color: var(--cl-error-default);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.7;
  margin: 0;
}

@media (prefers-reduced-motion: reduce) {
  .c-switch__control,
  .c-switch__control::after {
    transition: none;
  }
}`;

const componentDescription = [
  "設定のオンとオフを切り替えるための部品です。",
  "切り替えるとすぐに反映される設定に使います。",
  "",
  "送信や保存の確定が必要な選択には、チェックボックスやラジオボタンを使います。",
  "状態は色だけでなく、つまみの位置でも示します。",
  "行の高さは44px以上にし、土台は52px×32pxにします。",
  "",
  "ラベルの下に説明を置くと、切り替えた結果が分かります。",
  "必須は色だけでなく「必須」の文字でも示します。",
  "",
  "エラーはスイッチの近くに置き、理由と直し方を示します。",
  "エラー時はaria-invalidとaria-describedbyでスイッチと結び付けます。",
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

const errorStyle = {
  color: "#ec0000",
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: 1.7,
  margin: 0,
};

const InputSwitch = ({
  label = "お知らせを受け取る",
  description = "",
  defaultChecked = false,
  disabled = false,
  required = false,
  error = "",
}) => {
  const generatedId = useId().replaceAll(":", "");
  const switchId = `c-switch-${generatedId}`;
  const descriptionId = description ? `${switchId}-description` : undefined;
  const errorId = error ? `${switchId}-error` : undefined;
  const describedBy =
    [descriptionId, errorId].filter(Boolean).join(" ") || undefined;
  const [checked, setChecked] = useState(defaultChecked);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    setChecked(defaultChecked);
  }, [defaultChecked]);

  return (
    <div style={wrapperStyle}>
      <label
        style={{
          alignItems: "center",
          boxSizing: "border-box",
          cursor: disabled ? "not-allowed" : "pointer",
          display: "flex",
          gap: "16px",
          justifyContent: "space-between",
          minHeight: "44px",
        }}
      >
        <span
          style={{
            display: "grid",
            flex: 1,
            gap: "4px",
          }}
        >
          <span
            style={{
              color: disabled ? "#999999" : "#333333",
              fontSize: "16px",
              lineHeight: 1.5,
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
                color: "#666666",
                fontSize: "14px",
                lineHeight: 1.7,
              }}
            >
              {description}
            </span>
          ) : null}
        </span>
        <span
          style={{
            display: "inline-flex",
            flex: "none",
            height: "32px",
            position: "relative",
            width: "52px",
          }}
        >
          <input
            id={switchId}
            type="checkbox"
            role="switch"
            checked={checked}
            required={required}
            disabled={disabled}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={describedBy}
            onChange={(event) => setChecked(event.target.checked)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            style={{
              appearance: "none",
              background: disabled
                ? checked
                  ? "#c5e0ef"
                  : "#f7f7f7"
                : checked
                  ? "#227fb4"
                  : "#dddddd",
              border: `1px solid ${
                disabled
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
              height: "32px",
              margin: 0,
              outline: focused
                ? `2px solid ${error ? "#ec0000" : "#227fb4"}`
                : "none",
              outlineOffset: "2px",
              transition:
                "background-color 250ms cubic-bezier(0.22, 1, 0.36, 1), border-color 250ms cubic-bezier(0.22, 1, 0.36, 1)",
              width: "52px",
            }}
          />
          <span
            aria-hidden="true"
            style={{
              background: "#ffffff",
              border: `1px solid ${
                disabled ? "#dddddd" : checked ? "#ffffff" : "#999999"
              }`,
              borderRadius: "9999px",
              boxSizing: "border-box",
              height: "24px",
              left: checked ? "25px" : "3px",
              pointerEvents: "none",
              position: "absolute",
              top: "50%",
              transform: "translateY(-50%)",
              transition:
                "left 250ms cubic-bezier(0.22, 1, 0.36, 1), border-color 250ms cubic-bezier(0.22, 1, 0.36, 1)",
              width: "24px",
            }}
          />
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

const switchCode = ({
  label = "お知らせを受け取る",
  description = "",
  defaultChecked = false,
  disabled = false,
  required = false,
  error = "",
} = {}) =>
  [
    "<InputSwitch",
    `  label=${JSON.stringify(label)}`,
    `  description=${JSON.stringify(description)}`,
    `  defaultChecked={${defaultChecked}}`,
    `  disabled={${disabled}}`,
    `  required={${required}}`,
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
  title: "Components/Input/Switch",
  component: InputSwitch,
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
      description: "切り替える設定の名前です。",
    },
    description: {
      control: "text",
      description: "ラベルの下に置く説明です。",
    },
    defaultChecked: {
      control: "boolean",
      description: "最初からオンになっている状態です。",
    },
    disabled: {
      control: "boolean",
      description: "切り替えられない状態です。",
    },
    required: {
      control: "boolean",
      description: "オンにする必要がある設定です。",
    },
    error: {
      control: "text",
      description: "理由と直し方を示すエラーメッセージです。",
    },
  },
  args: {
    label: "お知らせを受け取る",
    description: "",
    defaultChecked: false,
    disabled: false,
    required: false,
    error: "",
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsでラベルと説明と状態を切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => switchCode(storyContext.args),
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <InputSwitch label="オフ" />
      <InputSwitch label="オン" defaultChecked />
      <InputSwitch label="無効（オフ）" disabled />
      <InputSwitch label="無効（オン）" defaultChecked disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "オンとオフは色だけでなく、つまみの位置でも示します。\n無効な状態では切り替えられず、色も薄くします。",
      },
      source: {
        code: [
          switchCode({ label: "オフ" }),
          switchCode({ label: "オン", defaultChecked: true }),
          switchCode({ label: "無効（オフ）", disabled: true }),
          switchCode({
            label: "無効（オン）",
            defaultChecked: true,
            disabled: true,
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const WithDescription = {
  name: "With Description",
  render: () => (
    <div style={sectionStyle}>
      <InputSwitch
        label="メール通知"
        description="新しいお知らせをメールで受け取ります。"
        defaultChecked
      />
      <InputSwitch
        label="プッシュ通知"
        description="新しいお知らせを端末の通知で受け取ります。"
      />
      <InputSwitch
        label="週次レポート"
        description="1週間のまとめを毎週月曜日に受け取ります。"
        defaultChecked
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "説明には、オンにした結果を短く書きます。\n設定を並べる場合は、ラベルとスイッチの位置をそろえます。",
      },
      source: {
        code: [
          switchCode({
            label: "メール通知",
            description: "新しいお知らせをメールで受け取ります。",
            defaultChecked: true,
          }),
          switchCode({
            label: "プッシュ通知",
            description: "新しいお知らせを端末の通知で受け取ります。",
          }),
          switchCode({
            label: "週次レポート",
            description: "1週間のまとめを毎週月曜日に受け取ります。",
            defaultChecked: true,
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
      <InputSwitch
        label="重要なお知らせ"
        description="利用に必要なお知らせを受け取ります。"
        required
        error="重要なお知らせがオフになっています。オンにしてください。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "エラーは色だけでなく、理由と直し方の文字でも示します。\n必須は「必須」の文字で示します。\nスイッチにはaria-invalidを付け、説明とエラーはaria-describedbyで結び付けます。",
      },
      source: {
        code: switchCode({
          label: "重要なお知らせ",
          description: "利用に必要なお知らせを受け取ります。",
          required: true,
          error: "重要なお知らせがオフになっています。オンにしてください。",
        }),
        language: "jsx",
      },
    },
  },
};
