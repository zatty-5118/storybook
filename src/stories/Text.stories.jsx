import React from "react";
import { Text } from "../components/Text/Text.jsx";

const col = { display: "flex", flexDirection: "column", gap: "16px", maxWidth: 640 };

export default {
  title: "Components/Typography/Text",
  component: Text,
  tags: ["autodocs"],
  args: { children: "柔らかい土台に、はっきりした主役。" },
  parameters: {
    docs: {
      description: {
        component:
          "すべての文字はこの部品を通します。variant が大きさと太さを決め、as がHTMLタグを決めるので、見た目と見出し順序を別々に保てます。 [Figmaで見る](https://www.figma.com/design/RDrc5ZhgHVl8TnO6Q6fnXs/zatty-Design-System?node-id=2-209)",
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={col}>
      <Text variant="display">Display</Text>
      <Text variant="heading1">Heading 1</Text>
      <Text variant="heading2">Heading 2</Text>
      <Text variant="heading3">Heading 3</Text>
      <Text variant="body">Body。本文は行間1.8で、長文でも読みやすくします。</Text>
      <Text variant="body-sm">Body small。補足や一覧の説明に使います。</Text>
      <Text variant="label">LABEL</Text>
      <Text variant="caption">Caption。日付や注釈に使います。</Text>
    </div>
  ),
};
export const Tones = {
  render: () => (
    <div style={col}>
      <Text tone="primary">primary</Text>
      <Text tone="secondary">secondary</Text>
      <Text tone="accent">accent</Text>
      <Text tone="danger">danger</Text>
    </div>
  ),
};
export const Article = {
  render: () => (
    <div style={col}>
      <Text variant="label" tone="accent">FRONTEND</Text>
      <Text variant="heading1">デザインシステムを作り直す</Text>
      <Text variant="caption" tone="secondary">2026年12月21日</Text>
      <Text variant="body">
        トークンを原始値・意味・テーマの3層に分け、部品は意味の層だけを参照します。
        テーマを切り替えても、部品の使い方は変わりません。
      </Text>
    </div>
  ),
};
