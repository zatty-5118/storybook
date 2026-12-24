import React from "react";
import { typesByCategory } from "../catalog/types.js";
import { EntryCard } from "../catalog/Previews.jsx";

export default { title: "Guidelines/一覧" };
export const Guidelines = {
  render: () => (
    <div style={{ fontFamily: "'Zen Kaku Gothic New','Noto Sans JP',sans-serif", color: "#1a1a1a" }}>
      <h2 style={{ margin: "0 0 8px" }}>ガイドライン（制約レイヤー）</h2>
      <p style={{ margin: "0 0 24px", color: "#595959", lineHeight: 1.8 }}>
        見た目の方向ではなく、どの型を選んでも守る下限と作法です。正確な数値は各公式ページで確認してください。
      </p>
      <div className="catalog-grid">
        {typesByCategory("guidelines").map((entry) => (
          <EntryCard key={entry.id} entry={entry}>
            <div style={{ padding: "20px 20px 0", lineHeight: 1.8, fontSize: 14 }}>{entry.prose}</div>
          </EntryCard>
        ))}
      </div>
    </div>
  ),
};
