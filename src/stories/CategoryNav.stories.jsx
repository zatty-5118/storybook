import React, { useState } from "react";
import { CategoryNav } from "../patterns/CategoryNav/CategoryNav.jsx";

export default {
  title: "Patterns/Blog/CategoryNav",
  component: CategoryNav,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "カテゴリの絞り込みです。Chipを並べた型です。" } } },
};

export const Default = {
  render: function DefaultStory() {
    const [active, setActive] = useState("all");
    return (
      <CategoryNav
        active={active}
        onChange={setActive}
        categories={[
          { id: "all", label: "すべて", count: 16 },
          { id: "react", label: "React", count: 6 },
          { id: "css", label: "CSS", count: 5 },
          { id: "tools", label: "ツール", count: 5 },
        ]}
      />
    );
  },
};
