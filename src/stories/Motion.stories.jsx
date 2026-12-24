import React from "react";
import { typesByCategory } from "../catalog/types.js";
import { EntryCard, MotionPreview } from "../catalog/Previews.jsx";

export default { title: "Catalog/Motion" };
export const Motion = {
  render: () => (
    <div className="catalog-grid">
      {typesByCategory("motion").map((entry) => (
        <EntryCard key={entry.id} entry={entry}>
          <MotionPreview entry={entry} />
        </EntryCard>
      ))}
    </div>
  ),
};
