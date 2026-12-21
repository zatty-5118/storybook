import React from "react";
import { Card } from "../components/Card/Card.jsx";
import { Chip } from "../components/Chip/Chip.jsx";
import { Text } from "../components/Text/Text.jsx";

const grid = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px", maxWidth: 760 };
const col = { display: "flex", flexDirection: "column", gap: "8px" };

export default {
  title: "Components/Display/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "面の入れ物です。href を付けると全体がリンクになり、hoverで少し浮きます。中身の組み立てはPatterns側の仕事です。",
      },
    },
  },
};

export const Default = {
  render: () => (
    <div style={{ maxWidth: 360 }}>
      <Card>
        <div style={col}>
          <Text variant="heading3">カードの見出し</Text>
          <Text variant="body-sm" tone="secondary">説明文が入ります。角丸と影はテーマが決めます。</Text>
        </div>
      </Card>
    </div>
  ),
};
export const Variants = {
  render: () => (
    <div style={grid}>
      <Card variant="surface"><Text variant="label">surface</Text></Card>
      <Card variant="soft"><Text variant="label">soft</Text></Card>
      <Card variant="outline"><Text variant="label">outline</Text></Card>
    </div>
  ),
};
export const AsLink = {
  render: () => (
    <div style={grid}>
      <Card href="https://zatty-5118.github.io/portfolio/">
        <div style={col}>
          <Chip size="sm">Webサイト</Chip>
          <Text variant="heading3">zatty's Portfolio</Text>
          <Text variant="body-sm" tone="secondary">作品とスキルをまとめたポートフォリオです。</Text>
        </div>
      </Card>
      <Card href="https://zatty-5118.github.io/blog/">
        <div style={col}>
          <Chip size="sm">ブログ</Chip>
          <Text variant="heading3">zatty's Blog</Text>
          <Text variant="body-sm" tone="secondary">フロントエンドの学習記録です。</Text>
        </div>
      </Card>
    </div>
  ),
};
