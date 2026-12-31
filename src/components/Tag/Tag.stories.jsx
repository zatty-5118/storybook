import { useState } from "react";
import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Tag } from "./Tag.jsx";
import cssSource from "./Tag.module.css?raw";

const componentDescription = [
  "分類や選んだ条件を示す小さな札です。",
  "",
  "記事の分類や、絞り込みの条件を並べるときに使います。",
  "",
  "外せる形と選べる形があり、数が多いときは折り返して並べます。状態の表示にはBadgeを使います。",
].join("\n");

const meta = {
  title: "Components/Tag",
  component: Tag,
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
  render: () => <Tag label="フロントエンド" />,
  parameters: {
    docs: {
      description: {
        story:
          "分類名だけの基本形です。\n名前は短くします。\n並べるときは間隔を揃えます。",
      },
      source: {
        code: '<Tag label="フロントエンド" />',
        language: "jsx",
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div className="sb-demo-row">
      <Tag label="淡い色" variant="soft" />
      <Tag label="枠線" variant="outline" />
      <Tag label="塗り" variant="filled" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "淡い色、枠線、塗りの3形です。\n同じ並びでは形を揃えます。\n塗りは選ばれている状態に寄せます。",
      },
      source: {
        code: [
          '<Tag label="淡い色" variant="soft" />',
          '<Tag label="枠線" variant="outline" />',
          '<Tag label="塗り" variant="filled" />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

const RemovableDemo = () => {
  const [tags, setTags] = useState(["React", "TypeScript", "CSS"]);
  return (
    <div className="sb-demo-row">
      {tags.map((tag) => (
        <Tag
          key={tag}
          label={tag}
          onRemove={() => setTags(tags.filter((item) => item !== tag))}
        />
      ))}
      {tags.length === 0 ? <span>条件はありません。</span> : null}
    </div>
  );
};

export const Removable = {
  render: () => <RemovableDemo />,
  parameters: {
    docs: {
      description: {
        story:
          "×で外せる形です。実際に押すと消えます。\n検索条件や選んだ項目に使います。\n×には、外す対象が分かる名前を付けます。",
      },
      source: {
        code: [
          '<Tag label="React" onRemove={() => {}} />',
          '<Tag label="TypeScript" onRemove={() => {}} />',
          '<Tag label="CSS" onRemove={() => {}} />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

const SelectableDemo = () => {
  const [selected, setSelected] = useState(["すべて"]);
  const options = ["すべて", "記事", "写真", "動画"];
  const toggle = (option) => {
    setSelected(
      selected.includes(option)
        ? selected.filter((item) => item !== option)
        : [...selected, option],
    );
  };
  return (
    <div className="sb-demo-row">
      {options.map((option) => (
        <Tag
          key={option}
          label={option}
          selectable
          selected={selected.includes(option)}
          onSelect={() => toggle(option)}
        />
      ))}
    </div>
  );
};

export const Selectable = {
  render: () => <SelectableDemo />,
  parameters: {
    docs: {
      description: {
        story:
          "押して選べる形です。実際に押すと切り替わります。\n選ばれているものは塗りで示します。\n絞り込みの切り替えに使います。",
      },
      source: {
        code: [
          '<Tag label="すべて" selectable selected onSelect={() => {}} />',
          '<Tag label="記事" selectable onSelect={() => {}} />',
          '<Tag label="写真" selectable onSelect={() => {}} />',
          '<Tag label="動画" selectable onSelect={() => {}} />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-row">
      <Tag label="通常" selectable />
      <Tag label="ホバー" selectable state="hover" />
      <Tag label="フォーカス" selectable state="focus" />
      <Tag label="選択済み" selectable selected />
      <Tag label="無効" selectable disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "通常、ホバー、フォーカス、選択済み、無効の見え方です。\nフォーカスの輪は消しません。\n無効は薄くして示します。",
      },
      source: {
        code: [
          '<Tag label="通常" selectable />',
          '<Tag label="選択済み" selectable selected />',
          '<Tag label="無効" selectable disabled />',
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
        <div className="sb-demo-row">
          <Tag label="フロントエンド" />
          <Tag label="React" />
          <Tag label="デザイン" />
          <Tag label="アクセシビリティ" />
          <Tag label="パフォーマンス" />
        </div>
        <div className="sb-demo-row">
          <Tag label="React" variant="filled" onRemove={() => {}} />
          <Tag label="2026年" variant="filled" onRemove={() => {}} />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "記事の分類を並べた形と、絞り込み条件を並べた形です。\n数が多いときは折り返します。\n条件は外せる形にします。",
      },
      source: {
        code: [
          '<Tag label="フロントエンド" />',
          '<Tag label="React" />',
          '<Tag label="デザイン" />',
          '<Tag label="アクセシビリティ" />',
          '<Tag label="パフォーマンス" />',
          '<Tag label="React" variant="filled" onRemove={() => {}} />',
          '<Tag label="2026年" variant="filled" onRemove={() => {}} />',
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
