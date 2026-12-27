import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Button } from "../Button/Button.jsx";
import { Select } from "../Select/Select.jsx";
import { DateField } from "./Date.jsx";
import cssSource from "./Date.module.css?raw";

const componentDescription = [
  "日付や時刻を選ぶ入力欄です。",
  "",
  "予約日や生年月日など、カレンダーから選ぶほうが間違えにくいときに使います。",
  "",
  "ラベルとヒントとエラーメッセージを組み立てて示し、必須マークはラベルの左に置きます。右側のアイコンを押しても、入力欄と同じカレンダーが開きます。",
].join("\n");

const meta = {
  title: "Components/Input/Date",
  component: DateField,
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
      <DateField label="予約日" hint="来店する日を選んでください。" required />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ラベルとヒントと入力欄を組み立てた基本形です。\n必須マークはラベルの左に置きます。\n右側のカレンダーアイコンを押しても、入力欄と同じカレンダーが開きます。",
      },
      source: {
        code: [
          "<DateField",
          '  label="予約日"',
          '  hint="来店する日を選んでください。"',
          "  required",
          "/>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Types = {
  render: () => (
    <div className="sb-demo-field">
      <div className="sb-demo-section">
        <DateField label="日付" type="date" defaultValue="2026-12-27" />
        <DateField
          label="日時"
          type="datetime-local"
          defaultValue="2026-12-27T18:00"
        />
        <DateField label="時刻" type="time" defaultValue="18:00" />
        <DateField label="月" type="month" defaultValue="2026-12" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選ぶものに合わせて、日付、日時、時刻、月を使い分けます。\n時刻では時計のアイコンに変わります。\nカレンダーの見た目は、使う端末の標準のものになります。",
      },
      source: {
        code: [
          '<DateField label="日付" type="date" />',
          '<DateField label="日時" type="datetime-local" />',
          '<DateField label="時刻" type="time" />',
          '<DateField label="月" type="month" />',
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
        <DateField label="通常" />
        <DateField label="ホバー" state="hover" />
        <DateField label="フォーカス" state="focus" />
        <DateField label="入力済み" defaultValue="2026-12-27" />
        <DateField label="読み取り専用" defaultValue="2026-12-27" readOnly />
        <DateField label="無効" defaultValue="2026-12-27" disabled />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォーカスでは枠の色と周りの光で位置を示します。\n読み取り専用は選んだ日付を見せたまま、変更だけを止めます。\n無効は押すこともフォーカスもできません。",
      },
      source: {
        code: [
          '<DateField label="通常" />',
          '<DateField label="入力済み" defaultValue="2026-12-27" />',
          '<DateField label="読み取り専用" defaultValue="2026-12-27" readOnly />',
          '<DateField label="無効" defaultValue="2026-12-27" disabled />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Range = {
  render: () => (
    <div className="sb-demo-field">
      <DateField
        label="予約日"
        hint="2026年12月27日から2027年1月26日まで選べます。"
        min="2026-12-27"
        max="2027-01-26"
        required
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選べる範囲を絞るときに使います。\n範囲の外の日付はカレンダーで選べなくなります。\n選べる範囲は、ヒントにも書いておきます。",
      },
      source: {
        code: [
          "<DateField",
          '  label="予約日"',
          '  hint="2026年12月27日から2027年1月26日まで選べます。"',
          '  min="2026-12-27"',
          '  max="2027-01-26"',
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
      <DateField
        label="予約日"
        defaultValue="2026-12-20"
        error="過去の日付は選べません。今日以降の日付を選んでください。"
        required
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選べない日付が入っているときのエラーです。\nアイコンとメッセージで、直し方が分かるように示します。\n範囲を絞れる場合は、先に選べなくしておきます。",
      },
      source: {
        code: [
          "<DateField",
          '  label="予約日"',
          '  error="過去の日付は選べません。今日以降の日付を選んでください。"',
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
        <DateField label="予約日" required />
        <DateField label="開始時刻" type="time" defaultValue="18:00" required />
        <Select
          label="人数"
          options={[
            { value: "1", label: "1名" },
            { value: "2", label: "2名" },
            { value: "3", label: "3名" },
            { value: "4", label: "4名" },
          ]}
          defaultValue="2"
          required
        />
        <Button label="予約する" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "予約のように、日付と時刻と人数を組み合わせる場面で使います。\n人数のように決まった候補から選ぶものはセレクトが合います。\n確定のような操作はボタンで示します。",
      },
      source: {
        code: [
          '<DateField label="予約日" required />',
          '<DateField label="開始時刻" type="time" required />',
          '<Select label="人数" options={people} required />',
          '<Button label="予約する" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
