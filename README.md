# zatty Design System

zattyのサイト群（portfolio / blog）で使うデザインシステムです。
見た目はサイトごとに変わっても、部品の名前・状態・使い方は揃えます。

公開Storybook: https://zatty-5118.github.io/storybook/

## デザイン原則

1. **柔らかい土台に、はっきりした主役** — 背景や面は淡く柔らかく、形には丸みを持たせます。その上で、主役の色・文字・写真は遠慮なく強く出します。
2. **主役を大きく、脇役は気配で** — 作品・写真・本文は大きく置き、メニューや枠やラベルは引かせます。情報の詰め込みでリッチに見せません。
3. **動きは主役級の場面に集中させる** — ページ遷移やモーダルの開閉など、場面が切り替わる瞬間に動きを使います。ホバーは触れる場所だけ。`prefers-reduced-motion` では止めます。
4. **見た目は変わっても、使い方は変わらない** — テーマが変われば色も形もフォントも変わって構いません。部品の名前、状態の考え方、フォーカスやキーボード操作、余白や文字サイズの刻み方は揃えます。

背景の常時アニメーションや画面いっぱいの線文字のような演出は、原則の対象外として
「サイト固有の演出」に置きます。例外は例外と分かる形で記録し、部品やトークンへ持ち込みません。

## 構成

```text
src/
  tokens/       デザイントークン（原始値 → 意味 → テーマ）
  foundations/  Foundationsのドキュメント（8ページ）
  components/   コンポーネント（30件）
  patterns/     サイト固有パターン（12件）
  stories/      Storyとドキュメント
  index.js      入口（全コンポーネントとパターンのexport）
```

Storybookは Introduction / Foundations / Components / Patterns の4層です。

## トークン

トークンは3層です。部品は意味の層だけを参照します。

- 原始値: `--zds-blue-600`、`--zds-space-4` など。部品から直接使わない
- 意味: `--zds-color-action-primary`、`--zds-color-text-secondary` など。部品はこの層だけ参照する
- テーマ: 意味トークンの参照先を切り替える

```css
.button {
  background: var(--zds-color-action-primary);
  color: var(--zds-color-on-action-primary);
  border-radius: var(--zds-radius-control);
}
```

テーマは `html` 要素の属性で切り替えます。

```html
<html data-theme="portfolio" data-mode="light" data-accent="works">
<html data-theme="blog" data-mode="dark">
```

- `data-theme`: `portfolio` / `blog`
- `data-mode`: `light` / `dark`
- `data-accent`: `works` / `profile` / `skills` / `numbers` / `news`（portfolioのみ）

文字を載せる面はコントラスト比4.5:1以上になる段を使います。
余白は4px刻み、文字サイズは12 / 14 / 16 / 18 / 20 / 24 / 32 / 40 / 56px、
ブレークポイントは768 / 992 / 1200 / 1400pxです。詳細はFoundationsを参照してください。

## コンポーネント（30件）

| 分類 | 部品 |
| --- | --- |
| Actions | Button / IconButton / Link |
| Typography | Text |
| Inputs | FormField / Input / Textarea / Select / Checkbox / Radio / Switch |
| Display | Chip / Badge / Card / Avatar / Divider / Skeleton / Table |
| Feedback | Alert / Toast / Progress / Spinner |
| Navigation | Tabs / Pagination / Breadcrumb / Accordion |
| Overlay | Dialog / Tooltip / Dropdown |
| Layout | Container |

各部品のAPI・使い分け・Do / Don'tはStorybookのドキュメントにあります。
共通の約束は次の通りです。

- 色・角丸・影・フォントはテーマが決める。部品側に色の分岐を書かない
- サイズは sm 36px / md 44px / lg 52px（mdがタップ領域の基準）
- フォーム部品（Input / Textarea / Select / Checkbox）の角丸は全テーマ共通で4px（`--zds-radius-field`）。伸縮しても形が崩れないため
- `disabled` と `loading` は実際に効かせる。見た目だけの状態を作らない
- focus-visibleの輪郭、キーボード操作、`prefers-reduced-motion` 対応を必須とする
- アイコンだけの部品は読み上げ名（`label`）を必須とする

Carousel / DatePicker / Chartは作りません。使用頻度が低く、
必要な時はライブラリかサイト固有の実装で足りるためです。

## パターン（12件）

部品とトークンの組み合わせで作る、サイト固有の型です。

- 共通: SiteHeader / SiteFooter / ThemeToggle / EmptyState
- portfolio: WorkCard / WorkModal / SkillItem / NumberCard
- blog: ArticleCard / TableOfContents / CodeBlock / CategoryNav

## 使い方

パッケージは未公開（`private: true`）です。利用側ではこのリポジトリを参照し、
トークンのCSSと部品を読み込みます。

```js
import "zatty-design-system/tokens.css";
import { Button, Card, Text } from "zatty-design-system";
```

```jsx
<Card>
  <Text variant="heading3">見出し</Text>
  <Button variant="primary">詳しくはこちら</Button>
</Card>
```

## 開発

```bash
npm ci
npm run storybook        # 開発サーバー（port 6006）
npm run build-storybook  # 静的ビルド（storybook-static/）
npm run lint             # ESLint
```

技術構成は Vite × React × Storybook 9、JSX + SCSS Modules です。
mainへのpushでGitHub ActionsがGitHub Pagesへデプロイします。
一部のStoryにはplay関数による操作テストがあります。

## 状態

- 名前・デザイン原則・トークン・Foundations: 決定済み、実装済み
- コンポーネント30件・パターン12件: 実装済み、Storyとドキュメント付き
- 旧コンポーネント（Color / Modal / Header / Footer）: 整理済み（削除）
- lint: エラーなし
- 次の段階: portfolio / blogでの実使用
