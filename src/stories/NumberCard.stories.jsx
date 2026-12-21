import React from "react";
import { NumberCard } from "../patterns/NumberCard/NumberCard.jsx";

export default {
  title: "Patterns/Portfolio/NumberCard",
  component: NumberCard,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "数字を主役にするカードです。" } } },
};

export const Grid = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, maxWidth: 720 }}>
      <NumberCard number="7" unit="件" label="制作物" description="公開中の作品" />
      <NumberCard number="38" label="スキル" />
      <NumberCard number="29" label="デザインシステム部品" />
    </div>
  ),
};
