import React from "react";
import { findType } from "../../catalog/types.js";
import {
  CodeBlock,
  Compatibility,
  DetailPage,
  DetailSection,
  DoDont,
  EntryHeader,
  StateGrid,
  StateItem,
  TokenTable,
  UseAvoid,
} from "./tokenTable.jsx";

const entry = findType("nav-type");

export default { title: "Components/ナビゲーション" };

const pillBase = {
  padding: "9px 18px",
  borderRadius: 999,
  fontWeight: 800,
  fontSize: 13,
  letterSpacing: "0.06em",
  color: "#1a1a1a",
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  minHeight: 44,
  boxSizing: "border-box",
};

const pillCurrent = { ...pillBase, background: "#111", color: "#fff" };
const pillHover = { ...pillBase, background: "#e6e6e6" };

function PillNav() {
  return (
    <nav
      aria-label="メインナビゲーション"
      style={{ display: "flex", gap: 6, background: "#f0f0f0", padding: 5, borderRadius: 999, flexWrap: "wrap" }}
    >
      <a href="#top" style={pillBase}>TOP</a>
      <a href="#works" style={pillCurrent} aria-current="page">WORKS</a>
      <a href="#profile" style={pillBase}>PROFILE</a>
      <a href="#contact" style={pillBase}>CONTACT</a>
    </nav>
  );
}

const jsxCode = `const ITEMS = [
  { href: "/", label: "TOP" },
  { href: "/works", label: "WORKS" },
  { href: "/profile", label: "PROFILE" },
  { href: "/contact", label: "CONTACT" },
];

export function MainNav({ currentPath }) {
  return (
    <nav className="main-nav" aria-label="メインナビゲーション">
      {ITEMS.map((item) => {
        const current = item.href === currentPath;
        return (
          <a
            key={item.href}
            href={item.href}
            className={current ? "nav-item nav-current" : "nav-item"}
            aria-current={current ? "page" : undefined}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}`;

const cssCode = `.main-nav {
  display: flex;
  gap: 6px;
  height: 56px;
  align-items: center;
  padding: 5px;
  border-radius: 999px;
  background: rgba(255,255,255,0.72);
  backdrop-filter: blur(2px);
}
.nav-item {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 9px 18px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #1a1a1a;
  text-decoration: none;
  transition: background-color 150ms ease-out, color 150ms ease-out;
}
.nav-item:hover { background: #e6e6e6; }
.nav-item:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 2px;
}
.nav-current { background: #111; color: #fff; } /* 色と形の両方 */
.nav-current:hover { background: #111; }
@media (max-width: 768px) {
  /* 項目が多い場合は下部ナビへ。順序と現在地表示は変えない */
  .main-nav { position: fixed; left: 16px; right: 16px; bottom: 16px; justify-content: space-around; }
}
@media (prefers-reduced-motion: reduce) {
  .nav-item { transition: none; }
}`;

