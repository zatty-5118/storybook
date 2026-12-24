import React from "react";
import { typesByCategory } from "../catalog/types.js";
import { EntryCard, TypographyPreview } from "../catalog/Previews.jsx";

export default { title: "Catalog/Typography" };
export const Typography = {
  render: () => (
    <div className="catalog-grid">
      {typesByCategory("typography").map((entry) => (
        <EntryCard key={entry.id} entry={entry}>
          <TypographyPreview entry={entry} />
        </EntryCard>
      ))}
    </div>
  ),
};
