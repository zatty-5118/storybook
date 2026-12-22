import React, { useState } from "react";
import { Container } from "../components/Container/Container.jsx";
import { Text } from "../components/Text/Text.jsx";
import { Chip } from "../components/Chip/Chip.jsx";
import { Badge } from "../components/Badge/Badge.jsx";
import { Button } from "../components/Button/Button.jsx";
import { Breadcrumb } from "../components/Breadcrumb/Breadcrumb.jsx";
import { Pagination } from "../components/Pagination/Pagination.jsx";
import { Divider } from "../components/Divider/Divider.jsx";
import { WorkCard } from "../patterns/WorkCard/WorkCard.jsx";
import { BottomMenu } from "../patterns/BottomMenu/BottomMenu.jsx";
import { ArticleCard } from "../patterns/ArticleCard/ArticleCard.jsx";
import { CategoryNav } from "../patterns/CategoryNav/CategoryNav.jsx";
import { SearchBox } from "../patterns/SearchBox/SearchBox.jsx";
import { TableOfContents } from "../patterns/TableOfContents/TableOfContents.jsx";
import { CodeBlock } from "../patterns/CodeBlock/CodeBlock.jsx";
import { SiteFooter } from "../patterns/SiteFooter/SiteFooter.jsx";

export default {
  title: "Patterns/PageSamples",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "ページ見本です。portfolioのWorks一覧とblogの記事ページを、部品とPatternsとトークンだけで実サイトの骨格に寄せて組んでいます。背景の線文字・奥行きの演出・ページ遷移（portfolio）、キービジュアル画像や円形MENU（blog）のようなサイト固有の演出はシステム外として持ち込んでいません。組めない場所が出たら、部品の不足として記録します。",
      },
    },
  },
};

const works = [
  { number: "W.01", category: "Webアプリ", title: "原神管理アプリ", description: "育成・編成・DPS・シアター・交換コードを管理するアプリです。", tags: ["Next.js", "React", "SCSS"] },
  { number: "W.02", category: "ブログ", title: "zatty's Blog", description: "旅と仕事と風を軸にした、緑ベースのブログです。", tags: ["Astro", "microCMS"] },
  { number: "W.03", category: "デザイン", title: "zatty Design System", description: "portfolioとblogで使う部品とトークンの管理場所です。", tags: ["Storybook", "React"] },
  { number: "W.07", category: "ゲーム", title: "原神 カードデュエル", description: "七聖召喚風のカードゲームで、CPUと対戦できます。", tags: ["Next.js", "SCSS"] },
];

/* Theme tokens are scoped to :root in the token files, so the sample
   remaps the semantic variables on its own root to look like the site
   regardless of the Storybook toolbar theme. Values come from tokens. */
const portfolioVars = {
  "--zds-color-bg": "var(--zds-neutral-950)",
  "--zds-color-surface": "var(--zds-neutral-900)",
  "--zds-color-surface-soft": "var(--zds-neutral-800)",
  "--zds-color-surface-raised": "var(--zds-neutral-800)",
  "--zds-color-text-primary": "var(--zds-white)",
  "--zds-color-text-secondary": "var(--zds-neutral-300)",
  "--zds-color-border": "var(--zds-neutral-800)",
  "--zds-color-border-strong": "var(--zds-neutral-700)",
  "--zds-color-accent": "var(--zds-sky-400)",
  "--zds-color-accent-soft": "var(--zds-sky-950)",
  "--zds-color-action-primary": "var(--zds-sky-600)",
  "--zds-color-action-primary-hover": "var(--zds-sky-500)",
  "--zds-radius-control": "var(--zds-radius-full)",
  "--zds-radius-card": "var(--zds-radius-xl)",
  "--zds-shadow-card": "var(--zds-shadow-md)",
  "--zds-shadow-raised": "var(--zds-shadow-lg)",
};

