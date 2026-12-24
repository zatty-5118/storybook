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

const entry = findType("button-type");

export default { title: "Components/ボタン" };

const base = {
  minHeight: 44,
  padding: "10px 24px",
  borderRadius: 999,
  fontSize: 15,
  fontWeight: 700,
  fontFamily: "inherit",
  cursor: "pointer",
  border: "1.5px solid transparent",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
};

const primary = { ...base, background: "#2563eb", color: "#fff" };
const secondary = { ...base, background: "transparent", color: "#2563eb", borderColor: "#2563eb" };
const ghost = { ...base, background: "transparent", color: "#1a1a1a" };
const danger = { ...base, background: "#d92d20", color: "#fff" };

const spinner = {
  width: 16,
  height: 16,
  borderRadius: "50%",
  border: "2px solid rgba(255,255,255,0.4)",
  borderTopColor: "#fff",
  display: "inline-block",
};

const jsxCode = `export function Button({ variant = "primary", loading, disabled, children, ...rest }) {
  const className = \`btn btn-\${variant}\`;
  return (
    <button
      type="button"
      className={className}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <span className="btn-spinner" aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

// 使い方: 1画面の primary は原則1つ
<div className="actions">
  <Button variant="ghost">キャンセル</Button>
  <Button variant="secondary">下書き保存</Button>
  <Button variant="primary">保存する</Button>
</div>`;

const cssCode = `.btn {
  min-height: 44px; /* タッチ領域の下限 */
  padding: 10px 24px;
  border-radius: 999px;
  border: 1.5px solid transparent;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 150ms ease-out;
}
.btn-primary { background: #2563eb; color: #fff; }
.btn-primary:hover { background: #1d4ed8; }
.btn-primary:active { background: #1e40af; }
.btn-secondary { /* 色付き枠線・塗りなし */
  background: transparent; color: #2563eb; border-color: #2563eb;
}
.btn-secondary:hover { background: #eff4ff; }
.btn-ghost { background: transparent; color: #1a1a1a; }
.btn-ghost:hover { background: #f0f0f0; }
.btn-danger { background: #d92d20; color: #fff; }
.btn:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 2px;
}
.btn:disabled { opacity: 0.45; cursor: not-allowed; }
@media (prefers-reduced-motion: reduce) {
  .btn { transition: none; }
}`;

export const 詳細 = {
  render: () => (
    <DetailPage>
      <EntryHeader entry={entry} />

      <DetailSection
        title="階層（バリアント）"
        description="primary は塗り、secondary は色付き枠線で塗りなし、ghost は文字だけ。1画面で一番してほしい行動だけを primary にし、残りは一段ずつ下げる。破壊的な行動だけ danger を使う。"
      >
        <StateGrid>
          <StateItem label="primary" note="画面の主役。原則1画面に1つ。">
            <button type="button" style={primary}>保存する</button>
          </StateItem>
          <StateItem label="secondary" note="主役の隣の脇役。枠線は必ず色付きで、塗りはなし。">
            <button type="button" style={secondary}>下書き保存</button>
          </StateItem>
          <StateItem label="ghost" note="キャンセルなど、控えめでよい行動。背景はホバーでだけ付く。">
            <button type="button" style={ghost}>キャンセル</button>
          </StateItem>
          <StateItem label="danger" note="削除など取り消せない行動専用。確認モーダルの確定側に置く。">
            <button type="button" style={danger}>削除する</button>
          </StateItem>
        </StateGrid>
      </DetailSection>

      <DetailSection
        title="状態一覧"
        description="hover / active は見本用に固定表示している。実装では :hover / :active / :focus-visible / :disabled の疑似クラスで切り替える。タッチ環境では hover が残らないよう、hover 可能な環境だけに適用する。"
      >
        <StateGrid>
          <StateItem label="default" note="通常状態。最小高さ44px、左右の余白24px。">
            <button type="button" style={primary}>保存する</button>
            <button type="button" style={secondary}>下書き保存</button>
          </StateItem>
          <StateItem label="hover" note="背景を一段濃くする（primaryHover）。浮上や拡大はしない。">
            <button type="button" style={{ ...primary, background: "#1d4ed8" }}>保存する</button>
            <button type="button" style={{ ...secondary, background: "#eff4ff" }}>下書き保存</button>
          </StateItem>
          <StateItem label="focus-visible" note="キーボード操作時の輪郭。outline を消さず、2px離して3pxで描く。">
            <button type="button" style={{ ...primary, outline: "3px solid #93c5fd", outlineOffset: 2 }}>
              保存する
            </button>
          </StateItem>
          <StateItem label="active（押下中）" note="さらに一段濃くする（primaryActive）。押し込みの変形は任意で1pxまで。">
            <button type="button" style={{ ...primary, background: "#1e40af" }}>保存する</button>
          </StateItem>
          <StateItem label="disabled" note="不透明度45%。なぜ押せないかは近くの文で伝える。押せない理由が説明できないなら disabled にしない。">
            <button type="button" style={{ ...primary, opacity: 0.45, cursor: "not-allowed" }} disabled>
              保存する
            </button>
          </StateItem>
          <StateItem label="loading" note="スピナー＋文言を残し、aria-busy を付ける。二重送信防止に disabled を併用する。">
            <button type="button" style={{ ...primary, opacity: 0.85, cursor: "wait" }} disabled aria-busy="true">
              <span style={spinner} aria-hidden="true" />
              保存中…
            </button>
          </StateItem>
        </StateGrid>
      </DetailSection>

      <DetailSection
        title="トークン"
        description="角丸と最小高さは部品側の約束。色は合成する配色型（colors.primary など）から引く。"
      >
        <TokenTable tokens={entry.tokens} />
      </DetailSection>

      <DetailSection title="使う場面 / 使わない場面">
        <UseAvoid
          entry={entry}
          useNotes={[
            "送信・保存・購入など、状態が変わる行動",
            "画面の主目的への誘導（primary は1つ）",
            "モーダルの確定 / キャンセル",
          ]}
          avoidNotes={[
            "ページ移動だけならリンクとして見せる",
            "階層のない画面で全部 primary にしない",
            "「こちら」のような行動の分からない文言にしない",
          ]}
        />
      </DetailSection>

      <DetailSection title="相性">
        <Compatibility
          entry={entry}
          note="ミニマルやポップとは角丸999pxのまま合う。ブルータリズムや和風など角の方向が決まっている型と合成する時は、方向側の rounded.button を優先して角丸を合わせる。"
        />
      </DetailSection>

      <DetailSection title="Do / Don't">
        <DoDont
          dos={[
            "文言は動詞で具体的に（「保存する」「削除する」）",
            "primary は1画面に1つ、secondary・ghost で階層を作る",
            "タッチ領域44px以上、ボタン同士の間隔8px以上",
            "focus-visible の輪郭を常に見える形にする",
            "送信中は loading 表示＋二重送信防止",
          ]}
          donts={[
            ...entry.donts,
            "secondary を枠線なし・黒文字にしない（ghost と区別がつかなくなる）",
            "disabled の理由を伝えずに押せなくしない",
            "アイコンだけのボタンに aria-label を付け忘れない",
            "hover で大きく浮かせたり拡大したりしない",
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
