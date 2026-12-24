import React, { useEffect, useRef, useState } from "react";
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

const entry = findType("modal-type");

export default { title: "Components/モーダル" };

const dialogBox = {
  width: "100%",
  maxWidth: 420,
  borderRadius: 20,
  background: "#fff",
  boxShadow: "0 20px 50px rgba(0,0,0,0.20)",
  padding: 24,
  boxSizing: "border-box",
};

const cancelButton = {
  minHeight: 44,
  padding: "9px 20px",
  borderRadius: 999,
  border: "1.5px solid #b8b8b8",
  background: "transparent",
  color: "#1a1a1a",
  fontWeight: 700,
  fontFamily: "inherit",
  cursor: "pointer",
};

const dangerButton = {
  ...cancelButton,
  border: "1.5px solid transparent",
  background: "#d92d20",
  color: "#fff",
};

const primaryButton = {
  ...cancelButton,
  border: "1.5px solid transparent",
  background: "#2563eb",
  color: "#fff",
};

function DialogSample({ title, body, actions }) {
  return (
    <div style={dialogBox}>
      <div style={{ fontWeight: 900, fontSize: 17, marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 14, color: "#444", marginBottom: 18 }}>{body}</div>
      <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", flexWrap: "wrap" }}>{actions}</div>
    </div>
  );
}

