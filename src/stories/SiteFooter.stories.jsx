import React from "react";
import { SiteFooter } from "../patterns/SiteFooter/SiteFooter.jsx";

export default {
  title: "Patterns/Common/SiteFooter",
  component: SiteFooter,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen", docs: { description: { component: "ロゴ・リンク列・コピーライトの共通フッターです。" } } },
};

export const Default = {
  args: {
    logo: "zatty",
    description: "フロントエンドの制作と学習記録。",
    columns: [
      { title: "SITE", items: [
        { label: "ポートフォリオ", href: "https://zatty-5118.github.io/portfolio/", external: true },
        { label: "ブログ", href: "https://zatty-5118.github.io/blog/", external: true },
      ]},
      { title: "LINKS", items: [
        { label: "GitHub", href: "https://github.com/zatty-5118", external: true },
      ]},
    ],
    copyright: "© 2026 zatty",
  },
};
