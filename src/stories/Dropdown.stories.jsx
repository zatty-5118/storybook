import React, { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { Dropdown } from "../components/Dropdown/Dropdown.jsx";
import { Text } from "../components/Text/Text.jsx";

const items = [
  { id: "edit", label: "編集する" },
  { id: "duplicate", label: "複製する" },
  { id: "share", label: "共有する（準備中）", disabled: true },
  { separator: true },
  { id: "delete", label: "削除する", danger: true },
];

export default {
  title: "Components/Overlay/Dropdown",
  component: Dropdown,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "操作のメニューです。外側クリックとEscで閉じ、矢印キーで移動できます。" } },
  },
  decorators: [(storyFn) => <div style={{ paddingBottom: 220 }}>{storyFn()}</div>],
};

export const Default = {
  render: function DefaultStory() {
    const [selected, setSelected] = useState("");
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
        <Dropdown label="操作" items={items} onSelect={setSelected} />
        {selected ? <Text variant="body-sm" tone="secondary">選択: {selected}</Text> : null}
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: /操作/ }));
    await expect(canvas.getByRole("menuitem", { name: "編集する" })).toBeVisible();
  },
};
