import React, { useState } from "react";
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

const entry = findType("notification-type");

export default { title: "Components/通知" };

const KINDS = {
  success: { mark: "✓", color: "#177245", background: "#e8f5ee", label: "成功" },
  info: { mark: "i", color: "#2563eb", background: "#eff4ff", label: "お知らせ" },
  warning: { mark: "!", color: "#b54708", background: "#fff4e5", label: "注意" },
  error: { mark: "×", color: "#b42318", background: "#fdecea", label: "エラー" },
};

function Notice({ kind, title, body, actionLabel, onClose }) {
  const style = KINDS[kind];
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      style={{
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
        width: "100%",
        maxWidth: 380,
        borderRadius: 20,
        background: "rgba(255,255,255,0.96)",
        boxShadow: "0 16px 40px rgba(0,0,0,0.16)",
        padding: "14px 16px",
        boxSizing: "border-box",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          flexShrink: 0,
          width: 26,
          height: 26,
          borderRadius: "50%",
          background: style.background,
          color: style.color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 900,
          fontSize: 14,
        }}
      >
        {style.mark}
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 800, fontSize: 14, lineHeight: 1.5 }}>{title}</div>
        {body ? <div style={{ fontSize: 13, color: "#444", lineHeight: 1.6 }}>{body}</div> : null}
        {actionLabel ? (
          <button
            type="button"
            style={{
              marginTop: 6,
              padding: "4px 0",
              border: "none",
              background: "transparent",
              color: "#2563eb",
              fontWeight: 800,
              fontSize: 13,
              fontFamily: "inherit",
              cursor: "pointer",
              minHeight: 32,
            }}
          >
            {actionLabel}
          </button>
        ) : null}
      </div>
      {onClose ? (
        <button
          type="button"
          aria-label="通知を閉じる"
          onClick={onClose}
          style={{
            flexShrink: 0,
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: "none",
            background: "transparent",
            color: "#595959",
            fontSize: 15,
            cursor: "pointer",
            fontFamily: "inherit",
          }}
        >
          ×
        </button>
      ) : null}
    </div>
  );
}

