import React from "react";
import { typesByCategory } from "../catalog/types.js";
import { EntryCard, LayoutPreview } from "../catalog/Previews.jsx";

export default { title: "Layout/一覧" };
export const Layout = {
  render: () => (
    <div className="catalog-grid">
      {typesByCategory("layout").map((entry) => (
        <EntryCard key={entry.id} entry={entry}>
          <LayoutPreview entry={entry} />
        </EntryCard>
      ))}
    </div>
  ),
};
