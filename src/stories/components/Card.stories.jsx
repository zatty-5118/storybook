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

const entry = findType("card-type");

export default { title: "Components/カード" };

const card = {
  width: "100%",
  maxWidth: 260,
  borderRadius: 16,
  boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
  overflow: "hidden",
  background: "#fff",
  textAlign: "left",
};

const cardBody = { padding: 16 };
const cardTitle = { fontWeight: 800, fontSize: 16, marginBottom: 4 };
const cardText = { fontSize: 13, color: "#595959", lineHeight: 1.7 };
const thumb = { height: 72, background: "linear-gradient(135deg,#2563eb,#0ea5e9)" };

function SampleCard({ style, children }) {
  return (
    <div style={{ ...card, ...style }}>
      <div style={thumb} aria-hidden="true" />
      <div style={cardBody}>
        <div style={cardTitle}>カードの題名</div>
        <div style={cardText}>補足は短く、画像・題名・補足の順番は全カードで固定する。</div>
        {children}
      </div>
    </div>
  );
}

const jsxCode = `export function Card({ href, image, title, description, meta }) {
  const body = (
    <>
      <img className="card-image" src={image} alt="" />
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-text">{description}</p>
        {meta ? <div className="card-meta">{meta}</div> : null}
      </div>
    </>
  );
  // 全体がリンクなら内側に別リンク・ボタンを置かない
  return href ? (
    <a className="card card-link" href={href}>{body}</a>
  ) : (
    <article className="card">{body}</article>
  );
}`;

const cssCode = `.card {
  border-radius: 16px; /* 方向側の rounded.card に合わせる */
  background: #fff;
  box-shadow: 0 8px 24px rgba(0,0,0,0.08); /* 影は一段だけ */
  overflow: hidden;
  color: inherit;
  text-decoration: none;
}
.card-body { padding: 20px; }
.card-image { display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
.card-title { margin: 0 0 4px; font-size: 17px; }
.card-text { margin: 0; font-size: 14px; color: #595959; line-height: 1.7; }
@media (hover: hover) {
  .card-link { transition: transform 150ms ease-out, box-shadow 150ms ease-out; }
  .card-link:hover {
    transform: translateY(-2px); /* 浮上は2pxまで */
    box-shadow: 0 12px 28px rgba(0,0,0,0.12);
  }
}
.card-link:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 2px;
}
.card-selected { box-shadow: inset 0 0 0 2px #2563eb; }
@media (prefers-reduced-motion: reduce) {
  .card-link { transition: none; }
  .card-link:hover { transform: none; }
}`;

