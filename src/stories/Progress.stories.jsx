import React from "react";
import { Progress } from "../components/Progress/Progress.jsx";

const col = { display: "flex", flexDirection: "column", gap: "20px", maxWidth: 480 };

export default {
  title: "Components/Feedback/Progress",
  component: Progress,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "進み具合を示します。valueを省略すると不定表示になります。" } } },
};

export const Default = {
  render: () => (
    <div style={col}>
      <Progress label="アップロード" value={65} showValue />
      <Progress label="完了" value={100} variant="success" showValue />
      <Progress label="容量" value={85} variant="warning" showValue />
      <Progress label="読み込み中" />
    </div>
  ),
};
export const Sizes = {
  render: () => (
    <div style={col}>
      <Progress size="sm" value={40} label="small" />
      <Progress size="md" value={60} label="medium" />
      <Progress size="lg" value={80} label="large" />
    </div>
  ),
};