function InteractiveNotice() {
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);
  return (
    <div>
      <button
        type="button"
        onClick={() => {
          setVisible(true);
          setCount((value) => value + 1);
        }}
        style={{
          minHeight: 44,
          padding: "10px 24px",
          borderRadius: 999,
          border: "none",
          background: "#2563eb",
          color: "#fff",
          fontWeight: 700,
          fontSize: 15,
          fontFamily: "inherit",
          cursor: "pointer",
        }}
      >
        保存して通知を出す
      </button>
      <div
        style={{
          position: "relative",
          marginTop: 16,
          minHeight: 110,
          border: "1px dashed #cfd6e0",
          borderRadius: 16,
          background: "#f7f9fc",
          padding: 16,
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontSize: 12, color: "#595959" }}>画面上部中央に重なる想定の枠</div>
        {visible ? (
          <div
            className="motion-pop"
            style={{ position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)", width: "min(380px, calc(100% - 24px))" }}
          >
            <Notice
              kind="success"
              title={`保存しました（${count}回目）`}
              body="通常は5秒で自動的に消える。ここでは閉じるボタンで消せる。"
              onClose={() => setVisible(false)}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}

const jsxCode = `export function Notification({ kind = "success", title, body, onClose }) {
  return (
    <div
      className={\`notice notice-\${kind}\`}
      role={kind === "error" ? "alert" : "status"}
    >
      <div className="notice-text">
        <div className="notice-title">{title}</div>
        {body ? <div className="notice-body">{body}</div> : null}
      </div>
      <button type="button" aria-label="通知を閉じる" onClick={onClose}>×</button>
    </div>
  );
}

// 使い方: 成功・情報は5秒で消し、エラーは消さない
useEffect(() => {
  if (!notice || notice.kind === "error") return undefined;
  const timer = setTimeout(() => setNotice(null), 5000);
  return () => clearTimeout(timer);
}, [notice]);`;

const cssCode = `.notice {
  position: fixed;
  top: 16px;
  left: 50%;
  transform: translateX(-50%); /* 画面上部中央 */
  z-index: 60;
  display: flex;
  gap: 12px;
  align-items: flex-start;
  width: min(420px, calc(100vw - 32px));
  border-radius: 20px;
  background: rgba(255,255,255,0.96);
  box-shadow: 0 16px 40px rgba(0,0,0,0.16);
  padding: 14px 16px;
  animation: notice-in 320ms cubic-bezier(0.22,1.4,0.36,1);
}
@keyframes notice-in {
  from { opacity: 0; transform: translate(-50%, -24px) scale(0.96); }
  60% { opacity: 1; transform: translate(-50%, 3px) scale(1.005); }
  to { opacity: 1; transform: translate(-50%, 0); }
}
.notice-title { font-weight: 800; font-size: 14px; }
.notice-body { font-size: 13px; color: #444; }
@media (prefers-reduced-motion: reduce) {
  .notice { animation: none; }
}`;

export const 詳細 = {
  render: () => (
    <DetailPage>
      <EntryHeader entry={entry} />

      <DetailSection
        title="実際に触れる見本"
        description="画面上部中央から少し弾んで降りる。成功・情報は5秒で消え、重要なエラーは自動で消さず閉じる操作を待つ。"
      >
        <InteractiveNotice />
      </DetailSection>

      <DetailSection
        title="種類と状態一覧"
        description="種類は色だけでなく記号と文言でも区別する。エラーは role='alert'、それ以外は role='status' で読み上げに伝える。"
      >
        <StateGrid>
          <StateItem label="success（成功）" note="保存完了など。5秒で自動的に消える。">
            <Notice kind="success" title="保存しました" body="編成Aを更新しました。" onClose={() => {}} />
          </StateItem>
          <StateItem label="info（お知らせ）" note="新着・更新の案内。行動があればリンクを添える。">
            <Notice kind="info" title="新しいデータがあります" body="Ver.7.3 のキャラが追加されました。" actionLabel="データを更新する" onClose={() => {}} />
          </StateItem>
          <StateItem label="warning（注意）" note="失敗ではないが知っておくべきこと。自動で消してよいかは重要度で決める。">
            <Notice kind="warning" title="未保存の変更があります" body="ページを離れると変更が失われます。" onClose={() => {}} />
          </StateItem>
          <StateItem label="error（エラー）" note="自動で消さない。原因と次の行動（再試行など）を必ず添える。">
            <Notice kind="error" title="保存に失敗しました" body="通信状態を確認して、もう一度お試しください。" actionLabel="再試行する" onClose={() => {}} />
          </StateItem>
          <StateItem label="取り消し付き" note="削除直後の「元に戻す」。表示時間は少し長めに取る。">
            <Notice kind="success" title="編成Aを削除しました" actionLabel="元に戻す" onClose={() => {}} />
          </StateItem>
          <StateItem label="複数重なる時" note="同時に2件まで。古いものから消し、画面を埋めない。">
            <div style={{ display: "flex", flexDirection: "column", gap: 8, width: "100%" }}>
              <Notice kind="success" title="保存しました" />
              <Notice kind="info" title="同期が完了しました" />
            </div>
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
            "保存・削除・同期など、操作結果の報告",
            "新着や更新など、割り込みで伝える価値のある知らせ",
            "削除直後の取り消し導線",
          ]}
          avoidNotes={[
            "常時表示すべき情報は画面内に置く",
            "判断を求める内容はモーダルにする",
            "項目ごとの入力エラーはフォームの直下に出す",
          ]}
        />
      </DetailSection>

      <DetailSection title="相性">
        <Compatibility
          entry={entry}
          note="ダッシュボード型・ミニマル方向と合う。スライド型の動き（方向を持って入る）と組み合わせ、入場方向は上から下へ統一する。"
        />
      </DetailSection>

      <DetailSection title="Do / Don't">
        <DoDont
          dos={[
            "画面上部中央に置き、入場は少し弾む程度に抑える",
            "成功・情報は5秒で消し、エラーは消さない",
            "種類は記号・色・文言の3つで区別する",
            "role=\"status\" / role=\"alert\" で読み上げに伝える",
          ]}
          donts={[
            ...entry.donts,
            "操作の邪魔になる位置に長く居座らせない",
            "通知の中に複雑な操作や長文を入れない",
            "同じ通知を連続で積み上げない",
            "色だけで成功・失敗を伝えない",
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
