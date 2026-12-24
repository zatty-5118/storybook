import React from "react";
import { findType } from "../../catalog/types.js";
import { ComponentsPreview } from "../../catalog/Previews.jsx";

// Shared building blocks for the per-component detail pages.
// Each story file composes these sections with its own states,
// Do / Don't lists and code samples.

const pageStyle = {
  fontFamily: '"Zen Kaku Gothic New", "Noto Sans JP", sans-serif',
  color: "#1a1a1a",
  maxWidth: 960,
  margin: "0 auto",
  padding: "24px 20px 64px",
  lineHeight: 1.8,
  fontSize: 15,
};

const sectionStyle = { marginTop: 40 };

const headingStyle = {
  fontSize: 20,
  fontWeight: 900,
  margin: "0 0 12px",
  paddingBottom: 6,
  borderBottom: "2px solid #1a1a1a",
};

export function DetailPage({ children }) {
  return <div style={pageStyle}>{children}</div>;
}

export function DetailSection({ title, description, children }) {
  return (
    <section style={sectionStyle}>
      <h2 style={headingStyle}>{title}</h2>
      {description ? <p style={{ margin: "0 0 16px", color: "#444" }}>{description}</p> : null}
      {children}
    </section>
  );
}

// Entry name / summary / prose plus the catalog preview.
export function EntryHeader({ entry }) {
  return (
    <header>
      <div style={{ fontSize: 12, letterSpacing: "0.2em", color: "#595959" }}>
        COMPONENTS / {entry.id}
      </div>
      <h1 style={{ fontSize: 34, fontWeight: 900, margin: "4px 0 8px", lineHeight: 1.3 }}>
        {entry.name}
      </h1>
      <p style={{ margin: "0 0 12px", fontSize: 16, fontWeight: 700 }}>{entry.summary}</p>
      <p style={{ margin: "0 0 20px", color: "#333" }}>{entry.prose}</p>
      <div style={{ border: "1px solid #e3e3e3", borderRadius: 16, overflow: "hidden" }}>
        <ComponentsPreview entry={entry} />
      </div>
    </header>
  );
}

export function Chips({ items, tone }) {
  const background = tone === "bad" ? "#fdecea" : tone === "good" ? "#e8f5ee" : "#f0f0f0";
  return (
    <div className="catalog-chips">
      {items.map((item) => (
        <span key={item} className="catalog-chip" style={{ background, fontSize: 13, padding: "4px 12px" }}>
          {item}
        </span>
      ))}
    </div>
  );
}

