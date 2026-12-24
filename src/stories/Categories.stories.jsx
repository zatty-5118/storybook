import React from "react";
import { typesByCategory } from "../catalog/types.js";
import { DirectionPreview, EntryCard } from "../catalog/Previews.jsx";

export default { title: "Catalog/Direction" };
export const Direction = {
  render: () => (
    <div className="catalog-grid">
      {typesByCategory("direction").map((entry) => (
        <EntryCard key={entry.id} entry={entry}>
          <DirectionPreview entry={entry} />
        </EntryCard>
      ))}
    </div>
  ),
};
