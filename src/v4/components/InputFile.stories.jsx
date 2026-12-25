import { useId, useState } from "react";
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
import { Upload } from "lucide-react";

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-file {
  display: grid;
  gap: var(--sp-8);
}

.c-file__label {
  color: var(--cl-text-primary);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.c-file__required {
  color: var(--cl-error-default);
  font-weight: 700;
  margin-left: var(--sp-4);
}

.c-file__control {
  align-items: center;
  background: var(--cl-white-50);
  border: 1px solid var(--cl-border-strong);
  border-radius: var(--rd-control);
  box-sizing: border-box;
  color: var(--cl-text-primary);
  cursor: pointer;
  display: inline-flex;
  font-size: 16px;
  font-weight: 700;
  gap: var(--sp-8);
  justify-content: center;
  line-height: 1.5;
  min-height: 44px;
  padding: 9px var(--sp-16);
  transition:
    border-color var(--mo-response) var(--mo-ease-standard),
    box-shadow var(--mo-response) var(--mo-ease-standard);
  width: fit-content;
}

.c-file__control:hover {
  border-color: var(--cl-text-secondary);
}

.c-file__control:focus-within {
  border-color: var(--cl-focus-ring);
  box-shadow: 0 0 0 3px rgb(34 127 180 / 0.18);
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 1px;
}

.c-file__input {
  height: 1px;
  opacity: 0;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}

.c-file__icon {
  flex: none;
  height: 20px;
  width: 20px;
}

.c-file--disabled .c-file__control {
  background: var(--cl-gray-50);
  border-color: var(--cl-border-default);
  color: var(--cl-text-disabled);
  cursor: not-allowed;
}

.c-file--error .c-file__control {
  border-color: var(--cl-error-default);
}

.c-file--error .c-file__control:focus-within {
  box-shadow: 0 0 0 3px rgb(236 0 0 / 0.14);
  outline-color: var(--cl-error-default);
}

.c-file__names {
  color: var(--cl-text-primary);
  font-size: 14px;
  line-height: 1.7;
  list-style: none;
  margin: 0;
  overflow-wrap: anywhere;
  padding: 0;
}

.c-file__empty {
  color: var(--cl-text-secondary);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.c-file__hint {
  color: var(--cl-text-secondary);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.c-file__error {
  color: var(--cl-error-default);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.7;
  margin: 0;
}

@media (prefers-reduced-motion: reduce) {
  .c-file__control {
    transition: none;
  }
}`;

const componentDescription = [
  "ファイルを選ぶための部品です。",
  "ラベルは選択ボタンの上に置き、常に見える形にします。",
  "",
  "選択ボタンは高さ44px以上にし、押せる範囲を確保します。",
  "選択したファイル名は、ボタンの近くに文字で表示します。",
  "未選択のときは、未選択であることを文字で示します。",
  "受け付ける形式や容量の上限は、補足として下に置きます。",
  "",
  "必須は色だけでなく「必須」の文字でも示します。",
  "エラーは選択ボタンの近くに置き、理由と直し方を示します。",
  "エラー時はaria-invalidとaria-describedbyで入力欄と結び付けます。",
  "ドラッグアンドドロップは、別のパターンとして扱います。",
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
  alignItems: "center",
  background: "#ffffff",
  border: "1px solid #999999",
  borderRadius: "8px",
  boxSizing: "border-box",
  color: "#333333",
  cursor: "pointer",
  display: "inline-flex",
  fontSize: "16px",
  fontWeight: 700,
  gap: "8px",
  justifyContent: "center",
  lineHeight: 1.5,
  minHeight: "44px",
  padding: "9px 16px",
  transition:
    "border-color 150ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 150ms cubic-bezier(0.22, 1, 0.36, 1)",
  width: "fit-content",
};

const visuallyHiddenStyle = {
  height: "1px",
  opacity: 0,
  overflow: "hidden",
  position: "absolute",
  whiteSpace: "nowrap",
  width: "1px",
};

const namesStyle = {
  color: "#333333",
  fontSize: "14px",
  lineHeight: 1.7,
  listStyle: "none",
  margin: 0,
  overflowWrap: "anywhere",
  padding: 0,
};

const emptyStyle = {
  color: "#666666",
  fontSize: "14px",
  lineHeight: 1.7,
  margin: 0,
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

const InputFile = ({
  label = "添付ファイル",
  accept = "",
  multiple = false,
  buttonLabel = "ファイルを選択",
  required = false,
  disabled = false,
  hint = "",
  error = "",
}) => {
  const generatedId = useId().replaceAll(":", "");
  const inputId = `c-file-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const [fileNames, setFileNames] = useState([]);
  const [focused, setFocused] = useState(false);

  return (
    <div style={wrapperStyle}>
      <span style={labelStyle}>
        {label}
        {required ? (
          <span style={{ color: "#ec0000", marginLeft: "4px" }}>必須</span>
        ) : null}
      </span>
      <label
        htmlFor={inputId}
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
          ...(focused && !disabled
            ? {
                borderColor: error ? "#ec0000" : "#227fb4",
                boxShadow: error
                  ? "0 0 0 3px rgb(236 0 0 / 0.14)"
                  : "0 0 0 3px rgb(34 127 180 / 0.18)",
                outline: `2px solid ${error ? "#ec0000" : "#227fb4"}`,
                outlineOffset: "1px",
              }
            : {}),
        }}
      >
        <Upload
          aria-hidden="true"
          focusable="false"
          size={20}
          strokeWidth={2}
          style={{ flex: "none" }}
        />
        {buttonLabel}
        <input
          id={inputId}
          type="file"
          accept={accept || undefined}
          multiple={multiple}
          required={required}
          disabled={disabled}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          onChange={(event) =>
            setFileNames(
              Array.from(event.target.files ?? []).map((file) => file.name),
            )
          }
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={visuallyHiddenStyle}
        />
      </label>
      {fileNames.length > 0 ? (
        <ul style={namesStyle}>
          {fileNames.map((fileName) => (
            <li key={fileName}>{fileName}</li>
          ))}
        </ul>
      ) : (
        <p style={emptyStyle}>ファイルが選択されていません。</p>
      )}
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

const fileCode = ({
  label = "添付ファイル",
  accept = "",
  multiple = false,
  buttonLabel = "ファイルを選択",
  required = false,
  disabled = false,
  hint = "",
  error = "",
} = {}) =>
  [
    "<InputFile",
    `  label=${JSON.stringify(label)}`,
    `  accept=${JSON.stringify(accept)}`,
    `  multiple={${multiple}}`,
    `  buttonLabel=${JSON.stringify(buttonLabel)}`,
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

const meta = {
  title: "Components/Input/File",
  component: InputFile,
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
      description: "選択ボタンの上に置くラベルです。",
    },
    accept: {
      control: "text",
      description: "受け付けるファイル形式です。空の場合は制限しません。",
    },
    multiple: {
      control: "boolean",
      description: "複数のファイルを一度に選択できます。",
    },
    buttonLabel: {
      control: "text",
      description: "選択ボタンに表示する文字です。",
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
      description: "形式や容量の上限を示す補足です。",
    },
    error: {
      control: "text",
      description: "理由と直し方を示すエラーメッセージです。",
    },
  },
  args: {
    label: "添付ファイル",
    accept: "",
    multiple: false,
    buttonLabel: "ファイルを選択",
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
          "Controlsでラベルと形式と状態を切り替えて確認します。\nShow codeはControlsの値に連動します。\nファイルを選ぶと、選択したファイル名が表示されます。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => fileCode(storyContext.args),
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <InputFile label="通常" />
      <InputFile label="無効" disabled />
      <InputFile
        label="補足あり"
        accept=".pdf,.png,.jpg"
        hint="PDF、PNG、JPG形式のファイルを選択できます。1ファイルあたり10MBまでです。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォーカスの輪郭は、選択ボタンに表示します。\n無効はファイルを選択できません。\n受け付ける形式と容量の上限は、選ぶ前に補足で示します。",
      },
      source: {
        code: [
          fileCode({ label: "通常" }),
          fileCode({ label: "無効", disabled: true }),
          fileCode({
            label: "補足あり",
            accept: ".pdf,.png,.jpg",
            hint: "PDF、PNG、JPG形式のファイルを選択できます。1ファイルあたり10MBまでです。",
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
      <InputFile
        label="添付ファイル"
        accept=".pdf"
        required
        hint="PDF形式のファイルを選択できます。"
        error="ファイルが選択されていません。ファイルを選択してください。"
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
        code: fileCode({
          label: "添付ファイル",
          accept: ".pdf",
          required: true,
          hint: "PDF形式のファイルを選択できます。",
          error:
            "ファイルが選択されていません。ファイルを選択してください。",
        }),
        language: "jsx",
      },
    },
  },
};

export const Multiple = {
  render: () => (
    <div style={sectionStyle}>
      <InputFile
        label="画像ファイル"
        accept="image/*"
        multiple
        buttonLabel="画像を選択"
        hint="画像ファイルを選択できます。複数選択できます。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "複数のファイルを一度に選択できます。\n選択したファイル名は、すべて文字で表示します。\nドラッグアンドドロップは、別のパターンとして扱います。",
      },
      source: {
        code: fileCode({
          label: "画像ファイル",
          accept: "image/*",
          multiple: true,
          buttonLabel: "画像を選択",
          hint: "画像ファイルを選択できます。複数選択できます。",
        }),
        language: "jsx",
      },
    },
  },
};
