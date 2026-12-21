import React from "react";
import { FIGMA_COMPONENTS } from "./figmaLinks.js";
import { USAGE_GUIDE } from "./usageGuide.js";

export function UsageIndex() {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 14, lineHeight: 1.7 }}>
        <thead>
          <tr>
            {["Component", "使う場面", "使わない場面", "近い部品"].map((h) => (
              <th key={h} style={{ textAlign: "left", padding: "8px 12px", borderBottom: "2px solid var(--zds-color-border-strong)" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {FIGMA_COMPONENTS.map((c) => {
            const g = USAGE_GUIDE[c.name];
            if (!g) return null;
            return (
              <tr key={c.name}>
                <td style={{ padding: "8px 12px", borderBottom: "1px solid var(--zds-color-border)", whiteSpace: "nowrap" }}>
                  <a href={`?path=/docs/${c.story}`}>{c.name}</a>
                  <div style={{ color: "var(--zds-color-text-secondary)", fontSize: 12 }}>{c.category}</div>
                </td>
                <td style={{ padding: "8px 12px", borderBottom: "1px solid var(--zds-color-border)" }}>{g.use}</td>
                <td style={{ padding: "8px 12px", borderBottom: "1px solid var(--zds-color-border)" }}>{g.dont}</td>
                <td style={{ padding: "8px 12px", borderBottom: "1px solid var(--zds-color-border)", whiteSpace: "nowrap" }}>{g.related}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
