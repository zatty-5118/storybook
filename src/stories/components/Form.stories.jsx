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

const entry = findType("form-type");

export default { title: "Components/フォーム" };

const label = { fontSize: 13, fontWeight: 700, display: "block", marginBottom: 6 };
const hint = { fontSize: 12, color: "#595959", marginTop: 6 };
const input = {
  width: "100%",
  minHeight: 48,
  padding: "12px 14px",
  border: "1.5px solid #b8b8b8",
  borderRadius: 4,
  fontSize: 16,
  fontFamily: "inherit",
  background: "#fff",
  color: "#1a1a1a",
  boxSizing: "border-box",
};
const field = { width: "100%", maxWidth: 300 };

const jsxCode = `export function TextField({ id, label, hint, error, ...rest }) {
  const hintId = hint ? \`\${id}-hint\` : undefined;
  const errorId = error ? \`\${id}-error\` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        aria-describedby={describedBy}
        aria-invalid={error ? true : undefined}
        {...rest}
      />
      {hint ? <p id={hintId} className="field-hint">{hint}</p> : null}
      {error ? (
        <p id={errorId} className="field-error" role="alert">{error}</p>
      ) : null}
    </div>
  );
}

// 使い方
<TextField
  id="email"
  label="メールアドレス"
  type="email"
  autoComplete="email"
  placeholder="you@example.com"
  hint="ログインに使います"
  error={errors.email}
/>`;

const cssCode = `.field label {
  display: block;
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 700;
}
.field input,
.field select,
.field textarea {
  width: 100%;
  min-height: 48px;
  padding: 12px 14px;
  border: 1.5px solid #b8b8b8;
  border-radius: 4px; /* フォーム部品の角丸は全テーマ共通4px */
  font-size: 16px; /* iOSの自動ズームを避ける */
  background: #fff;
  box-sizing: border-box;
}
.field input:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 1px;
  border-color: #2563eb;
}
.field input[aria-invalid="true"] { border-color: #d92d20; }
.field-hint { margin: 6px 0 0; font-size: 12px; color: #595959; }
.field-error { margin: 6px 0 0; font-size: 13px; color: #b42318; font-weight: 700; }
.field input:disabled { background: #f0f0f0; color: #8a8a8a; cursor: not-allowed; }
.field input[readonly] { background: #f7f7f7; }`;

function InteractiveForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const error = submitted && !email.includes("@") ? "メールアドレスの形式で入力してください" : "";
  return (
    <form
      style={{ ...field, maxWidth: 360 }}
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
      noValidate
    >
      <label htmlFor="demo-email" style={label}>メールアドレス</label>
      <input
        id="demo-email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        aria-describedby={error ? "demo-email-error" : "demo-email-hint"}
        aria-invalid={error ? true : undefined}
        style={{ ...input, borderColor: error ? "#d92d20" : "#b8b8b8" }}
      />
      {error ? (
        <p id="demo-email-error" role="alert" style={{ ...hint, color: "#b42318", fontWeight: 700, fontSize: 13 }}>
          {error}
        </p>
      ) : (
        <p id="demo-email-hint" style={hint}>ログインに使います。空のまま送信するとエラー表示を確認できます。</p>
      )}
      {submitted && !error ? (
        <p style={{ ...hint, color: "#177245", fontWeight: 700, fontSize: 13 }}>入力形式は正しいです。</p>
      ) : null}
      <button
        type="submit"
        style={{
          marginTop: 14,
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
        送信する
      </button>
    </form>
  );
}

export const 詳細 = {
  render: () => (
    <DetailPage>
      <EntryHeader entry={entry} />

      <DetailSection
        title="実際に触れる見本"
        description="ラベルは常時表示、入力例はプレースホルダー、補足はヒント、エラーは項目の直下に原因と直し方を書く。入力16pxでモバイルの自動ズームを避ける。"
      >
        <InteractiveForm />
      </DetailSection>

      <DetailSection
        title="状態一覧"
        description="focus は見本用に固定表示している。エラーは色だけでなく文と aria-invalid / role='alert' で伝える。"
      >
        <StateGrid>
          <StateItem label="default" note="ラベル＋入力欄＋ヒントの3点セット。">
            <div style={field}>
              <label htmlFor="state-default" style={label}>お名前</label>
              <input id="state-default" style={input} placeholder="山田 太郎" autoComplete="name" />
              <p style={hint}>表示名として使います</p>
            </div>
          </StateItem>
          <StateItem label="focus" note="枠を主色にし、輪郭を1px離して描く。消さない。">
            <div style={field}>
              <label htmlFor="state-focus" style={label}>お名前</label>
              <input
                id="state-focus"
                style={{ ...input, borderColor: "#2563eb", outline: "3px solid #93c5fd", outlineOffset: 1 }}
                defaultValue="山田 太郎"
              />
            </div>
          </StateItem>
          <StateItem label="error" note="赤枠＋直下の文で原因と直し方。入力値は消さない。">
            <div style={field}>
              <label htmlFor="state-error" style={label}>メールアドレス</label>
              <input
                id="state-error"
                style={{ ...input, borderColor: "#d92d20" }}
                defaultValue="you.example.com"
                aria-invalid="true"
                aria-describedby="state-error-message"
              />
              <p id="state-error-message" style={{ ...hint, color: "#b42318", fontWeight: 700, fontSize: 13 }}>
                「@」を含む形式で入力してください
              </p>
            </div>
          </StateItem>
          <StateItem label="disabled" note="操作できない理由が近くで分かる時だけ使う。">
            <div style={field}>
              <label htmlFor="state-disabled" style={label}>クーポンコード</label>
              <input id="state-disabled" style={{ ...input, background: "#f0f0f0", color: "#8a8a8a" }} disabled placeholder="キャンペーン期間外です" />
            </div>
          </StateItem>
          <StateItem label="readonly" note="値は読めてコピーできる。disabled と使い分ける。">
            <div style={field}>
              <label htmlFor="state-readonly" style={label}>会員ID</label>
              <input id="state-readonly" style={{ ...input, background: "#f7f7f7" }} readOnly defaultValue="zatty-5118" />
            </div>
          </StateItem>
          <StateItem label="select / checkbox" note="選択肢が5つ以下ならラジオやチェックを並べる方が速い。">
            <div style={field}>
              <label htmlFor="state-select" style={label}>カテゴリ</label>
              <select id="state-select" style={input} defaultValue="frontend">
                <option value="travel">旅行</option>
                <option value="frontend">フロントエンド</option>
                <option value="diary">日記</option>
                <option value="hobby">趣味</option>
              </select>
              <label style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 12, fontSize: 14, minHeight: 44 }}>
                <input type="checkbox" style={{ width: 20, height: 20 }} />
                お知らせを受け取る
              </label>
            </div>
          </StateItem>
          <StateItem label="submitting（送信中）" note="送信ボタン側で loading を出し、二重送信を止める。入力欄は触れなくしない方がよい場合もある。">
            <button
              type="button"
              disabled
              aria-busy="true"
              style={{
                minHeight: 44,
                padding: "10px 24px",
                borderRadius: 999,
                border: "none",
                background: "#2563eb",
                color: "#fff",
                fontWeight: 700,
                fontFamily: "inherit",
                opacity: 0.85,
                cursor: "wait",
              }}
            >
              送信中…
            </button>
          </StateItem>
          <StateItem label="必須の示し方" note="「必須」と文字で書く。色や記号だけにしない。任意が多い時は任意側に印を付ける。">
            <div style={field}>
              <label htmlFor="state-required" style={label}>
                パスワード{" "}
                <span style={{ color: "#b42318", fontSize: 12 }}>必須</span>
              </label>
              <input id="state-required" type="password" style={input} autoComplete="new-password" aria-required="true" />
              <p style={hint}>8文字以上、英数字を含めてください</p>
            </div>
          </StateItem>
        </StateGrid>
      </DetailSection>

      <DetailSection
        title="トークン"
        description="角丸4pxはテーマが変わっても固定。伸ばした時の形が崩れないため、ボタンやカードの角丸とは分けて管理する。"
      >
        <TokenTable tokens={entry.tokens} />
      </DetailSection>

      <DetailSection title="使う場面 / 使わない場面">
        <UseAvoid
          entry={entry}
          useNotes={[
            "登録・申し込み・問い合わせ・検索",
            "設定の変更（保存ボタンとセットで）",
            "項目が多い時は1画面1質問に分ける",
          ]}
          avoidNotes={[
            "閲覧中心のページに検索以外の入力を置かない",
            "選択肢が2〜3個ならボタンやタブで済ませる",
            "聞かなくて済む情報（自動取得できるもの）を聞かない",
          ]}
        />
      </DetailSection>

      <DetailSection title="相性">
        <Compatibility
          entry={entry}
          note="ダッシュボード型の設定画面と合う。デジタル庁・GOV.UK の作法（ラベル常時表示、エラーは直し方まで）を下限として借りる。"
        />
      </DetailSection>

      <DetailSection title="Do / Don't">
        <DoDont
          dos={[
            "ラベルは常時表示し、htmlFor / id で結び付ける",
            "エラーは項目の直下に原因と直し方を平易な言葉で書く",
            "入力16px・最小高さ48px、autoComplete を付ける",
            "送信後はエラー項目へフォーカスを移す",
          ]}
          donts={[
            ...entry.donts,
            "エラーを画面上部だけにまとめない",
            "エラーで入力値を消さない",
            "入力途中で勝手に遷移・送信しない",
            "必須を色や「*」だけで示さない",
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
