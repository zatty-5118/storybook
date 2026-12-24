import React from "react";
import "./catalog.css";

function colorsOf(entry) {
  return entry.tokens?.colors || {};
}

export function DirectionPreview({ entry }) {
  const c = colorsOf(entry);
  return (
    <div
      className="catalog-preview"
      style={{ background: c.background || "#fff", color: c.text || "#111", flexDirection: "column", alignItems: "flex-start", gap: 10 }}
    >
      <div style={{ fontSize: 12, letterSpacing: "0.24em", color: c.primary || c.accent }}>{entry.name.toUpperCase()}</div>
      <div style={{ fontSize: 30, fontWeight: 900, lineHeight: 1.25 }}>方向性を決めて、貫く。</div>
      <div style={{ fontSize: 13, opacity: 0.75 }}>題材の素材と読者から、色とレイアウトを引く。</div>
      <span
        style={{
          background: c.primary || "#111",
          color: c.background || "#fff",
          padding: "10px 20px",
          borderRadius: entry.tokens?.rounded?.button || "999px",
          fontSize: 13,
          fontWeight: 700,
        }}
      >
        はじめる
      </span>
    </div>
  );
}

export function LayoutPreview({ entry }) {
  const block = (style) => <div style={{ background: "#dbe4f0", borderRadius: 6, ...style }} />;
  const frame = { width: "100%", maxWidth: 300, display: "flex", flexDirection: "column", gap: 8 };
  const views = {
    hero: (
      <div style={frame}>
        {block({ height: 18, width: "40%" })}
        {block({ height: 44, width: "85%", background: "#2563eb" })}
        {block({ height: 14, width: "60%" })}
        {block({ height: 30, width: "35%", borderRadius: 999 })}
      </div>
    ),
    "card-grid": (
      <div style={{ ...frame, display: "grid", gridTemplateColumns: "1fr 1fr 1fr" }}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} style={{ background: "#dbe4f0", borderRadius: 8, height: 52 }} />
        ))}
      </div>
    ),
    "article-list": (
      <div style={frame}>
        {block({ height: 26, borderRadius: 999 })}
        {block({ height: 40 })}
        {block({ height: 40 })}
        {block({ height: 40 })}
      </div>
    ),
    "article-page": (
      <div style={{ ...frame, maxWidth: 220, margin: "0 auto" }}>
        {block({ height: 30, width: "80%" })}
        {block({ height: 12 })}
        {block({ height: 12 })}
        {block({ height: 12, width: "70%" })}
        {block({ height: 60 })}
      </div>
    ),
    dashboard: (
      <div style={{ ...frame, flexDirection: "row" }}>
        <div style={{ background: "#b9c9de", borderRadius: 6, width: 56, height: 130 }} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ background: "#2563eb", borderRadius: 6, height: 36 }} />
            ))}
          </div>
          {block({ height: 78 })}
        </div>
      </div>
    ),
    landing: (
      <div style={frame}>
        {block({ height: 52, background: "#2563eb" })}
        {block({ height: 36 })}
        {block({ height: 36 })}
        {block({ height: 30, width: "45%", margin: "0 auto", borderRadius: 999, background: "#ff4785" })}
      </div>
    ),
  };
  return (
    <div className="catalog-preview" style={{ background: "#f7f9fc" }}>
      {views[entry.id] || views.hero}
    </div>
  );
}

