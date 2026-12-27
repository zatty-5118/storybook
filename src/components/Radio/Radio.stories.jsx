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
import { Radio, RadioGroup } from "./Radio.jsx";
import cssSource from "./Radio.module.css?raw";

const componentDescription = [
  "選択肢の中から1つだけを選ぶ部品です。",
  "",
  "配送方法や支払い方法など、どれか1つに決めるときに使います。複数選んでよいときはチェックボックスを使います。",
  "",
  "丸とラベルを組み立てて示し、行全体を押せます。グループでは見出しとヒントとエラーメッセージも組み立て、必須マークは見出しの左に置きます。",
].join("\n");

const deliveries = [
  { value: "standard", label: "通常配送" },
  { value: "express", label: "お急ぎ便" },
  { value: "pickup", label: "店舗受け取り" },
];

const meta = {
  title: "Components/Input/Radio",
  component: Radio,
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
      <RadioGroup
        label="配送方法"
        hint="受け取り方を1つ選んでください。"
        options={deliveries}
        defaultValue="standard"
        required
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "見出しとヒントと選択肢を組み立てた基本形です。\n必須マークは見出しの左に置きます。\n1つ選ぶと、前に選んでいたものは自動で外れます。",
      },
      source: {
        code: [
          "<RadioGroup",
          '  label="配送方法"',
          '  hint="受け取り方を1つ選んでください。"',
          "  options={[",
          '    { value: "standard", label: "通常配送" },',
          '    { value: "express", label: "お急ぎ便" },',
          "  ]}",
          '  defaultValue="standard"',
          "  required",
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
        <Radio label="未選択" name="radio-states" />
        <Radio label="選択済み" name="radio-states" defaultChecked />
        <Radio label="ホバー" name="radio-states-hover" state="hover" />
        <Radio label="フォーカス" name="radio-states-focus" state="focus" />
        <Radio label="無効（未選択）" name="radio-states-disabled" disabled />
        <Radio
          label="無効（選択済み）"
          name="radio-states-disabled-checked"
          defaultChecked
          disabled
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選択済みは丸の真ん中の点で示します。\nフォーカスでは丸の周りの光で位置を示し、矢印キーで選択肢を移れます。\n無効は押すこともフォーカスもできません。",
      },
      source: {
        code: [
          '<Radio label="未選択" name="delivery" />',
          '<Radio label="選択済み" name="delivery" defaultChecked />',
          '<Radio label="無効（未選択）" name="delivery" disabled />',
          '<Radio label="無効（選択済み）" name="delivery" defaultChecked disabled />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Horizontal = {
  render: () => (
    <div className="sb-demo-field">
      <RadioGroup
        label="連絡方法"
        options={[
          { value: "email", label: "メール" },
          { value: "phone", label: "電話" },
          { value: "chat", label: "チャット" },
          { value: "post", label: "郵送" },
        ]}
        defaultValue="email"
        direction="horizontal"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選択肢の名前が短く、数が少ないときに横へ並べます。\n幅が足りなければ次の行へ折り返します。\n名前が長い選択肢や、補足文が付く場合は縦並びにします。",
      },
      source: {
        code: [
          "<RadioGroup",
          '  label="連絡方法"',
          "  options={[",
          '    { value: "email", label: "メール" },',
          '    { value: "phone", label: "電話" },',
          "  ]}",
          '  defaultValue="email"',
          '  direction="horizontal"',
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const WithDescription = {
  render: () => (
    <div className="sb-demo-field">
      <RadioGroup
        label="配送方法"
        options={[
          {
            value: "standard",
            label: "通常配送",
            description: "2日から3日でお届けします。送料は無料です。",
          },
          {
            value: "express",
            label: "お急ぎ便",
            description: "翌日にお届けします。送料は550円です。",
          },
          {
            value: "pickup",
            label: "店舗受け取り",
            description: "注文の翌日から、選んだ店舗で受け取れます。",
          },
        ]}
        defaultValue="standard"
        required
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選ぶと何が変わるか、補足が要るときに使います。\nラベルは短く保ち、日数や料金の違いは下の補足文に書きます。\n補足文まで含めた行全体を押せます。",
      },
      source: {
        code: [
          "<RadioGroup",
          '  label="配送方法"',
          "  options={[",
          "    {",
          '      value: "standard",',
          '      label: "通常配送",',
          '      description: "2日から3日でお届けします。送料は無料です。",',
          "    },",
          "  ]}",
          '  defaultValue="standard"',
          "  required",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Error = {
  render: () => (
    <div className="sb-demo-field">
      <RadioGroup
        label="配送方法"
        options={deliveries}
        error="配送方法を選んでください。"
        required
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "どれか1つ選ばないと進めないときのエラーです。\nアイコンとメッセージで、直し方が分かるように示します。\n最初から1つ選んでおけば、このエラー自体を避けられます。",
      },
      source: {
        code: [
          "<RadioGroup",
          '  label="配送方法"',
          "  options={deliveries}",
          '  error="配送方法を選んでください。"',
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
      <div className="sb-demo-section">
        <Text label="名前" placeholder="山田 太郎" required autoComplete="name" />
        <RadioGroup
          label="配送方法"
          options={deliveries}
          defaultValue="standard"
          required
        />
        <Button label="注文を確定する" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "1つだけ選ぶときはラジオ、複数選んでよいときはチェックボックスを使います。\n選択肢が多いときは、場所を取らないセレクトが合います。\n確定のような操作はボタンで示します。",
      },
      source: {
        code: [
          '<Text label="名前" placeholder="山田 太郎" required />',
          "<RadioGroup",
          '  label="配送方法"',
          "  options={deliveries}",
          '  defaultValue="standard"',
          "  required",
          "/>",
          '<Button label="注文を確定する" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
