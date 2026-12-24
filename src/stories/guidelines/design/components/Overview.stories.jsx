import React from "react";
import { typesByCategory } from "../../../../catalog/types.js";
import { ComponentsPreview, EntryCard } from "../../../../catalog/Previews.jsx";

export default { title: "Guidelines/Design/コンポーネント/概要" };
export const Overview = {
  render: () => (
    <div>
      <h1>コンポーネント デザインガイドライン</h1>
      <p>各部品の役割、種類と使い分け、状態、サイズと余白、色とコントラスト、アクセシビリティ、Do / Don't を定めます。実装コードは Guidelines / Coding を参照してください。</p>
      <div className="catalog-grid">
      {typesByCategory("components").map((entry) => (
        <EntryCard key={entry.id} entry={entry}>
          <ComponentsPreview entry={entry} />
        </EntryCard>
      ))}
      </div>
    </div>
  ),
};
