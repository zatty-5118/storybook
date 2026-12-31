import { useState } from "react";
import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { ColorField } from "./Color.jsx";
import cssSource from "./Color.module.css?raw";

const componentDescription = [
  "色を選ぶ入力欄です。",
  "",
  "テーマカラーやラベルの色など、色そのものを決めるときに使います。",
  "",
  "色の見本と16進数の値を並べて示し、どちらを変えても揃います。よく使う色は見本を押すだけで選べます。",
].join("\n");

const presets = [
  { value: "#1c6692", label: "青" },
  { value: "#259d63", label: "緑" },
  { value: "#8a5a00", label: "茶" },
  { value: "#ec0000", label: "赤" },
  { value: "#7b4ba8", label: "紫" },
  { value: "#111111", label: "黒" },
];

const previewClasses = {
  "#1c6692": "sb-demo-color-preview-blue",
  "#259d63": "sb-demo-color-preview-green",
  "#8a5a00": "sb-demo-color-preview-amber",
  "#ec0000": "sb-demo-color-preview-red",
  "#7b4ba8": "sb-demo-color-preview-purple",
  "#111111": "sb-demo-color-preview-black",
};

const ThemeColorUsage = () => {
  const [color, setColor] = useState("#1c6692");
  return (
    <div className="sb-demo-section">
      <ColorField
        label="テーマカラー"
        hint="ボタンの色に使います。"
        value={color}
        swatches={presets}
        onChange={setColor}
        required
      />
      <span
        className={`sb-demo-color-preview ${previewClasses[color] ?? ""}`.trim()}
      >
        プレビュー
      </span>
    </div>
  );
};

const meta = {
  title: "Components/Input/Color",
  component: ColorField,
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
          <Stories />
          <Heading>CSS</Heading>
          <Source code={cssSource} language="css" />
        </>
      ),
    },
  },
};

export default meta;

export const Default = {
  render: () => (
    <div className="sb-demo-field">
      <ColorField label="テーマカラー" hint="ボタンの色に使います。" required />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "色の見本と値を並べた基本形です。\n必須マークはラベルの左に置きます。\n見本を押すと標準のカラーピッカーが開き、値は書き換えても選べます。",
      },
      source: {
        code: [
          "<ColorField",
          '  label="テーマカラー"',
          '  hint="ボタンの色に使います。"',
          "  required",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Swatches = {
  render: () => (
    <div className="sb-demo-field">
      <ColorField label="ラベルの色" swatches={presets} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "よく使う色を並べると、押すだけで選べます。\n選んだ色にはチェックと輪の印が付きます。\n並べる色は、使う場面に合わせて絞ります。",
      },
      source: {
        code: [
          "<ColorField",
          '  label="ラベルの色"',
          "  swatches={[",
          '    { value: "#1c6692", label: "青" },',
          '    { value: "#259d63", label: "緑" },',
          "  ]}",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-field">
      <div className="sb-demo-section">
        <ColorField label="通常" />
        <ColorField label="ホバー" state="hover" />
        <ColorField label="フォーカス" state="focus" />
        <ColorField label="無効" disabled />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォーカスでは枠の色と周りの光で位置を示します。\n無効は見本も値も変更できません。\n色そのものは、無効でも分かるように残します。",
      },
      source: {
        code: [
          '<ColorField label="通常" />',
          '<ColorField label="無効" disabled />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Error = {
  render: () => (
    <div className="sb-demo-field">
      <ColorField
        label="テーマカラー"
        defaultValue="#1c6692"
        error="色の値の書き方が合っていません。#1c6692のように書いてください。"
        required
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "値の書き方が合わないときのエラーです。\nアイコンとメッセージで、直し方が分かるように示します。\n書き方の例も一緒に書きます。",
      },
      source: {
        code: [
          "<ColorField",
          '  label="テーマカラー"',
          '  error="色の値の書き方が合っていません。#1c6692のように書いてください。"',
          "  required",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-field">
      <ThemeColorUsage />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "テーマカラーの設定では、選んだ色がどこに効くかプレビューで示します。\n見本を押すと、プレビューのボタンの色も変わります。\n保存のような操作はボタンで示します。",
      },
      source: {
        code: [
          "<ColorField",
          '  label="テーマカラー"',
          '  hint="ボタンの色に使います。"',
          "  swatches={presets}",
          "  required",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
