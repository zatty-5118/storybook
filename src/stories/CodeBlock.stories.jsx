import React from "react";
import { CodeBlock } from "../patterns/CodeBlock/CodeBlock.jsx";

export default {
  title: "Patterns/Blog/CodeBlock",
  component: CodeBlock,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "コード表示とコピーボタンです。シンタックスハイライトはサイト側の仕事です。" } } },
  decorators: [(storyFn) => <div style={{ maxWidth: 640 }}>{storyFn()}</div>],
};

export const Default = {
  args: {
    filename: "Button.jsx",
    language: "jsx",
    code: 'import { Button } from "zatty-design-system";\n\nexport function Example() {\n  return <Button variant="primary">保存する</Button>;\n}',
  },
};
