import React, { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { ThemeToggle } from "../patterns/ThemeToggle/ThemeToggle.jsx";

export default {
  title: "Patterns/Common/ThemeToggle",
  component: ThemeToggle,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "ライト/ダークの切り替えです。状態はサイトが持ち、data-modeへ反映します。" } } },
};

export const Default = {
  render: function DefaultStory() {
    const [mode, setMode] = useState("light");
    return <ThemeToggle mode={mode} onChange={setMode} />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "ダークモードに切り替える" }));
    await expect(canvas.getByRole("button", { name: "ライトモードに切り替える" })).toBeVisible();
  },
};