function PortfolioWorksStory() {
  const [menu, setMenu] = useState("works");
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? works : works.filter((work) => work.category === filter);
  return (
    <div
      data-theme="portfolio"
      style={{
        ...portfolioVars,
        background:
          "radial-gradient(120% 90% at 85% -10%, color-mix(in srgb, var(--zds-sky-600) 32%, transparent), transparent 55%), linear-gradient(180deg, var(--zds-neutral-950), color-mix(in srgb, var(--zds-blue-950) 72%, var(--zds-neutral-950)))",
        color: "var(--zds-color-text-primary)",
        fontFamily: "var(--zds-font-family-base)",
        minHeight: "100vh",
        paddingBottom: 140,
      }}
    >
      <Container size="lg">
        <div style={{ paddingTop: 96, display: "flex", flexDirection: "column", gap: 40 }}>
          <header style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <span
              style={{
                fontFamily: "var(--zds-font-family-display)",
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.32em",
                color: "var(--zds-color-accent)",
              }}
            >
              PORTFOLIO
            </span>
            <h1
              style={{
                margin: 0,
                fontFamily: "var(--zds-font-family-display)",
                fontSize: "clamp(56px, 10vw, 112px)",
                fontWeight: 900,
                lineHeight: 1,
                letterSpacing: "0.01em",
              }}
            >
              WORKS
            </h1>
            <Text variant="body" tone="secondary">
              制作物・全{works.length}件。これまで作ってきたものの一覧です。
            </Text>
          </header>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["all", "Webアプリ", "ブログ", "デザイン", "ゲーム"].map((category) => (
              <Chip key={category} selected={filter === category} onClick={() => setFilter(category)}>
                {category === "all" ? "すべて" : category}
              </Chip>
            ))}
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
              gap: 32,
            }}
          >
            {shown.map((work) => (
              <WorkCard key={work.number} {...work} href="https://zatty-5118.github.io/portfolio/" />
            ))}
          </div>
          <SiteFooter logo="zatty" description="フロントエンドの制作物と実験の記録。" copyright="© zatty" />
        </div>
      </Container>
      <BottomMenu
        items={[
          { id: "top", label: "TOP" },
          { id: "works", label: "WORKS" },
          { id: "profile", label: "PROFILE" },
          { id: "skills", label: "SKILLS" },
          { id: "news", label: "NEWS" },
        ]}
        currentId={menu}
        onSelect={setMenu}
      />
    </div>
  );
}

const blogVars = {
  "--zds-color-bg": "#f6f8f2",
  "--zds-color-surface": "var(--zds-white)",
  "--zds-color-surface-soft": "var(--zds-sage-50)",
  "--zds-color-surface-raised": "var(--zds-white)",
  "--zds-color-text-primary": "#173028",
  "--zds-color-text-secondary": "#3d5a4e",
  "--zds-color-border": "var(--zds-sage-200)",
  "--zds-color-border-strong": "var(--zds-sage-300)",
  "--zds-color-accent": "var(--zds-sage-600)",
  "--zds-color-accent-soft": "#dcebe0",
  "--zds-color-action-primary": "var(--zds-sage-800)",
  "--zds-color-action-primary-hover": "var(--zds-sage-900)",
  "--zds-radius-control": "var(--zds-radius-md)",
  "--zds-radius-card": "var(--zds-radius-lg)",
  "--zds-shadow-card": "var(--zds-shadow-none)",
  "--zds-shadow-raised": "var(--zds-shadow-sm)",
};

function SpeechHeading({ children }) {
  return (
    <div style={{ position: "relative", marginTop: 16 }}>
      <h2
        style={{
          margin: 0,
          display: "inline-block",
          padding: "12px 20px",
          borderRadius: 16,
          background: "var(--zds-color-accent-soft)",
          color: "var(--zds-color-text-primary)",
          fontSize: 22,
          fontWeight: 800,
          lineHeight: 1.4,
        }}
      >
        {children}
      </h2>
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 28,
          bottom: -7,
          width: 16,
          height: 16,
          background: "var(--zds-color-accent-soft)",
          transform: "rotate(45deg)",
          borderRadius: 3,
        }}
      />
    </div>
  );
}