export function ColorPreview({ entry }) {
  const c = colorsOf(entry);
  return (
    <div className="catalog-preview" style={{ background: c.background, color: c.text, flexDirection: "column", alignItems: "stretch", gap: 10 }}>
      <div style={{ display: "flex", gap: 8 }}>
        {Object.entries(c).map(([name, value]) => (
          <div key={name} style={{ flex: 1 }}>
            <div style={{ height: 44, borderRadius: 8, background: value, border: "1px solid rgba(0,0,0,0.12)" }} />
            <div style={{ fontSize: 10, marginTop: 4, opacity: 0.75 }}>{name}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 14, fontWeight: 700 }}>本文の見え方を確認する</div>
      <span style={{ alignSelf: "flex-start", background: c.primary, color: c.background, padding: "8px 18px", borderRadius: 999, fontSize: 13, fontWeight: 700 }}>
        ボタン
      </span>
    </div>
  );
}

export function TypographyPreview({ entry }) {
  const t = entry.tokens?.typography || {};
  return (
    <div className="catalog-preview" style={{ flexDirection: "column", alignItems: "flex-start", gap: 8, background: "#fff" }}>
      <div style={{ fontFamily: t.display, fontSize: 32, fontWeight: 800, lineHeight: 1.3 }}>見出しの文字 Aa 123</div>
      <div style={{ fontFamily: t.body, fontSize: 15, lineHeight: 1.8 }}>
        本文は読みやすさが仕事です。行間と行長で、読む負担を決めます。
      </div>
      <div style={{ fontSize: 12, color: "#595959" }}>{t.display}</div>
    </div>
  );
}

export function MotionPreview({ entry }) {
  const demos = {
    fade: <div className="motion-fade" style={{ fontSize: 28, fontWeight: 900 }}>フェード</div>,
    slide: <div className="motion-slide" style={{ fontSize: 28, fontWeight: 900 }}>スライド</div>,
    parallax: (
      <div style={{ position: "relative", width: 240, height: 110 }}>
        <div style={{ position: "absolute", inset: 0, background: "#dbe4f0", borderRadius: 12 }} />
        <div style={{ position: "absolute", left: 24, top: 30, fontSize: 24, fontWeight: 900 }}>前景は止まる</div>
      </div>
    ),
    "page-transition": <div className="motion-slide" style={{ fontSize: 24, fontWeight: 900 }}>次の画面へ →</div>,
    hover: (
      <span style={{ background: "#111", color: "#fff", padding: "12px 24px", borderRadius: 999, fontWeight: 700, boxShadow: "0 8px 20px rgba(0,0,0,0.18)", transform: "translateY(-2px)", display: "inline-block" }}>
        ホバーで浮く
      </span>
    ),
    loading: (
      <div
        className="motion-spin"
        style={{ width: 36, height: 36, borderRadius: "50%", border: "4px solid #e3e3e3", borderTopColor: "#2563eb" }}
        aria-label="読み込み中"
      />
    ),
  };
  return (
    <div className="catalog-preview" style={{ background: "#f7f9fc" }}>
      {demos[entry.id] || demos.fade}
    </div>
  );
}

export function ComponentsPreview({ entry }) {
  const demos = {
    "button-type": (
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
        <span style={{ background: "#2563eb", color: "#fff", padding: "12px 22px", borderRadius: 999, fontWeight: 700 }}>primary</span>
        <span style={{ boxShadow: "inset 0 0 0 1.5px #2563eb", color: "#2563eb", padding: "12px 22px", borderRadius: 999, fontWeight: 700 }}>secondary</span>
        <span style={{ padding: "12px 22px", fontWeight: 700 }}>ghost</span>
      </div>
    ),
    "card-type": (
      <div style={{ width: 240, borderRadius: 16, boxShadow: "0 8px 24px rgba(0,0,0,0.10)", overflow: "hidden", background: "#fff" }}>
        <div style={{ height: 70, background: "linear-gradient(135deg,#2563eb,#0ea5e9)" }} />
        <div style={{ padding: 14, fontWeight: 800 }}>カードの題名</div>
        <div style={{ padding: "0 14px 14px", fontSize: 13, color: "#595959" }}>補足は短く、順番は固定。</div>
      </div>
    ),
    "nav-type": (
      <div style={{ display: "flex", gap: 6, background: "#f0f0f0", padding: 5, borderRadius: 999 }}>
        {["TOP", "WORKS", "PROFILE"].map((label, i) => (
          <span key={label} style={{ padding: "9px 16px", borderRadius: 999, fontWeight: 800, fontSize: 13, background: i === 1 ? "#111" : "transparent", color: i === 1 ? "#fff" : "#111" }}>
            {label}
          </span>
        ))}
      </div>
    ),
    "form-type": (
      <div style={{ width: 260, display: "flex", flexDirection: "column", gap: 6 }}>
        <label style={{ fontSize: 12, fontWeight: 700 }}>メールアドレス</label>
        <div style={{ border: "1.5px solid #bbb", borderRadius: 4, padding: "12px 14px", fontSize: 16, color: "#888", background: "#fff" }}>you@example.com</div>
      </div>
    ),
    "modal-type": (
      <div style={{ width: 260, borderRadius: 20, background: "#fff", boxShadow: "0 20px 50px rgba(0,0,0,0.20)", padding: 20 }}>
        <div style={{ fontWeight: 900, marginBottom: 6 }}>削除しますか？</div>
        <div style={{ fontSize: 13, color: "#595959", marginBottom: 14 }}>この操作は取り消せません。</div>
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <span style={{ padding: "9px 16px", borderRadius: 999, fontWeight: 700, fontSize: 13 }}>キャンセル</span>
          <span style={{ background: "#d92d20", color: "#fff", padding: "9px 16px", borderRadius: 999, fontWeight: 700, fontSize: 13 }}>削除</span>
        </div>
      </div>
    ),
    "notification-type": (
      <div className="motion-pop" style={{ width: 280, borderRadius: 20, background: "rgba(255,255,255,0.94)", boxShadow: "0 16px 40px rgba(0,0,0,0.18)", padding: "14px 18px" }}>
        <div style={{ fontWeight: 800, fontSize: 14 }}>保存しました</div>
        <div style={{ fontSize: 12, color: "#595959" }}>画面上部から知らせます。</div>
      </div>
    ),
  };
  return (
    <div className="catalog-preview" style={{ background: "#f7f9fc" }}>
      {demos[entry.id] || demos["button-type"]}
    </div>
  );
}

export function EntryCard({ entry, children }) {
  return (
    <article className="catalog-card">
      {children}
      <div className="catalog-card-body">
        <h3>{entry.name}</h3>
        <div>{entry.summary}</div>
        <div className="catalog-meta">向いている用途</div>
        <div className="catalog-chips">
          {entry.useFor.map((item) => (
            <span key={item} className="catalog-chip">{item}</span>
          ))}
        </div>
        <div className="catalog-meta">禁止事項: {entry.donts.join(" / ")}</div>
      </div>
    </article>
  );
}
