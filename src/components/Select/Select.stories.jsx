import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Button } from "../Button/Button.jsx";
import { Text } from "../Text/Text.jsx";
import { Select } from "./Select.jsx";
import cssSource from "./Select.module.css?raw";

const componentDescription = [
  "選択肢の中から1つを選ぶための部品です。",
  "",
  "都道府県やカテゴリなど、決まった選択肢から選ぶときに使います。選択肢が少ないときはラジオを使います。",
  "",
  "ラベルとヒントとエラーメッセージを組み立てて示します。必須マークはラベルの左に置き、入力欄は置かれた幅いっぱいに広がります。",
].join("\n");

const prefectures = [
  { value: "hokkaido", label: "北海道" },
  { value: "tokyo", label: "東京都" },
  { value: "aichi", label: "愛知県" },
  { value: "osaka", label: "大阪府" },
  { value: "fukuoka", label: "福岡県" },
];

const prefectureGroups = [
  {
    label: "北海道・東北",
    options: [
      { value: "hokkaido", label: "北海道" },
      { value: "aomori", label: "青森県" },
      { value: "iwate", label: "岩手県" },
    ],
  },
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
];

const selectCode = ({
  label = "都道府県",
  hint,
  error,
  required = false,
  defaultValue,
  disabled = false,
  grouped = false,
} = {}) =>
  [
    "<Select",
    `  label=${JSON.stringify(label)}`,
    hint ? `  hint=${JSON.stringify(hint)}` : null,
    error ? `  error=${JSON.stringify(error)}` : null,
    required ? "  required" : null,
    defaultValue ? `  defaultValue=${JSON.stringify(defaultValue)}` : null,
    disabled ? "  disabled" : null,
    grouped
      ? "  options={[\n    { label: \"関東\", options: [{ value: \"tokyo\", label: \"東京都\" }] },\n  ]}"
      : "  options={[\n    { value: \"tokyo\", label: \"東京都\" },\n    { value: \"osaka\", label: \"大阪府\" },\n  ]}",
    "/>",
  ]
    .filter(Boolean)
    .join("\n");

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
      <Select
        label="都道府県"
        hint="お住まいの都道府県を選んでください。"
        options={prefectures}
        required
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ラベルとヒントと選択欄の基本形です。\n必須マークはラベルの左に置きます。\n未選択のときは「選択してください」を薄い色で示します。",
      },
      source: {
        code: selectCode({
          hint: "お住まいの都道府県を選んでください。",
          required: true,
        }),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-field">
      <div className="sb-demo-section">
        <Select label="通常" options={prefectures} />
        <Select label="ホバー" options={prefectures} state="hover" />
        <Select label="フォーカス" options={prefectures} state="focus" />
        <Select label="選択済み" options={prefectures} defaultValue="tokyo" />
        <Select
          label="無効な選択肢あり"
          options={[
            { value: "standard", label: "通常配送" },
            { value: "express", label: "お急ぎ便（現在利用できません）", disabled: true },
            { value: "pickup", label: "店舗受け取り" },
          ]}
        />
        <Select label="無効" options={prefectures} disabled />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォーカスでは枠の色と外側の光で位置を示します。\n選べない選択肢は項目ごとに無効にできます。\n無効は開くこともフォーカスもできません。",
      },
      source: {
        code: [
          selectCode({ label: "通常" }),
          selectCode({ label: "選択済み", defaultValue: "tokyo" }),
          selectCode({ label: "無効", disabled: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Error = {
  render: () => (
    <div className="sb-demo-field">
      <Select
        label="都道府県"
        options={prefectures}
        error="都道府県を選んでください。"
        required
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "エラーでは枠が赤くなり、アイコンとメッセージで理由を示します。\n直し方が分かる文言にします。\n読み上げでも、選択欄と結び付けて伝えます。",
      },
      source: {
        code: selectCode({
          error: "都道府県を選んでください。",
          required: true,
        }),
        language: "jsx",
      },
    },
  },
};

export const Groups = {
  render: () => (
    <div className="sb-demo-field">
      <Select label="都道府県" options={prefectureGroups} required />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選択肢が多いときは、見出しでグループに分けます。\n見出し自体は選べません。\nグループの分け方は、探す人の見当が付く単位にします。",
      },
      source: {
        code: selectCode({ required: true, grouped: true }),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-field">
      <div className="sb-demo-section">
        <Text label="名前" placeholder="山田 太郎" required autoComplete="name" />
        <Select label="都道府県" options={prefectures} required />
        <Button label="送信する" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選択肢が多いときや、場所を取りたくないときに使います。\n選択肢が2つから5つほどなら、全部見えるラジオのほうが選びやすくなります。\n送信のような操作はボタンで示します。",
      },
      source: {
        code: [
          '<Text label="名前" placeholder="山田 太郎" required />',
          selectCode({ required: true }),
          '<Button label="送信する" />',
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
