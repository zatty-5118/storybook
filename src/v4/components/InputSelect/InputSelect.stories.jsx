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
import { InputSelect } from "./InputSelect.jsx";
import cssText from "./InputSelect.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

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

const defaultOptions = [
  { value: "tokyo", label: "東京都" },
  { value: "osaka", label: "大阪府" },
  { value: "fukuoka", label: "福岡県" },
];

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
    "<InputSelect",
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
  component: InputSelect,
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
    value: {
      control: false,
      table: { disable: true },
    },
    onChange: {
      control: false,
      table: { disable: true },
    },
    onBlur: {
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
    autoComplete: {
      control: false,
      table: { disable: true },
    },
    ariaDescribedBy: {
      control: false,
      table: { disable: true },
    },
    className: {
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
      <InputSelect label="通常" />
      <InputSelect label="フォーカス" state="focus" />
      <InputSelect label="選択済み" defaultValue="tokyo" />
      <InputSelect label="無効" disabled />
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
      <InputSelect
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
      <InputSelect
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