// 使う場面 / 使わない場面。entry の useFor / avoidFor に、
// ファイル側の補足メモ (useNotes / avoidNotes) を添える。
export function UseAvoid({ entry, useNotes, avoidNotes }) {
  const column = { flex: "1 1 280px", border: "1px solid #e3e3e3", borderRadius: 12, padding: 16 };
  const list = { margin: "10px 0 0", paddingLeft: 20 };
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      <div style={column}>
        <h3 style={{ margin: "0 0 10px", fontSize: 15 }}>使う場面</h3>
        <Chips items={entry.useFor} tone="good" />
        {useNotes ? (
          <ul style={list}>
            {useNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        ) : null}
      </div>
      <div style={column}>
        <h3 style={{ margin: "0 0 10px", fontSize: 15 }}>使わない場面</h3>
        <Chips items={entry.avoidFor} tone="bad" />
        {avoidNotes ? (
          <ul style={list}>
            {avoidNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

// 相性。goodWith / badWith の id を型の名前へ解決して表示する。
export function Compatibility({ entry, note }) {
  const resolve = (ids) =>
    ids.map((id) => {
      const found = findType(id);
      return found ? `${found.name}（${id}）` : id;
    });
  return (
    <div>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 280px" }}>
          <div className="catalog-meta" style={{ marginBottom: 8 }}>相性がよい型</div>
          {entry.goodWith.length > 0 ? (
            <Chips items={resolve(entry.goodWith)} tone="good" />
          ) : (
            <p style={{ margin: 0, color: "#595959" }}>指定なし</p>
          )}
        </div>
        <div style={{ flex: "1 1 280px" }}>
          <div className="catalog-meta" style={{ marginBottom: 8 }}>相性が悪い型</div>
          {entry.badWith.length > 0 ? (
            <Chips items={resolve(entry.badWith)} tone="bad" />
          ) : (
            <p style={{ margin: 0, color: "#595959" }}>
              指定なし。方向や配色に合わせて角丸・色・影を寄せる。
            </p>
          )}
        </div>
      </div>
      {note ? <p style={{ margin: "14px 0 0", color: "#444" }}>{note}</p> : null}
    </div>
  );
}

export function DoDont({ dos, donts }) {
  const column = (borderColor, background) => ({
    flex: "1 1 280px",
    border: `1px solid ${borderColor}`,
    background,
    borderRadius: 12,
    padding: 16,
  });
  const list = { margin: 0, paddingLeft: 20 };
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      <div style={column("#bfe3cf", "#f2faf5")}>
        <h3 style={{ margin: "0 0 10px", fontSize: 15 }}>Do</h3>
        <ul style={list}>
          {dos.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div style={column("#f3c2bd", "#fdf3f2")}>
        <h3 style={{ margin: "0 0 10px", fontSize: 15 }}>Don&apos;t</h3>
        <ul style={list}>
          {donts.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// entry.tokens を再帰的に平坦化して「パス / 値」の表にする。
function flattenTokens(node, prefix, rows) {
  Object.entries(node || {}).forEach(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      flattenTokens(value, path, rows);
    } else {
      rows.push({ path, value: Array.isArray(value) ? value.join(", ") : String(value) });
    }
  });
  return rows;
}

export function TokenTable({ tokens }) {
  const rows = flattenTokens(tokens, "", []);
  const cell = { border: "1px solid #e3e3e3", padding: "8px 12px", textAlign: "left", verticalAlign: "top" };
  return (
    <table style={{ borderCollapse: "collapse", width: "100%", fontSize: 14 }}>
      <thead>
        <tr>
          <th style={{ ...cell, background: "#f7f7f7", width: "45%" }}>トークン</th>
          <th style={{ ...cell, background: "#f7f7f7" }}>値</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.path}>
            <td style={{ ...cell, fontFamily: "ui-monospace, monospace", fontSize: 13 }}>{row.path}</td>
            <td style={cell}>
              {/^#[0-9a-fA-F]{3,8}$/.test(row.value) ? (
                <span
                  aria-hidden="true"
                  style={{
                    display: "inline-block",
                    width: 14,
                    height: 14,
                    borderRadius: 4,
                    background: row.value,
                    border: "1px solid rgba(0,0,0,0.15)",
                    marginRight: 8,
                    verticalAlign: -2,
                  }}
                />
              ) : null}
              <code style={{ fontFamily: "ui-monospace, monospace", fontSize: 13 }}>{row.value}</code>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

// 状態一覧の1マス。実際に描画した見本 + 状態名 + 説明。
export function StateItem({ label, note, children }) {
  return (
    <div
      style={{
        border: "1px solid #e3e3e3",
        borderRadius: 12,
        padding: 16,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: "0.08em", color: "#595959" }}>{label}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", minHeight: 48 }}>
        {children}
      </div>
      {note ? <div style={{ fontSize: 13, color: "#444" }}>{note}</div> : null}
    </div>
  );
}

export function StateGrid({ children }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
        gap: 16,
      }}
    >
      {children}
    </div>
  );
}

export function CodeBlock({ title, code }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div className="catalog-meta" style={{ marginBottom: 6 }}>{title}</div>
      <pre
        style={{
          margin: 0,
          background: "#14181f",
          color: "#e8edf4",
          borderRadius: 12,
          padding: 16,
          overflowX: "auto",
          fontSize: 13,
          lineHeight: 1.7,
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
        }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
