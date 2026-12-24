# zatty Design System

AI（Museなど）にサイトをデザインさせる時の**デザインカタログ**です。

型（Guidelines / Direction / Layout / Color / Typography / Motion / Components の7分類）を選んで組み合わせると、
1枚の `DESIGN.md`（Google DESIGN.md形式：人間向けの文章＋YAMLトークン）が書き出されます。
それをAIに渡せば、そのまま設計指示になります。

## 原則

Google公式 gemini-frontend-design（Apache-2.0）の判断基準を取り込んでいます。

- 視覚的な方向性を最初に決めて、最後まで貫く
- 題材の素材・環境・読者から色とレイアウトを引く。カテゴリの反射で決めない
- ベージュ＋テラコッタ、暗色＋ネオン紫みたいな逃げ道に寄せない
- 文字・比率・色・画像・動きで体験を作り、装飾のUIで誤魔化さない
- 完成前に実描画で確認する

## 使い方

```bash
npm run storybook
```

Catalog/Composerで型を選び、生成されたDESIGN.mdをコピーしてAIに渡してください。

## 構成

- `src/catalog/types.js` — 型のデータ（作例・用途・相性・DESIGN.md断片・禁止事項）
- `src/catalog/composeDesignMd.js` — 選んだ型を合成してDESIGN.mdを生成
- `src/stories/` — Introduction、Composer、各カテゴリの作例ページ
