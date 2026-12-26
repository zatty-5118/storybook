import { useState } from "react";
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
import { InputColor } from "./InputColor.jsx";
import cssText from "./InputColor.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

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

const labelStyle = {
  color: "#333333",
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: 1.5,
};

const colorCode = ({
  label = "テーマカラー",
  defaultValue = "#1c6692",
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

const presetColors = ["#1c6692", "#008a5a", "#b35c00", "#c2185b", "#333333"];

const SwatchesExample = () => {
  const [value, setValue] = useState("#1c6692");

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
                    ? "2px solid #1c6692"
                    : "1px solid #999999",
                borderRadius: "8px",
                boxSizing: "border-box",
                cursor: "pointer",
                height: "44px",
                outline:
                  value.toLowerCase() === preset
                    ? "2px solid #1c6692"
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
          <Source code={cssText} language="css" />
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
    value: {
      control: false,
      table: { disable: true },
    },
    onChange: {
      control: false,
      table: { disable: true },
    },
    name: {
      control: false,
      table: { disable: true },
    },
    id: {
      control: false,
      table: { disable: true },
    },
    ariaDescribedBy: {
      control: false,
      table: { disable: true },
    },
  },
  args: {
    label: "テーマカラー",
    defaultValue: "#1c6692",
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
          colorCode({ label: "テーマカラー", defaultValue: "#1c6692" }),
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