function InteractiveModal() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);
  const cancelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    cancelRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div>
      <button ref={triggerRef} type="button" style={dangerButton} onClick={() => setOpen(true)}>
        削除モーダルを開く
      </button>
      <p style={{ fontSize: 13, color: "#595959", margin: "10px 0 0" }}>
        開くとキャンセルへフォーカスが移り、Esc・背景クリック・キャンセルの3手段で閉じられる。閉じたら開いたボタンへフォーカスが戻る。
      </p>
      {open ? (
        <div
          role="presentation"
          onClick={close}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 50,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
            background: "rgba(10,14,22,0.45)",
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-modal-title"
            aria-describedby="demo-modal-body"
            onClick={(event) => event.stopPropagation()}
            style={{ ...dialogBox, maxWidth: 560 }}
          >
            <div id="demo-modal-title" style={{ fontWeight: 900, fontSize: 18, marginBottom: 6 }}>
              削除しますか？
            </div>
            <div id="demo-modal-body" style={{ fontSize: 14, color: "#444", marginBottom: 20 }}>
              「編成A」を削除します。この操作は取り消せません。
            </div>
            <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", flexWrap: "wrap" }}>
              <button ref={cancelRef} type="button" style={cancelButton} onClick={close}>
                キャンセル
              </button>
              <button type="button" style={dangerButton} onClick={close}>
                削除する
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

const jsxCode = `export function ConfirmModal({ open, title, body, confirmLabel, onCancel, onConfirm }) {
  const cancelRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    cancelRef.current?.focus(); // 安全側へ初期フォーカス
    const onKeyDown = (event) => {
      if (event.key === "Escape") onCancel();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="modal"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="modal-title">{title}</h2>
        <p>{body}</p>
        <div className="modal-actions">
          <button ref={cancelRef} type="button" className="btn btn-secondary" onClick={onCancel}>
            キャンセル
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}`;

const cssCode = `.modal-backdrop {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(10,14,22,0.45);
  backdrop-filter: blur(4px);
}
.modal {
  width: 100%;
  max-width: 560px;
  max-height: calc(100dvh - 40px);
  overflow-y: auto;
  border-radius: 20px;
  background: #fff;
  padding: 24px;
  box-shadow: 0 20px 50px rgba(0,0,0,0.20);
  animation: modal-in 200ms cubic-bezier(0.22,1,0.36,1);
}
@keyframes modal-in {
  from { opacity: 0; transform: translateY(8px) scale(0.98); }
  to { opacity: 1; transform: none; }
}
.modal-actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  margin-top: 20px;
}
@media (prefers-reduced-motion: reduce) {
  .modal { animation: none; }
}`;

export const 詳細 = {
  render: () => (
    <DetailPage>
      <EntryHeader entry={entry} />

      <DetailSection
        title="実際に触れる見本"
        description="画面中央固定、背景は暗転＋ぼかし4px。閉じる手段はキャンセル・Esc・背景クリックの複数用意する。初期フォーカスは安全側（キャンセル）に置く。"
      >
        <InteractiveModal />
      </DetailSection>

      <DetailSection
        title="種類と状態一覧"
        description="モーダルは1つの判断を求める場所。種類ごとに確定ボタンの階層と文言を変える。"
      >
        <StateGrid>
          <StateItem label="確認（破壊的）" note="対象名と取り消せないことを明記。確定は danger、初期フォーカスはキャンセル。">
            <DialogSample
              title="削除しますか？"
              body="「編成A」を削除します。この操作は取り消せません。"
              actions={
                <>
                  <button type="button" style={cancelButton}>キャンセル</button>
                  <button type="button" style={dangerButton}>削除する</button>
                </>
              }
            />
          </StateItem>
          <StateItem label="確認（通常）" note="確定は primary。文言は「OK」ではなく行動そのもの。">
            <DialogSample
              title="変更を保存しますか？"
              body="保存すると、共有相手にも新しい内容が見えます。"
              actions={
                <>
                  <button type="button" style={cancelButton}>戻る</button>
                  <button type="button" style={primaryButton}>保存する</button>
                </>
              }
            />
          </StateItem>
          <StateItem label="詳細表示" note="閉じる手段は右上の×と下部のボタンの2つ。長ければ中だけスクロール。">
            <div style={{ ...dialogBox, position: "relative" }}>
              <button
                type="button"
                aria-label="閉じる"
                style={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  border: "none",
                  background: "#f0f0f0",
                  fontSize: 16,
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                ×
              </button>
              <div style={{ fontWeight: 900, fontSize: 17, marginBottom: 6 }}>詳細情報</div>
              <div style={{ fontSize: 14, color: "#444", marginBottom: 18 }}>
                一覧から離れずに中身を確認する用途。本文が長くなるならページ遷移にする。
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <button type="button" style={cancelButton}>閉じる</button>
              </div>
            </div>
          </StateItem>
          <StateItem label="処理中（submitting）" note="確定ボタンを loading にし、二重実行と途中クローズを止める。">
            <DialogSample
              title="削除しますか？"
              body="削除しています。このままお待ちください。"
              actions={
                <>
                  <button type="button" style={{ ...cancelButton, opacity: 0.45, cursor: "not-allowed" }} disabled>
                    キャンセル
                  </button>
                  <button type="button" style={{ ...dangerButton, opacity: 0.85, cursor: "wait" }} disabled aria-busy="true">
                    削除中…
                  </button>
                </>
              }
            />
          </StateItem>
          <StateItem label="入力を含む場合" note="項目は2つまで。それ以上はページかステップに分ける。">
            <div style={dialogBox}>
              <div style={{ fontWeight: 900, fontSize: 17, marginBottom: 12 }}>名前を変更</div>
              <label htmlFor="modal-name" style={{ fontSize: 13, fontWeight: 700, display: "block", marginBottom: 6 }}>
                編成名
              </label>
              <input
                id="modal-name"
                defaultValue="編成A"
                style={{
                  width: "100%",
                  minHeight: 48,
                  padding: "12px 14px",
                  border: "1.5px solid #b8b8b8",
                  borderRadius: 4,
                  fontSize: 16,
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                }}
              />
              <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 18 }}>
                <button type="button" style={cancelButton}>キャンセル</button>
                <button type="button" style={primaryButton}>保存する</button>
              </div>
            </div>
          </StateItem>
          <StateItem label="モバイル" note="左右20pxの余白を残し、ボタンは縦積みでもよい。画面いっぱいに貼り付けない。">
            <div style={{ width: 260, border: "1px solid #e3e3e3", borderRadius: 20, padding: 14, background: "#f7f9fc" }}>
              <div style={{ ...dialogBox, padding: 18 }}>
                <div style={{ fontWeight: 900, marginBottom: 6 }}>削除しますか？</div>
                <div style={{ fontSize: 13, color: "#444", marginBottom: 14 }}>この操作は取り消せません。</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <button type="button" style={{ ...dangerButton, width: "100%" }}>削除する</button>
                  <button type="button" style={{ ...cancelButton, width: "100%" }}>キャンセル</button>
                </div>
              </div>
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
            "削除など取り消せない操作の確認",
            "一覧を離れずに見せる短い詳細",
            "その場で完結する小さな入力（2項目まで）",
          ]}
          avoidNotes={[
            "長文の閲覧はページ遷移にする",
            "単なる完了報告は通知で済ませる",
            "多段階の手続きをモーダルの中で進めない",
          ]}
        />
      </DetailSection>

      <DetailSection title="相性">
        <Compatibility
          entry={entry}
          note="ダッシュボード型の削除・編集確認と合う。グラス方向では背景のぼかしを強めてもよいが、本文のコントラストはモーダル側の面で確保する。"
        />
      </DetailSection>

      <DetailSection title="Do / Don't">
        <DoDont
          dos={[
            "閉じる手段を2つ以上（キャンセル・Esc・背景クリック・×）",
            "role=\"dialog\" / aria-modal / aria-labelledby を付ける",
            "開いたらモーダル内へ、閉じたら開いた要素へフォーカスを戻す",
            "対象名と結果を文で明記し、確定文言は行動そのものにする",
          ]}
          donts={[
            ...entry.donts,
            "初期フォーカスを危険な確定ボタンに置かない",
            "処理中に閉じられて結果が分からなくならないようにする",
            "背景スクロールを止め忘れない",
            "確認のたびにモーダルを出し、慣れで読まれなくしない",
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
