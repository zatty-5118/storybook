import React, { useState } from "react";
import { Container } from "../components/Container/Container.jsx";
import { Text } from "../components/Text/Text.jsx";
import { Chip } from "../components/Chip/Chip.jsx";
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
          "ページ見本です。portfolioのWorks一覧とblogの記事ページを、部品とPatternsだけで組めるかの証明として置いています。組めない場所が出たら、部品の不足として記録します。",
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

function PortfolioWorksStory() {
    const [menu, setMenu] = useState("works");
    const [filter, setFilter] = useState("all");
    const shown = filter === "all" ? works : works.filter((work) => work.category === filter);
    return (
      <div data-theme="portfolio" style={{ background: "var(--zds-color-bg)", minHeight: "100vh", paddingBottom: 120 }}>
        <Container size="lg">
          <div style={{ paddingTop: 48, display: "flex", flexDirection: "column", gap: 24 }}>
            <Text variant="caption" tone="secondary">制作物・全{works.length}件</Text>
            <Text variant="display">WORKS</Text>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["all", "Webアプリ", "ブログ", "デザイン", "ゲーム"].map((category) => (
                <Chip key={category} selected={filter === category} onClick={() => setFilter(category)}>
                  {category === "all" ? "すべて" : category}
                </Chip>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
              {shown.map((work) => (
                <WorkCard key={work.number} {...work} href="https://zatty-5118.github.io/portfolio/" />
              ))}
            </div>
            <SiteFooter note="© zatty" />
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


function BlogArticleStory() {
    const [category, setCategory] = useState("all");
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    return (
      <div data-theme="blog" style={{ background: "var(--zds-color-bg)", minHeight: "100vh" }}>
        <Container size="md">
          <div style={{ paddingTop: 40, paddingBottom: 64, display: "flex", flexDirection: "column", gap: 24 }}>
            <Breadcrumb
              items={[
                { label: "トップ", href: "https://zatty-5118.github.io/blog/" },
                { label: "記事一覧", href: "https://zatty-5118.github.io/blog/" },
                { label: "デザインシステムを作り直す" },
              ]}
            />
            <Text variant="display">デザインシステムを作り直す</Text>
            <Text variant="body-sm" tone="secondary">2026年12月22日 ・ フロントエンド</Text>
            <TableOfContents
              items={[
                { id: "tokens", label: "トークンの3分類", level: 2 },
                { id: "components", label: "部品の見せ方", level: 2 },
                { id: "override", label: "上書きルール", level: 2 },
              ]}
            />
            <Text variant="body">
              色をキーカラー、プリミティブカラー、セマンティックカラーに分け、部品はセマンティックカラーだけを使う形にしました。
              見た目はテーマで変わっても、使い方は変わりません。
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
              category="フロントエンド"
              title="ハワイ旅行記② ハレイワでガーリックシュリンプ！"
              excerpt="アラモアナでお買い物も満喫しました。"
              tags={["旅行", "ハワイ"]}
            />
            <Pagination page={page} totalPages={5} onPageChange={setPage} />
            <div>
              <Button variant="secondary" href="https://zatty-5118.github.io/blog/">記事一覧へ戻る</Button>
            </div>
            <SiteFooter note="© zatty" />
          </div>
        </Container>
      </div>
    );
}


export const PortfolioWorks = { render: () => <PortfolioWorksStory /> };
export const BlogArticle = { render: () => <BlogArticleStory /> };
