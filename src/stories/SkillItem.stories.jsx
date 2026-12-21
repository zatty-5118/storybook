import React from "react";
import { SkillItem } from "../patterns/SkillItem/SkillItem.jsx";

export default {
  title: "Patterns/Portfolio/SkillItem",
  component: SkillItem,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "スキル1件です。習熟度はバーで示します。" } } },
};

export const Grid = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, maxWidth: 720 }}>
      <SkillItem name="React" level={85} description="コンポーネント設計と状態管理" />
      <SkillItem name="TypeScript" level={70} />
      <SkillItem name="Sass" level={90} description="SCSS Modulesでの設計" />
    </div>
  ),
};
