# zatty Design System

zattyのサイト群（portfolio / blog）で使うデザインシステムです。
見た目はサイトごとに変わっても、部品の名前・状態・使い方は揃えます。

公開Storybook: https://zatty-5118.github.io/storybook/

## デザイン原則

1. **柔らかい土台に、はっきりした主役**
2. **主役を大きく、脇役は気配で**
3. **動きは主役級の場面に集中させる**
4. **見た目は変わっても、使い方は変わらない**

背景の常時アニメーションや画面いっぱいの線文字のような演出は、原則の対象外として
「サイト固有の演出」に置きます。例外は例外と分かる形で記録し、部品やトークンへ持ち込みません。

## 構成

```text
src/
  tokens/       デザイントークン（原始値 → 意味 → テーマ）
  foundations/  Foundationsのドキュメント（Color / Typography / Spacing / Radius / Shadow / Motion / Breakpoints / Icon）
  components/   既存コンポーネント（移行中）
  stories/      既存コンポーネントのStory（移行中）
```

## トークン

部品は意味の層だけを参照します。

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

利用側ではトークンのCSSを読み込みます。

```js
import "zatty-design-system/tokens.css";
```

## 開発

```bash
npm ci
npm run storybook        # 開発サーバー（port 6006）
npm run build-storybook  # 静的ビルド（storybook-static/）
```

技術構成は Vite × React × Storybook 9、JSX + SCSS Modules です。

## 状態

- 名前・デザイン原則・トークン・Foundations: 決定済み、実装済み
- 既存コンポーネント（Button / Color / Footer / Header / Modal / Text）: 旧デザインのまま移行待ち
