import React from "react";
import { Badge } from "../components/Badge/Badge.jsx";

const row = { display: "flex", flexWrap: "wrap", gap: "8px" };

export default {
  title: "Components/Display/Badge",
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "状態の小さな表示です。押せるものはChipを使ってください。" } },
  },
};

export const Tones = {
  render: () => (
    <div style={row}>
      <Badge tone="neutral">下書き</Badge>
      <Badge tone="accent">新着</Badge>
      <Badge tone="success">公開中</Badge>
      <Badge tone="warning">確認中</Badge>
      <Badge tone="danger">エラー</Badge>
      <Badge tone="info">お知らせ</Badge>
    </div>
  ),
};
export const Solid = {
  render: () => (
    <div style={row}>
      <Badge tone="accent" variant="solid">新着</Badge>
      <Badge tone="success" variant="solid">公開中</Badge>
      <Badge tone="danger" variant="solid">エラー</Badge>
    </div>
  ),
};
