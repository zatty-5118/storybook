import React from "react";
import { Select } from "../components/Select/Select.jsx";

const options = [
  { value: "react", label: "React" },
  { value: "next", label: "Next.js" },
  { value: "css", label: "CSS" },
  { value: "vue", label: "Vue（準備中）", disabled: true },
];
const col = { display: "flex", flexDirection: "column", gap: "16px", maxWidth: 420 };

export default {
  title: "Components/Inputs/Select",
  component: Select,
  tags: ["autodocs"],
  args: { options, placeholder: "カテゴリを選択", "aria-label": "カテゴリ", defaultValue: "" },
  parameters: {
    docs: { description: { component: "ネイティブのselectを使います。選択肢が5つ以下ならRadioも検討してください。 [Figmaで見る](https://www.figma.com/design/RDrc5ZhgHVl8TnO6Q6fnXs/zatty-Design-System?node-id=2-268)" } },
  },
};

export const Default = { decorators: [(storyFn) => <div style={{ maxWidth: 420 }}>{storyFn()}</div>] };
export const States = {
  render: (args) => (
    <div style={col}>
      <Select {...args} size="sm" />
      <Select {...args} invalid />
      <Select {...args} disabled />
    </div>
  ),
};
