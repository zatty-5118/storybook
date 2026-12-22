# Changelog

zatty Design System の変更履歴です。部品ごとの状態（Stable / 追加予定）は
Storybook の Design/Figma 対応表（`src/design/figmaLinks.js`）で管理します。

## v2 (unreleased) — 2026-12-22

portfolio と blog の実デザインをベースに、デジタル庁デザインシステムを土台として
Apple / Google の考え方を部分的に借りる形へ組み替えた版です（ブランチ `v2/design-system`）。

### デザイン基盤

- カラーをキーカラー / プリミティブカラー / セマンティックカラーの3分類へ組み替え
- 文字サイズを確定：本文 PC 16px / SP 14px、注釈 12px、最小 10px
  （SP 本文はデジタル庁の下限から意図的に外れる独自判断）
- フォントは両テーマ共通（Archivo + Zen Kaku Gothic New → Noto Sans JP）、
  黒のテキストは `#333`
- 余白・角丸・影・動きの階段と、上書きルール（トークン → variant/props →
  公開CSS変数 → className配置調整。内部クラス直接指定と `!important` は禁止）を確定
- トークンの JSON 書き出し（`npm run export:tokens` → `tokens.json`）と
  アクセシビリティ自動チェック（`npm run check:a11y`）を追加
- コントラスト不足を修正：ライトの `text-secondary` を neutral-800、
  `info` を blue-800 へ（どちらも 4.5:1 以上に）

### コンポーネント

- Icon コンポーネントを追加（Google Material Symbols 公式パス31種、一覧付き）。Core は31部品に
- Button：ベースの枠線を廃止。secondary を色付き枠線・塗りなしのアウトラインにし、
  旧 outline variant は削除（primary / secondary / ghost / danger の4種）
- Alert / Toast：画面上からぴょこっと出るアプリ通知風に変更。
  Toast はポータルで画面直下に出し、必ず画面上部中央から表示
- Dialog：画面中央に固定表示
- Pagination：blog の実デザインに合わせ、ピル型44px・gap 8px・
  「‹ 前へ / 次へ ›」・Archivo 数字に変更
- コンポーネントドキュメントを詳細化（プレビュー → Props → Stories →
  役割と使い方 Do/Don't → Reactコード → CSSコード → 使用トークン → Figma）

### Patterns / ページ見本

- BottomMenu（portfolio 下部中央メニュー、選択ピルが滑る）を追加
- SearchBox（blog キーワード検索、ピル型・クリアボタン付き）を追加。Patterns は14件に
- ページ見本2件を追加（portfolio Works 一覧 / blog 記事ページ）

## v1.0.0 — 2026-12-21

- zatty Design System として公開。デザイン原則4つ、3層トークン
  （原始値 → 意味 → テーマ）、Foundations 8ページを整備
- Components 30部品（Actions / Typography / Inputs / Display / Feedback /
  Navigation / Overlay / Layout）と Patterns 12件を実装
- フォーム部品の角丸を全テーマ共通 4px にし、部品の作りをリッチ化
- Figma ファイルを作成し、Storybook 内にプレビューと対応表（11/30件）を表示
- 全30部品に使い方ガイド（使う場面 / 使わない場面 / 近い部品）を追加