function BlogArticleStory() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  return (
    <div
      data-theme="blog"
      style={{
        ...blogVars,
        background: "var(--zds-color-bg)",
        color: "var(--zds-color-text-primary)",
        fontFamily: "var(--zds-font-family-base)",
        minHeight: "100vh",
      }}
    >
      <header
        style={{
          background: "var(--zds-sage-800)",
          color: "var(--zds-white)",
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
          flexWrap: "wrap",
        }}
      >
        <span style={{ fontFamily: "var(--zds-font-family-display)", fontWeight: 900, fontSize: 20 }}>
          zatty&apos;s Blog
        </span>
        <nav aria-label="ブログ" style={{ display: "flex", gap: 20, fontSize: 14, fontWeight: 700 }}>
          <span>トップ</span>
          <span>記事一覧</span>
          <span>カテゴリー</span>
        </nav>
      </header>
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "32px 16px 72px" }}>
        <article
          style={{
            background: "var(--zds-color-surface)",
            borderRadius: "var(--zds-radius-card)",
            padding: "clamp(24px, 5vw, 48px)",
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <Breadcrumb
            items={[
              { label: "トップ", href: "https://zatty-5118.github.io/blog/" },
              { label: "記事一覧", href: "https://zatty-5118.github.io/blog/" },
              { label: "デザインシステムを作り直す" },
            ]}
          />
          <div
            aria-hidden="true"
            style={{
              aspectRatio: "16 / 9",
              borderRadius: "var(--zds-radius-card)",
              background:
                "linear-gradient(135deg, var(--zds-sage-300), var(--zds-color-accent-soft) 55%, var(--zds-sage-100))",
            }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <Badge tone="accent">フロントエンド</Badge>
            <Text variant="body-sm" tone="secondary" as="span">
              2026年12月22日
            </Text>
          </div>
          <Text variant="heading1">デザインシステムを作り直す</Text>
          <TableOfContents
            items={[
              { id: "tokens", label: "トークンの3分類", level: 2 },
              { id: "components", label: "部品の見せ方", level: 2 },
              { id: "override", label: "上書きルール", level: 2 },
            ]}
          />
          <SpeechHeading>トークンの3分類</SpeechHeading>
          <Text variant="body">
            色をキーカラー、プリミティブカラー、セマンティックカラーに分け、部品はセマンティックカラーだけを使う形にしました。
            見た目はテーマで変わっても、使い方は変わりません。
          </Text>
          <SpeechHeading>部品の見せ方</SpeechHeading>
          <Text variant="body">
            各コンポーネントは、役割と使い方、DoとDon&apos;t、ReactのコードとCSSのコードまで、見れば全てが分かる形にしています。
          </Text>
          <CodeBlock code={'<Button variant="secondary">詳しくはこちら</Button>'} language="jsx" />
          <Divider />
          <SearchBox value={query} onChange={setQuery} />
          <CategoryNav
            categories={[
              { id: "all", label: "すべて", count: 16 },
              { id: "travel", label: "旅行", count: 6 },
              { id: "frontend", label: "フロントエンド", count: 7 },
              { id: "diary", label: "日記", count: 3 },
            ]}
            active={category}
            onChange={setCategory}
          />
          <ArticleCard
            href="https://zatty-5118.github.io/blog/"
            date="2026年12月21日"
            category="旅行"
            title="ハワイ旅行記② ハレイワでガーリックシュリンプ！"
            excerpt="アラモアナでお買い物も満喫しました。"
            tags={["旅行", "ハワイ"]}
          />
          <Pagination page={page} totalPages={5} onPageChange={setPage} />
          <div>
            <Button variant="secondary" href="https://zatty-5118.github.io/blog/">
              記事一覧へ戻る
            </Button>
          </div>
        </article>
        <div style={{ marginTop: 32 }}>
          <SiteFooter logo="zatty's Blog" description="旅と日常の記録。" copyright="© zatty" />
        </div>
      </div>
    </div>
  );
}

export const PortfolioWorks = { render: () => <PortfolioWorksStory /> };
export const BlogArticle = { render: () => <BlogArticleStory /> };
