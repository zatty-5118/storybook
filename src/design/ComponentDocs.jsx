import React from "react";
import { Controls, Description, Primary, Stories, Subtitle, Title, useOf } from "@storybook/addon-docs/blocks";
import { FIGMA_COMPONENTS, FIGMA_FILE_URL } from "./figmaLinks.js";
import { USAGE_GUIDE } from "./usageGuide.js";

function embedUrl(nodeId) {
  const base = "https://embed.figma.com/design/RDrc5ZhgHVl8TnO6Q6fnXs/zatty-Design-System";
  return nodeId ? `${base}?node-id=${nodeId}&embed-host=share` : `${base}?embed-host=share`;
}


function UsageGuide({ entry }) {
  const guide = entry && USAGE_GUIDE[entry.name];
  if (!guide) return null;
  const box = { flex: "1 1 260px", padding: 16, borderRadius: 16, lineHeight: 1.7 };
  return (
    <section style={{ margin: "32px 0" }}>
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>使い方</h2>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <div style={{ ...box, background: "var(--zds-color-success-soft)", border: "1px solid var(--zds-color-success)" }}>
          <strong>使う場面</strong>
          <p style={{ margin: "8px 0 0" }}>{guide.use}</p>
        </div>
        <div style={{ ...box, background: "var(--zds-color-danger-soft)", border: "1px solid var(--zds-color-danger)" }}>
          <strong>使わない場面</strong>
          <p style={{ margin: "8px 0 0" }}>{guide.dont}</p>
        </div>
      </div>
      <p style={{ marginTop: 12, color: "var(--zds-color-text-secondary)" }}>近い部品：{guide.related}</p>
    </section>
  );
}

function FigmaPreview() {
  let title = "";
  try {
    const meta = useOf("meta");
    title = meta?.preparedMeta?.title || meta?.csfFile?.meta?.title || meta?.meta?.title || "";
  } catch {
    title = "";
  }
  if (!title && typeof window !== "undefined") {
    const match = window.location.search.match(/path=\/docs\/([a-z0-9-]+)--docs/);
    const found = match && FIGMA_COMPONENTS.find((c) => c.story === `${match[1]}--docs`);
    if (found) title = `Components/${found.category}/${found.name}`;
  }
  const name = title.split("/").pop();
  const entry = FIGMA_COMPONENTS.find((c) => c.name === name && title.startsWith("Components/"));
  if (!entry) return null;

  return (
    <>
    <UsageGuide entry={entry} />
    <section style={{ margin: "32px 0" }}>
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Figma</h2>
      <p style={{ marginBottom: 12, lineHeight: 1.7 }}>
        {entry.nodeId
          ? `${entry.name} のFigmaコンポーネント（バリアント・状態・変数バインド）をそのまま表示しています。`
          : `${entry.name} のFigmaコンポーネントは追加予定です。現在はファイル全体を表示しています。`}
        {" "}
        <a href={entry.nodeId ? `${FIGMA_FILE_URL}?node-id=${entry.nodeId}` : FIGMA_FILE_URL} target="_blank" rel="noopener noreferrer">
          Figmaで開く
        </a>
      </p>
      <iframe
        title={`${entry.name} in Figma`}
        src={embedUrl(entry.nodeId)}
        loading="lazy"
        allowFullScreen
        style={{
          width: "100%",
          height: 520,
          border: "1px solid var(--zds-color-border)",
          borderRadius: 16,
          background: "var(--zds-color-surface)",
        }}
      />
    </section>
    </>
  );
}

export function ComponentDocs() {
  return (
    <>
      <Title />
      <Subtitle />
      <Description />
      <Primary />
      <Controls />
      <FigmaPreview />
      <Stories />
    </>
  );
}
