import React from "react";
import { FIGMA_COMPONENTS, figmaNodeUrl } from "./figmaLinks.js";

const cell = { padding: "8px 12px", borderBottom: "1px solid var(--zds-color-border)", textAlign: "left" };

export function FigmaIndex() {
  const done = FIGMA_COMPONENTS.filter((c) => c.nodeId).length;
  return (
    <div>
      <p>
        Figma化済み {done} / {FIGMA_COMPONENTS.length} 件。残りはFigma側の利用上限のため順次追加します。
      </p>
      <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 14 }}>
        <thead>
          <tr>
            <th style={cell}>Component</th>
            <th style={cell}>Category</th>
            <th style={cell}>Figma</th>
            <th style={cell}>Storybook</th>
            <th style={cell}>Status</th>
          </tr>
        </thead>
        <tbody>
          {FIGMA_COMPONENTS.map((c) => (
            <tr key={c.name}>
              <td style={cell}><strong>{c.name}</strong></td>
              <td style={cell}>{c.category}</td>
              <td style={cell}>
                <a href={figmaNodeUrl(c.nodeId)} target="_blank" rel="noopener noreferrer">
                  {c.nodeId ? "ノードを開く" : "ファイルを開く"}
                </a>
              </td>
              <td style={cell}><a href={`?path=/docs/${c.story}`}>ドキュメント</a></td>
              <td style={cell}>{c.nodeId ? "● Stable" : "○ 追加予定"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