export const 詳細 = {
  render: () => (
    <DetailPage>
      <EntryHeader entry={entry} />

      <DetailSection
        title="構成"
        description="画像・題名・補足（・メタ情報）の順を全カードで固定する。カードの高さはグリッド側で揃え、題名は2行まで、補足は3行までで切り捨てる。全体がリンクのカードと、内側に操作を持つカードを混ぜない。"
      >
        <StateGrid>
          <StateItem label="リンクカード" note="全体が1つのリンク。内側にボタンや別リンクを置かない。">
            <SampleCard />
          </StateItem>
          <StateItem label="操作つきカード" note="内側にボタンがある場合は全体をリンクにしない。">
            <SampleCard>
              <button
                type="button"
                style={{
                  marginTop: 12,
                  minHeight: 44,
                  padding: "8px 20px",
                  borderRadius: 999,
                  border: "1.5px solid #2563eb",
                  background: "transparent",
                  color: "#2563eb",
                  fontWeight: 700,
                  fontFamily: "inherit",
                  cursor: "pointer",
                }}
              >
                詳細を見る
              </button>
            </SampleCard>
          </StateItem>
          <StateItem label="文字だけのカード" note="画像なしでも成立する。題名と補足の順は変えない。">
            <div style={{ ...card, padding: 16 }}>
              <div style={cardTitle}>お知らせの題名</div>
              <div style={cardText}>2026-12-24 ・ 本文の要約を2〜3行で置く。</div>
            </div>
          </StateItem>
        </StateGrid>
      </DetailSection>

      <DetailSection
        title="状態一覧"
        description="hover / focus-visible は見本用に固定表示している。クリックできないカードは hover で動かさない。"
      >
        <StateGrid>
          <StateItem label="default" note="影は一段（0 8px 24px / 8%）。枠線と影を両方強くしない。">
            <SampleCard />
          </StateItem>
          <StateItem label="hover（リンクカードのみ）" note="浮上2pxまで、影は一段だけ深く。hover 可能な環境のみ。">
            <SampleCard
              style={{ transform: "translateY(-2px)", boxShadow: "0 12px 28px rgba(0,0,0,0.12)" }}
            />
          </StateItem>
          <StateItem label="focus-visible" note="キーボードで全体リンクにフォーカスした時の輪郭。">
            <SampleCard style={{ outline: "3px solid #93c5fd", outlineOffset: 2 }} />
          </StateItem>
          <StateItem label="selected（選択中）" note="色だけでなく枠の太さとチェック表示でも伝える。">
            <div style={{ ...card, boxShadow: "inset 0 0 0 2px #2563eb", position: "relative" }}>
              <div style={thumb} aria-hidden="true" />
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  background: "#2563eb",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 13,
                  fontWeight: 900,
                }}
              >
                ✓
              </span>
              <div style={cardBody}>
                <div style={cardTitle}>選択中のカード</div>
                <div style={cardText}>aria-pressed または aria-checked を併記する。</div>
              </div>
            </div>
          </StateItem>
          <StateItem label="disabled（利用不可）" note="不透明度を下げ、理由（売り切れ・期間外など）を文で添える。">
            <div style={{ ...card, opacity: 0.55 }}>
              <div style={{ ...thumb, filter: "grayscale(1)" }} aria-hidden="true" />
              <div style={cardBody}>
                <div style={cardTitle}>売り切れの商品</div>
                <div style={cardText}>現在は購入できません。再入荷通知を受け取る。</div>
              </div>
            </div>
          </StateItem>
          <StateItem label="loading（骨格表示）" note="実カードと同じ高さの骨格を出し、読み込み後の跳ねを防ぐ。">
            <div style={card} aria-busy="true" aria-label="読み込み中">
              <div style={{ height: 72, background: "#e8edf4" }} />
              <div style={{ ...cardBody, display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ height: 16, width: "70%", borderRadius: 4, background: "#e8edf4" }} />
                <div style={{ height: 12, width: "100%", borderRadius: 4, background: "#eef1f6" }} />
                <div style={{ height: 12, width: "55%", borderRadius: 4, background: "#eef1f6" }} />
              </div>
            </div>
          </StateItem>
        </StateGrid>
      </DetailSection>

      <DetailSection
        title="トークン"
        description="角丸は合成する方向型の rounded.card に合わせる。ここでの16pxは既定値。"
      >
        <TokenTable tokens={entry.tokens} />
      </DetailSection>

      <DetailSection title="使う場面 / 使わない場面">
        <UseAvoid
          entry={entry}
          useNotes={[
            "同種の項目の一覧（作品・商品・記事）",
            "1件ごとに画像・題名・補足が揃う情報",
            "選択肢を並べて選ばせる場面（selected 状態と併用）",
          ]}
          avoidNotes={[
            "本文の流れの中に段落代わりに置かない",
            "1件しかない情報をカードで囲まない",
            "表の方が比較しやすい数値一覧に使わない",
          ]}
        />
      </DetailSection>

      <DetailSection title="相性">
        <Compatibility
          entry={entry}
          note="カードグリッドと組み合わせるのが基本。エディトリアル方向では均一なカード並びだけにせず、大きさや余白に変化を付ける。ブルータリズムでは角丸0・太枠へ寄せる。"
        />
      </DetailSection>

      <DetailSection title="Do / Don't">
        <DoDont
          dos={[
            "画像・題名・補足の順と高さを全カードで揃える",
            "全体リンクなら内側の操作を置かず、focus-visible を用意する",
            "画像は縦横比を固定し、読み込み前の高さを確保する",
            "選択・利用不可は色以外（枠・記号・文）でも伝える",
          ]}
          donts={[
            ...entry.donts,
            "カード全体がリンクなのに内側に別リンクを置かない",
            "クリックできないカードを hover で浮かせない",
            "影・枠線・グラデーションを重ねて主張させない",
            "題名や補足の行数をカードごとにばらつかせない",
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
