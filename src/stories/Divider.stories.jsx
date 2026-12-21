import React from "react";
import { Divider } from "../components/Divider/Divider.jsx";
import { Text } from "../components/Text/Text.jsx";

export default {
  title: "Components/Display/Divider",
  component: Divider,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "区切りの罫線です。ラベル付きと縦方向にも対応します。" } } },
  decorators: [(storyFn) => <div style={{ maxWidth: 560 }}>{storyFn()}</div>],
};

export const Default = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Text variant="body-sm">上のセクション</Text>
      <Divider />
      <Text variant="body-sm">下のセクション</Text>
      <Divider label="または" />
      <Text variant="body-sm">ラベル付きの区切り</Text>
    </div>
  ),
};
export const Vertical = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center", height: 40 }}>
      <Text variant="body-sm">左</Text>
      <Divider orientation="vertical" />
      <Text variant="body-sm">右</Text>
    </div>
  ),
};
