import React from "react";
import { Link } from "../components/Link/Link.jsx";

const col = { display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" };

export default {
  title: "Components/Actions/Link",
  component: Link,
  tags: ["autodocs"],
  args: { href: "https://zatty-5118.github.io/portfolio/", children: "ポートフォリオを見る" },
  parameters: {
    docs: {
      description: {
        component:
          "文中や一覧の移動に使います。画面で最も重要な行動は Button を使ってください。external で新しいタブ＋アイコンになります。 [Figmaで見る](https://www.figma.com/design/RDrc5ZhgHVl8TnO6Q6fnXs/zatty-Design-System?node-id=2-199)",
      },
    },
  },
};

export const Default = {};
export const Variants = {
  render: (args) => (
    <div style={col}>
      <Link {...args} variant="default">default</Link>
      <Link {...args} variant="subtle">subtle</Link>
      <Link {...args} variant="nav">nav</Link>
    </div>
  ),
};
export const External = { args: { external: true, children: "GitHubを開く", href: "https://github.com/zatty-5118" } };
export const InText = {
  render: () => (
    <p style={{ maxWidth: 480, lineHeight: 1.8 }}>
      作品の一覧は<Link href="https://zatty-5118.github.io/portfolio/">ポートフォリオ</Link>に、
      記事は<Link href="https://zatty-5118.github.io/blog/">ブログ</Link>にまとめています。
    </p>
  ),
};
