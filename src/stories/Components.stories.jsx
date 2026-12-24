import React from "react";
import { typesByCategory } from "../catalog/types.js";
import { ComponentsPreview, EntryCard } from "../catalog/Previews.jsx";

export default { title: "Components/一覧" };
export const Components = {
  render: () => (
    <div className="catalog-grid">
      {typesByCategory("components").map((entry) => (
        <EntryCard key={entry.id} entry={entry}>
          <ComponentsPreview entry={entry} />
        </EntryCard>
      ))}
    </div>
  ),
};
