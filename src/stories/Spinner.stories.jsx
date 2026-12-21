import React from "react";
import { Spinner } from "../components/Spinner/Spinner.jsx";

export default {
  title: "Components/Feedback/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "短い待ち時間に使います。ページ全体の読み込みはSkeletonが向いています。" } } },
};

export const Sizes = {
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </div>
  ),
};
