import React, { useMemo, useState } from "react";
import { CATEGORIES, findType, typesByCategory } from "../catalog/types.js";
import { composeDesignMd } from "../catalog/composeDesignMd.js";
import { ColorPreview, DirectionPreview } from "../catalog/Previews.jsx";
import "../catalog/catalog.css";

function ComposerStory() {
  const [selection, setSelection] = useState({
    guidelines: "wcag-22",
    direction: "minimal",
    layout: "hero",
    color: "mono-blue",
    typography: "editorial-type",
    motion: "fade",
    components: "button-type",
  });
  const [copied, setCopied] = useState(false);
  const designMd = useMemo(() => composeDesignMd(selection), [selection]);
  const direction = findType(selection.direction);
  const color = findType(selection.color);

  const copy = async () => {
    await navigator.clipboard.writeText(designMd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ fontFamily: "'Zen Kaku Gothic New','Noto Sans JP',sans-serif", color: "#1a1a1a", display: "flex", flexDirection: "column", gap: 24 }}>
      <div>
        <h2 style={{ margin: "0 0 8px" }}>型を選んで、DESIGN.mdを書き出す</h2>
        <p style={{ margin: 0, color: "#595959", lineHeight: 1.8 }}>
          7分類から1つずつ選ぶと、文章とYAMLトークンを合成したDESIGN.mdが生成されます。コピーしてAIに渡してください。
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 16 }}>
        {CATEGORIES.map((category) => (
          <label key={category.id} style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 13, fontWeight: 700 }}>
            {category.label}（{category.ja}）
            <select
              value={selection[category.id]}
              onChange={(event) => setSelection((current) => ({ ...current, [category.id]: event.target.value }))}
              style={{ minHeight: 48, borderRadius: 4, border: "1.5px solid #bbb", padding: "0 12px", fontSize: 16, background: "#fff" }}
            >
              {typesByCategory(category.id).map((entry) => (
                <option key={entry.id} value={entry.id}>
                  {entry.name}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 20 }}>
        <div className="catalog-card">
          <DirectionPreview entry={direction} />
        </div>
        <div className="catalog-card">
          <ColorPreview entry={color} />
        </div>
      </div>
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <strong>生成されたDESIGN.md</strong>
          <button
            type="button"
            onClick={copy}
            style={{ minHeight: 44, padding: "0 20px", borderRadius: 999, border: "none", background: "#111", color: "#fff", fontWeight: 700, cursor: "pointer" }}
          >
            {copied ? "コピーしました" : "コピーする"}
          </button>
        </div>
        <pre
          style={{
            background: "#0e1622",
            color: "#e6f1f8",
            padding: 20,
            borderRadius: 16,
            overflowX: "auto",
            fontSize: 13,
            lineHeight: 1.7,
            whiteSpace: "pre-wrap",
          }}
        >
          {designMd}
        </pre>
      </div>
    </div>
  );
}

export default { title: "Catalog/Composer" };
export const Composer = { render: () => <ComposerStory /> };
