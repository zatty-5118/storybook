import React from "react";
import { ArticleCard } from "../patterns/ArticleCard/ArticleCard.jsx";

export default {
  title: "Patterns/Blog/ArticleCard",
  component: ArticleCard,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "記事カードです。全体がリンクになります。" } } },
};

export const List = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 640 }}>
      <ArticleCard href="https://zatty-5118.github.io/blog/" date="2026年12月21日" category="React" title="デザインシステムを作り直す" excerpt="トークンを3層に分け、部品を29件そろえるまでの記録です。" tags={["Storybook", "デザインシステム"]} />
      <ArticleCard href="https://zatty-5118.github.io/blog/" date="2026年12月18日" category="CSS" title="SCSS Modulesの整理" excerpt="命名とファイル分割の見直しについて書きました。" tags={["Sass"]} />
    </div>
  ),
};
