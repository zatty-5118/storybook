import React from "react";
import { Textarea } from "../components/Textarea/Textarea.jsx";

export default {
  title: "Components/Inputs/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  args: { placeholder: "内容を入力してください", "aria-label": "メッセージ" },
  parameters: {
    docs: { description: { component: "複数行の入力欄です。縦方向だけリサイズできます。 [Figmaで見る](https://www.figma.com/design/RDrc5ZhgHVl8TnO6Q6fnXs/zatty-Design-System?node-id=2-257)" } },
  },
};

export const Default = { decorators: [(storyFn) => <div style={{ maxWidth: 480 }}>{storyFn()}</div>] };
export const States = {
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: 480 }}>
      <Textarea {...args} invalid defaultValue="短すぎます" />
      <Textarea {...args} disabled defaultValue="無効化されています" />
    </div>
  ),
};