export const 詳細 = {
  render: () => (
    <DetailPage>
      <EntryHeader entry={entry} />

      <DetailSection
        title="形のバリエーション"
        description="基本はピル型の現在地表示。項目は5つまで。画面が狭い時は下部ナビへ移し、項目の順序と現在地の示し方は変えない。半透明＋ぼかしを使う場合は文字のコントラストを実測する。"
      >
        <StateGrid>
          <StateItem label="ピル型（基本）" note="現在地は黒ピル＋白文字。色と形の両方で示す。">
            <PillNav />
          </StateItem>
          <StateItem label="ヘッダー型" note="ロゴ左・ナビ右。高さ56pxに収める。">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                width: "100%",
                height: 56,
                padding: "0 16px",
                border: "1px solid #e3e3e3",
                borderRadius: 12,
                boxSizing: "border-box",
                flexWrap: "wrap",
              }}
            >
              <span style={{ fontWeight: 900, letterSpacing: "0.08em" }}>zatty</span>
              <nav aria-label="ヘッダーナビゲーション" style={{ display: "flex", gap: 4 }}>
                <a href="#works" style={pillCurrent} aria-current="page">WORKS</a>
                <a href="#blog" style={pillBase}>BLOG</a>
              </nav>
            </div>
          </StateItem>
          <StateItem label="下部ナビ（モバイル）" note="親指の届く下部へ。ラベルは省略せず、アイコンだけにしない。">
            <nav
              aria-label="下部ナビゲーション"
              style={{
                display: "flex",
                justifyContent: "space-around",
                width: "100%",
                maxWidth: 320,
                padding: 5,
                borderRadius: 999,
                background: "rgba(255,255,255,0.9)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.14)",
              }}
            >
              <a href="#home" style={pillCurrent} aria-current="page">ホーム</a>
              <a href="#search" style={pillBase}>探す</a>
              <a href="#saved" style={pillBase}>保存</a>
              <a href="#me" style={pillBase}>自分</a>
            </nav>
          </StateItem>
          <StateItem label="パンくず（補助）" note="現在地はリンクにせず、aria-current を付ける。主ナビの代わりにしない。">
            <nav aria-label="パンくず" style={{ fontSize: 13, color: "#595959" }}>
              <a href="#top" style={{ color: "#2563eb" }}>TOP</a>
              {" / "}
              <a href="#works" style={{ color: "#2563eb" }}>WORKS</a>
              {" / "}
              <span aria-current="page" style={{ color: "#1a1a1a", fontWeight: 700 }}>原神管理アプリ</span>
            </nav>
          </StateItem>
        </StateGrid>
      </DetailSection>

      <DetailSection
        title="状態一覧"
        description="hover / focus-visible は見本用に固定表示している。現在地は aria-current='page' を必ず併記し、見た目だけで伝えない。"
      >
        <StateGrid>
          <StateItem label="default" note="通常の項目。タッチ領域44px以上を確保する。">
            <a href="#profile" style={pillBase}>PROFILE</a>
          </StateItem>
          <StateItem label="current（現在地）" note="黒ピル＋白文字＋aria-current。色だけに頼らない。">
            <a href="#works" style={pillCurrent} aria-current="page">WORKS</a>
          </StateItem>
          <StateItem label="hover" note="薄い灰色の面を付ける。現在地の黒ピルは hover でも変えない。">
            <a href="#profile" style={pillHover}>PROFILE</a>
          </StateItem>
          <StateItem label="focus-visible" note="キーボード移動時の輪郭。ピルの形に沿って2px離す。">
            <a href="#profile" style={{ ...pillBase, outline: "3px solid #93c5fd", outlineOffset: 2 }}>
              PROFILE
            </a>
          </StateItem>
          <StateItem label="バッジ付き" note="未読数など。数字の意味は aria-label で補う。">
            <a href="#notice" style={pillBase} aria-label="お知らせ、未読3件">
              お知らせ
              <span
                aria-hidden="true"
                style={{
                  background: "#d92d20",
                  color: "#fff",
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 800,
                  padding: "1px 7px",
                }}
              >
                3
              </span>
            </a>
          </StateItem>
          <StateItem label="項目が多い時" note="5つを超えたら削るか階層化する。横スクロールで隠さない。">
            <span style={{ fontSize: 14, color: "#444" }}>
              6項目以上 → 優先度の低いものをフッターへ移すか、グループ化して開閉にする。
            </span>
          </StateItem>
        </StateGrid>
      </DetailSection>

      <DetailSection title="トークン">
        <TokenTable tokens={entry.tokens} />
      </DetailSection>

      <DetailSection title="使う場面 / 使わない場面">
        <UseAvoid
          entry={entry}
          useNotes={[
            "複数ページ・複数セクションの行き来",
            "現在地を常に示したいアプリ・サイト",
            "モバイルでは下部ナビ、PCではヘッダーと形を変えて同じ順序で",
          ]}
          avoidNotes={[
            "単発ランディングでは出口を増やさない",
            "ページ内リンクだけなら目次として見せる",
            "項目を増やしてサイトマップ代わりにしない",
          ]}
        />
      </DetailSection>

      <DetailSection title="相性">
        <Compatibility
          entry={entry}
          note="ヒーロー型では上部に薄く置いて主役を邪魔しない。ダッシュボード型ではサイドバーが主ナビになり、モバイルで下部ナビへ切り替える。"
        />
      </DetailSection>

      <DetailSection title="Do / Don't">
        <DoDont
          dos={[
            "現在地は色と形の両方＋aria-current で示す",
            "項目は5つまで、ラベルは短く具体的に",
            "タッチ領域44px以上、項目同士の間隔を確保する",
            "モバイルでも順序と現在地表示を変えない",
          ]}
          donts={[
            ...entry.donts,
            "アイコンだけにして意味を推測させない",
            "現在地を色の違いだけで示さない",
            "半透明＋ぼかしの上で文字のコントラストを落とさない",
            "スクロールで消えて現在地が分からなくならないようにする",
          ]}
        />
      </DetailSection>

      <DetailSection title="コード例">
        <CodeBlock title="React JSX" code={jsxCode} />
        <CodeBlock title="CSS" code={cssCode} />
      </DetailSection>
    </DetailPage>
  ),
};
