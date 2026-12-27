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
import { Checkbox, CheckboxGroup } from "./Checkbox.jsx";
import cssSource from "./Checkbox.module.css?raw";

const componentDescription = [
  "選択肢をいくつでも選べる部品です。",
  "",
  "興味のある分野や通知の設定など、複数選んでよいときに使います。1つだけ選ぶときはラジオを使います。",
  "",
  "箱とラベルを組み立てて示し、行全体を押せます。グループでは見出しとヒントとエラーメッセージも組み立て、必須マークは見出しの左に置きます。",
].join("\n");

const interests = [
  { value: "design", label: "デザイン" },
  { value: "frontend", label: "フロントエンド" },
  { value: "backend", label: "バックエンド" },
  { value: "infrastructure", label: "インフラ" },
];

const meta = {
  title: "Components/Input/Checkbox",
  component: Checkbox,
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
      <Checkbox label="利用規約に同意する" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "1つだけ置く基本形です。\n箱だけでなく、ラベルまで含めた行全体を押せます。\n同意のように、入れるか入れないかだけを決める場面に使います。",
      },
      source: {
        code: '<Checkbox label="利用規約に同意する" />',
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-field">
      <div className="sb-demo-section">
        <Checkbox label="未選択" />
        <Checkbox label="選択済み" defaultChecked />
        <Checkbox label="一部選択" indeterminate />
        <Checkbox label="ホバー" state="hover" />
        <Checkbox label="フォーカス" state="focus" />
        <Checkbox label="無効（未選択）" disabled />
        <Checkbox label="無効（選択済み）" defaultChecked disabled />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "一部選択は、全部選ぶ親が半分だけ選ばれている状態です。\nフォーカスでは箱の周りの光で位置を示します。\n無効は押すこともフォーカスもできません。",
      },
      source: {
        code: [
          '<Checkbox label="未選択" />',
          '<Checkbox label="選択済み" defaultChecked />',
          '<Checkbox label="一部選択" indeterminate />',
          '<Checkbox label="無効（未選択）" disabled />',
          '<Checkbox label="無効（選択済み）" defaultChecked disabled />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Group = {
  render: () => (
    <div className="sb-demo-field">
      <CheckboxGroup
        label="興味のある分野"
        hint="当てはまるものをすべて選んでください。"
        options={interests}
        defaultValue={["design"]}
        selectAllLabel="全部選ぶ"
        required
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "見出しとヒントと選択肢を組み立てた形です。\n必須マークは見出しの左に置きます。\n「全部選ぶ」は、一部だけ選ばれている間は一部選択の見た目になります。",
      },
      source: {
        code: [
          "<CheckboxGroup",
          '  label="興味のある分野"',
          '  hint="当てはまるものをすべて選んでください。"',
          "  options={[",
          '    { value: "design", label: "デザイン" },',
          '    { value: "frontend", label: "フロントエンド" },',
          "  ]}",
          '  selectAllLabel="全部選ぶ"',
          "  required",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Horizontal = {
  render: () => (
    <div className="sb-demo-field">
      <CheckboxGroup
        label="連絡方法"
        options={[
          { value: "email", label: "メール" },
          { value: "phone", label: "電話" },
          { value: "chat", label: "チャット" },
          { value: "post", label: "郵送" },
        ]}
        defaultValue={["email"]}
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
          "<CheckboxGroup",
          '  label="連絡方法"',
          "  options={[",
          '    { value: "email", label: "メール" },',
          '    { value: "phone", label: "電話" },',
          "  ]}",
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
      <CheckboxGroup
        label="通知設定"
        options={[
          {
            value: "news",
            label: "お知らせメールを受け取る",
            description: "新しい機能やキャンペーンを月1回ほどお送りします。",
          },
          {
            value: "reminder",
            label: "リマインダーを受け取る",
            description: "予定の前日にメールでお知らせします。",
          },
        ]}
        defaultValue={["reminder"]}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選ぶと何が起きるか、補足が要るときに使います。\nラベルは短く保ち、詳しい説明は下の補足文に書きます。\n補足文まで含めた行全体を押せます。",
      },
      source: {
        code: [
          "<CheckboxGroup",
          '  label="通知設定"',
          "  options={[",
          "    {",
          '      value: "news",',
          '      label: "お知らせメールを受け取る",',
          '      description: "新しい機能やキャンペーンを月1回ほどお送りします。",',
          "    },",
          "  ]}",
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
      <CheckboxGroup
        label="興味のある分野"
        options={interests}
        error="1つ以上選んでください。"
        required
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "1つ以上選ばないと進めないときのエラーです。\nアイコンとメッセージで、直し方が分かるように示します。\n読み上げでも、グループと結び付けて伝えます。",
      },
      source: {
        code: [
          "<CheckboxGroup",
          '  label="興味のある分野"',
          "  options={interests}",
          '  error="1つ以上選んでください。"',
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
        <CheckboxGroup
          label="興味のある分野"
          options={interests}
          required
        />
        <Checkbox label="利用規約に同意する" />
        <Button label="送信する" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "複数選んでよいときはチェックボックス、1つだけ選ぶときはラジオを使います。\n押した瞬間に切り替わる設定にはスイッチを使います。\n送信のような操作はボタンで示します。",
      },
      source: {
        code: [
          '<Text label="名前" placeholder="山田 太郎" required />',
          "<CheckboxGroup",
          '  label="興味のある分野"',
          "  options={interests}",
          "  required",
          "/>",
          '<Checkbox label="利用規約に同意する" />',
          '<Button label="送信する" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
