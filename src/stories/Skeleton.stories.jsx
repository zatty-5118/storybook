import React from "react";
import { Skeleton } from "../components/Skeleton/Skeleton.jsx";

export default {
  title: "Components/Display/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "読み込み中の場所取りです。レイアウトの跳ねを防ぎます。" } } },
};

export const CardLoading = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 420 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Skeleton variant="circle" />
        <div style={{ flex: 1 }}>
          <Skeleton variant="text" width="40%" />
        </div>
      </div>
      <Skeleton variant="rect" height={180} />
      <Skeleton variant="text" lines={3} />
    </div>
  ),
};
