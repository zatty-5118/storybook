import React from "react";
import { expect, userEvent, within } from "storybook/test";
import { Checkbox } from "../components/Checkbox/Checkbox.jsx";

const col = { display: "flex", flexDirection: "column", gap: "14px" };

export default {
  title: "Components/Inputs/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: "複数選択や同意に使います。送信して確定する選択はこちら、即時反映はSwitchです。 [Figmaで見る](https://www.figma.com/design/RDrc5ZhgHVl8TnO6Q6fnXs/zatty-Design-System?node-id=2-280)" } },
  },
};

export const Default = {
  render: () => <Checkbox label="利用規約に同意する" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const box = canvas.getByRole("checkbox", { name: "利用規約に同意する" });
    await userEvent.click(box);
    await expect(box).toBeChecked();
  },
};
export const States = {
  render: () => (
    <div style={col}>
      <Checkbox label="チェック済み" defaultChecked />
      <Checkbox label="一部選択" indeterminate />
      <Checkbox label="説明付き" description="補足がここに入ります。" />
      <Checkbox label="無効" disabled />
      <Checkbox label="エラー" invalid />
    </div>
  ),
};
