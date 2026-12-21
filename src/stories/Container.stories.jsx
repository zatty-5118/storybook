import React from "react";
import { Card } from "../components/Card/Card.jsx";
import { Container } from "../components/Container/Container.jsx";
import { Text } from "../components/Text/Text.jsx";

export default {
  title: "Components/Layout/Container",
  component: Container,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "ページの最大幅と左右の余白を決めます。sm 768 / md 1024 / lg 1280 / xl 1400pxです。" } },
  },
};

export const Sizes = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {["sm", "md", "lg", "xl"].map((size) => (
        <Container key={size} size={size}>
          <Card variant="soft" padding="sm">
            <Text variant="label">{size}</Text>
          </Card>
        </Container>
      ))}
    </div>
  ),
};
