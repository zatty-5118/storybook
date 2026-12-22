import React, { useEffect, useState } from "react";

const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

function useResolvedVars(names) {
  const [values, setValues] = useState({});
  useEffect(() => {
    const read = () => {
      const style = getComputedStyle(document.documentElement);
      const next = {};
      names.forEach((name) => {
        next[name] = style.getPropertyValue(name).trim();
      });
      setValues(next);
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-mode", "data-accent"],
    });
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [names.join(",")]);
  return values;
}

function luminance(hex) {
  const match = hex.match(/^#([0-9a-f]{6})$/i);
  if (!match) return null;
  const rgb = [0, 2, 4].map((i) => parseInt(match[1].slice(i, i + 2), 16) / 255);
  const linear = rgb.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  if (la === null || lb === null) return null;
  const [hi, lo] = la > lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

const code = {
  fontFamily: "var(--zds-font-code)",
  fontSize: "12px",
  color: "var(--zds-color-text-secondary)",
};

export function ColorRamp({ family, label }) {
  const names = steps.map((step) => `--zds-${family}-${step}`);
  const values = useResolvedVars(names);
  return (
    <div style={{ marginBottom: "var(--zds-space-6)" }}>
      <div style={{ fontWeight: 700, marginBottom: "var(--zds-space-2)" }}>{label}</div>
      <div style={{ display: "flex", borderRadius: "var(--zds-radius-md)", overflow: "hidden", border: "1px solid var(--zds-color-border)" }}>
        {steps.map((step) => (
          <div key={step} style={{ flex: 1, minWidth: 0 }}>
            <div style={{ height: 56, background: `var(--zds-${family}-${step})` }} />
            <div style={{ padding: "6px 4px", background: "var(--zds-color-surface)" }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>{step}</div>
              <div style={{ ...code, fontSize: 10, overflow: "hidden", textOverflow: "ellipsis" }}>
                {values[`--zds-${family}-${step}`] || ""}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const semanticNames = [
  "bg", "surface", "surface-soft", "text-primary", "text-secondary", "border",
  "action-primary", "action-primary-hover", "on-action-primary", "accent", "accent-soft",
  "focus", "success", "warning", "danger", "info",
];

export function SemanticColors() {
  const names = semanticNames.map((name) => `--zds-color-${name}`);
  const values = useResolvedVars(names);
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "var(--zds-space-3)" }}>
      {semanticNames.map((name) => (
        <div key={name} style={{ border: "1px solid var(--zds-color-border)", borderRadius: "var(--zds-radius-md)", overflow: "hidden" }}>
          <div style={{ height: 48, background: `var(--zds-color-${name})` }} />
          <div style={{ padding: "var(--zds-space-2)", background: "var(--zds-color-surface)" }}>
            <div style={{ fontSize: 13, fontWeight: 700 }}>{name}</div>
            <div style={code}>--zds-color-{name}</div>
            <div style={code}>{values[`--zds-color-${name}`] || ""}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

const pairs = [
  ["text-primary", "bg", "本文"],
  ["text-secondary", "bg", "補足文"],
  ["text-primary", "surface", "カード本文"],
  ["on-action-primary", "action-primary", "主要ボタン"],
  ["danger", "danger-soft", "エラー"],
  ["success", "success-soft", "成功"],
  ["warning", "warning-soft", "警告"],
];

export function ContrastPairs() {
  const names = [...new Set(pairs.flatMap(([fg, bg]) => [`--zds-color-${fg}`, `--zds-color-${bg}`]))];
  const values = useResolvedVars(names);
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
      <thead>
        <tr>
          {["組み合わせ", "用途", "コントラスト比", "判定"].map((head) => (
            <th key={head} style={{ textAlign: "left", padding: 8, borderBottom: "1px solid var(--zds-color-border)" }}>{head}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {pairs.map(([fg, bg, usage]) => {
          const ratio = contrast(values[`--zds-color-${fg}`] || "", values[`--zds-color-${bg}`] || "");
          return (
            <tr key={`${fg}-${bg}`}>
              <td style={{ padding: 8, borderBottom: "1px solid var(--zds-color-border)" }}>
                <span style={{ display: "inline-block", padding: "2px 10px", borderRadius: 999, background: `var(--zds-color-${bg})`, color: `var(--zds-color-${fg})`, border: "1px solid var(--zds-color-border)" }}>
                  あいう
                </span>{" "}
                <span style={code}>{fg} / {bg}</span>
              </td>
              <td style={{ padding: 8, borderBottom: "1px solid var(--zds-color-border)" }}>{usage}</td>
              <td style={{ padding: 8, borderBottom: "1px solid var(--zds-color-border)" }}>
                {ratio ? `${ratio.toFixed(2)} : 1` : "—"}
              </td>
              <td style={{ padding: 8, borderBottom: "1px solid var(--zds-color-border)" }}>
                {ratio ? (ratio >= 4.5 ? "AA" : ratio >= 3 ? "大きな文字のみ" : "不足") : "—"}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function TypeScale() {
  const sizes = ["caption", "body-sm", "body", "body-lg", "heading-sm", "heading-md", "heading-lg", "heading-xl", "display"];
  return (
    <div>
      {sizes.map((size) => (
        <div key={size} style={{ display: "flex", alignItems: "baseline", gap: "var(--zds-space-4)", padding: "var(--zds-space-2) 0", borderBottom: "1px solid var(--zds-color-border)" }}>
          <span style={{ ...code, width: 180, flexShrink: 0 }}>--zds-font-size-{size}</span>
          <span style={{ fontSize: `var(--zds-font-size-${size})`, lineHeight: "var(--zds-line-height-tight)", fontFamily: "var(--zds-font-family-base)" }}>
            やさしい土台に、はっきりした主役
          </span>
        </div>
      ))}
    </div>
  );
}

function Preview({ type, token }) {
  if (type === "spacing") {
    return <span style={{ display: "inline-block", height: 16, width: `var(${token})`, background: "var(--zds-color-accent)", borderRadius: 2 }} />;
  }
  if (type === "radius") {
    return <span style={{ display: "inline-block", width: 56, height: 36, background: "var(--zds-color-accent-soft)", border: "2px solid var(--zds-color-accent)", borderRadius: `var(${token})` }} />;
  }
  if (type === "shadow") {
    return <span style={{ display: "inline-block", width: 56, height: 36, background: "var(--zds-color-surface)", borderRadius: "var(--zds-radius-md)", boxShadow: `var(${token})` }} />;
  }
  if (type === "icon") {
    return (
      <svg width={`var(${token})`} height={`var(${token})`} viewBox="0 0 24 24" fill="none" stroke="var(--zds-color-text-primary)" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4l3 2" />
      </svg>
    );
  }
  return null;
}

export function TokenList({ items, type }) {
  const names = items.map((item) => item.token);
  const values = useResolvedVars(names);
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
      <tbody>
        {items.map((item) => (
          <tr key={item.token}>
            <td style={{ padding: 8, borderBottom: "1px solid var(--zds-color-border)", width: 260 }}>
              <span style={code}>{item.token}</span>
            </td>
            <td style={{ padding: 8, borderBottom: "1px solid var(--zds-color-border)", width: 140 }}>
              <Preview type={type} token={item.token} />
            </td>
            <td style={{ padding: 8, borderBottom: "1px solid var(--zds-color-border)" }}>
              {values[item.token] || ""}
              {item.note ? <span style={{ color: "var(--zds-color-text-secondary)" }}> — {item.note}</span> : null}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function MotionDemo() {
  const [run, setRun] = useState(0);
  const durations = ["fast", "base", "slow", "page"];
  return (
    <div>
      <button
        type="button"
        onClick={() => setRun((value) => value + 1)}
        style={{
          padding: "8px 20px",
          borderRadius: "var(--zds-radius-control)",
          background: "var(--zds-color-action-primary)",
          color: "var(--zds-color-on-action-primary)",
          border: "none",
          cursor: "pointer",
          font: "inherit",
          marginBottom: "var(--zds-space-4)",
        }}
      >
        再生
      </button>
      {durations.map((duration) => (
        <div key={duration} style={{ display: "flex", alignItems: "center", gap: "var(--zds-space-4)", marginBottom: "var(--zds-space-3)" }}>
          <span style={{ ...code, width: 220 }}>--zds-duration-{duration}</span>
          <span style={{ position: "relative", flex: 1, height: 24, background: "var(--zds-color-surface-soft)", borderRadius: 999 }}>
            <span
              key={run}
              style={{
                position: "absolute",
                top: 2,
                left: 2,
                width: 20,
                height: 20,
                borderRadius: "50%",
                background: "var(--zds-color-accent)",
                animation: run ? `zds-motion-demo var(--zds-duration-${duration}) var(--zds-easing-standard) forwards` : "none",
              }}
            />
          </span>
        </div>
      ))}
      <style>{"@keyframes zds-motion-demo { from { left: 2px; } to { left: calc(100% - 22px); } }"}</style>
    </div>
  );
}

const keyColors = [
  ["Portfolio Blue", "#1d9bf0", "works"],
  ["Portfolio Violet", "#7050f0", "skills"],
  ["Portfolio Green", "#10a070", "profile"],
  ["Portfolio Pink", "#ff4785", "news"],
  ["Portfolio Amber", "#f5a623", "numbers"],
  ["Blog Deep", "#2c5a47", "blog 主色"],
  ["Blog Sage", "#8ab19e", "blog 装飾専用"],
  ["Blog Mint", "#dcebe0", "blog 淡い面"],
  ["Text Black", "#333333", "黒のテキスト"],
];

export function KeyColors() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: "var(--zds-space-3)" }}>
      {keyColors.map(([name, hex, note]) => (
        <div key={name} style={{ border: "1px solid var(--zds-color-border)", borderRadius: "var(--zds-radius-md)", overflow: "hidden" }}>
          <div style={{ height: 64, background: hex }} />
          <div style={{ padding: "var(--zds-space-2)", background: "var(--zds-color-surface)" }}>
            <div style={{ fontSize: 13, fontWeight: 700 }}>{name}</div>
            <div style={code}>{hex}</div>
            <div style={code}>{note}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

const semanticGroups = [
  ["Success", ["success", "success-soft"]],
  ["Error", ["danger", "danger-soft"]],
  ["Warning", ["warning", "warning-soft"]],
  ["Info", ["info", "info-soft"]],
];

export function SemanticGroups() {
  const names = semanticGroups.flatMap(([, items]) => items.map((name) => `--zds-color-${name}`));
  const values = useResolvedVars(names);
  return (
    <div>
      {semanticGroups.map(([label, items]) => (
        <div key={label} style={{ marginBottom: "var(--zds-space-6)" }}>
          <div style={{ fontWeight: 700, marginBottom: "var(--zds-space-2)" }}>{label}</div>
          <div style={{ display: "flex", borderRadius: "var(--zds-radius-md)", overflow: "hidden", border: "1px solid var(--zds-color-border)" }}>
            {items.map((name, index) => (
              <div key={name} style={{ flex: 1, minWidth: 0 }}>
                <div style={{ height: 56, background: `var(--zds-color-${name})` }} />
                <div style={{ padding: "6px 4px", background: "var(--zds-color-surface)" }}>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>{index + 1} / {name}</div>
                  <div style={{ ...code, fontSize: 10 }}>{values[`--zds-color-${name}`] || ""}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
