import React from "react";
import { Button } from "../components/Button/Button.jsx";
import { EmptyState } from "../patterns/EmptyState/EmptyState.jsx";

const SearchIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

export default {
  title: "Patterns/Common/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "表示するものがない時の型です。次の行動を1つだけ置きます。" } } },
  decorators: [(storyFn) => <div style={{ maxWidth: 560 }}>{storyFn()}</div>],
};

export const Default = {
  args: {
    icon: SearchIcon,
    title: "記事が見つかりません",
    description: "検索条件を変えるか、カテゴリを選び直してみてください。",
    action: <Button variant="outline">条件をリセット</Button>,
  },
};
