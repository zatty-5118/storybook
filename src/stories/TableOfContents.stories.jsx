import React from "react";
import { TableOfContents } from "../patterns/TableOfContents/TableOfContents.jsx";

export default {
  title: "Patterns/Blog/TableOfContents",
  component: TableOfContents,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "記事の目次です。現在位置はactiveIdで示します。" } } },
  decorators: [(storyFn) => <div style={{ maxWidth: 320 }}>{storyFn()}</div>],
};

export const Default = {
  args: {
    activeId: "tokens",
    items: [
      { id: "intro", label: "はじめに", level: 2 },
      { id: "tokens", label: "トークンの3層構造", level: 2 },
      { id: "themes", label: "テーマの切り替え", level: 3 },
      { id: "components", label: "コンポーネント一覧", level: 2 },
    ],
  },
};
