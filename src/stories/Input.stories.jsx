import React from "react";
import { Input } from "../components/Input/Input.jsx";

const SearchIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);
const col = { display: "flex", flexDirection: "column", gap: "16px", maxWidth: 420 };

export default {
  title: "Components/Inputs/Input",
  component: Input,
  tags: ["autodocs"],
  args: { placeholder: "入力してください", "aria-label": "入力" },
  parameters: {
    docs: { description: { component: "1行の入力欄です。ラベルとエラーはFormFieldと組み合わせます。 [Figmaで見る](https://www.figma.com/design/RDrc5ZhgHVl8TnO6Q6fnXs/zatty-Design-System?node-id=2-241)" } },
  },
};

export const Default = { decorators: [(storyFn) => <div style={{ maxWidth: 420 }}>{storyFn()}</div>] };
export const Sizes = {
  render: (args) => (
    <div style={col}>
      <Input {...args} size="sm" placeholder="small 36px" />
      <Input {...args} size="md" placeholder="medium 44px" />
      <Input {...args} size="lg" placeholder="large 52px" />
    </div>
  ),
};
export const States = {
  render: (args) => (
    <div style={col}>
      <Input {...args} leftIcon={SearchIcon} placeholder="記事を検索" />
      <Input {...args} invalid defaultValue="不正な値" />
      <Input {...args} disabled defaultValue="無効化されています" />
    </div>
  ),
};
