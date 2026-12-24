import React from "react";
import { typesByCategory } from "../catalog/types.js";
import { ColorPreview, EntryCard } from "../catalog/Previews.jsx";

export default { title: "Catalog/Color" };
export const Color = {
  render: () => (
    <div className="catalog-grid">
      {typesByCategory("color").map((entry) => (
        <EntryCard key={entry.id} entry={entry}>
          <ColorPreview entry={entry} />
        </EntryCard>
      ))}
    </div>
  ),
};
