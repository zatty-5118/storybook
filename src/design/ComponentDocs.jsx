import React from "react";
import { Controls, Description, Primary, Stories, Subtitle, Title, useOf } from "@storybook/addon-docs/blocks";
import { FIGMA_COMPONENTS, FIGMA_FILE_URL } from "./figmaLinks.js";
import { USAGE_GUIDE } from "./usageGuide.js";
import { COMPONENT_SOURCES } from "./componentSources.js";
import { COMPONENT_EXAMPLES } from "./componentExamples.js";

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
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>役割と使い方</h2>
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


function CodeBlock({ title, path, code }) {
  const [copied, setCopied] = React.useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <strong>{title}</strong>
        <span style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {path ? <code style={{ fontSize: 12, color: "var(--zds-color-text-secondary)" }}>{path}</code> : null}
          <button type="button" onClick={copy} style={{ cursor: "pointer" }}>{copied ? "コピー済み" : "コピー"}</button>
        </span>
      </div>
      <pre style={{ overflowX: "auto", padding: 16, borderRadius: 12, background: "var(--zds-color-surface-soft)", border: "1px solid var(--zds-color-border)", fontSize: 13, lineHeight: 1.6, maxHeight: 560 }}>
        <code>{code}</code>
      </pre>
    </div>
  );
}

function ComponentDetail({ entry }) {
  const source = COMPONENT_SOURCES[entry.name];
  const example = COMPONENT_EXAMPLES[entry.name];
  if (!source) return null;
  const tokens = [...new Set([...source.css.matchAll(/var\((--zds-[a-z0-9-]+)\)/g)].map((m) => m[1]))].sort();
  return (
    <section style={{ margin: "32px 0" }}>
      <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>コード</h2>
      {example ? <CodeBlock title="使い方（React）" code={`import { ${entry.name} } from "zatty-design-system";\n\n${example}`} /> : null}
      <CodeBlock title="実装（React）" path={source.jsxPath} code={source.jsx} />
      <CodeBlock title="スタイル（CSS / SCSS）" path={source.cssPath} code={source.css} />
      <h3 style={{ fontSize: 18, fontWeight: 700, margin: "24px 0 8px" }}>使用トークン</h3>
      <p style={{ lineHeight: 1.8 }}>
        {tokens.length ? tokens.map((t) => <code key={t} style={{ marginRight: 8 }}>{t}</code>) : "トークン参照なし"}
      </p>
      <p style={{ color: "var(--zds-color-text-secondary)", lineHeight: 1.7 }}>
        上書きはテーマトークン、variant・props、公開CSS変数、classNameでの配置調整の順で行います。内部クラスへの直接指定と !important は使いません。
      </p>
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
    <ComponentDetail entry={entry} />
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
      <div className="zds-stories-table">
        <style>{`
          .zds-stories-table { display: grid; grid-template-columns: 200px minmax(0, 1fr); border: 1px solid var(--zds-color-border); border-radius: 12px; overflow: hidden; margin: 16px 0 24px; }
          .zds-stories-table > h3 { grid-column: 1; margin: 0; padding: 16px; font-size: 14px; line-height: 1.6; background: var(--zds-color-surface-soft); border-top: 1px solid var(--zds-color-border); overflow-wrap: anywhere; }
          .zds-stories-table > .sbdocs-preview, .zds-stories-table > div:not(.sbdocs-preview) { grid-column: 2; margin: 0; border: none; border-top: 1px solid var(--zds-color-border); border-left: 1px solid var(--zds-color-border); border-radius: 0; box-shadow: none; }
          .zds-stories-table > h3:first-of-type, .zds-stories-table > h3:first-of-type + div { border-top: none; }
          @media (max-width: 720px) { .zds-stories-table { grid-template-columns: 120px minmax(0, 1fr); } }
        `}</style>
        <Stories />
      </div>
      <FigmaPreview />
    </>
  );
}
