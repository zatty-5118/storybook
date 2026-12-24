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

## トークンの優先順位（合成時の矛盾解消）

型を組み合わせると同じ意味の値がぶつかることがあります。合成時に次の規則で1つの値へ解決し、
DESIGN.mdには解決済みの値だけを書き出します。

- Guidelinesの制約は下限。最小文字サイズ・コントラスト・タッチ領域は厳しい方の値を採用し、下回らない
- 部品固有の値はComponentsが優先。例：ボタンの角丸は `components.button.radius` だけを書き出し、
  Directionの汎用値 `rounded.button` は出さない
- 行間と文字サイズはTypographyが優先。ただしGuidelinesの下限は下回らない。
  行間は `typography.lineHeight`、最小サイズは `constraints.minFontSize` の1か所だけに書く
- 色はColorがDirectionより優先され、部品の高さはタッチ領域の下限まで引き上げられる

Typographyの型は見出しのサイズ階段（h1/h2/h3・モバイルh1）、Colorの型は境界色と
ホバー／押下の状態色、Layoutの型はブレークポイントとモバイル時の余白・配置を持ちます。

## 使い方

```bash
npm run storybook
```

Catalog/Composerで型を選び、生成されたDESIGN.mdをコピーしてAIに渡してください。

## 構成

- `src/catalog/types.js` — 型のデータ（作例・用途・相性・DESIGN.md断片・禁止事項）
- `src/catalog/composeDesignMd.js` — 選んだ型を合成してDESIGN.mdを生成
- `src/stories/` — Introduction、Composer、各カテゴリの作例ページ
