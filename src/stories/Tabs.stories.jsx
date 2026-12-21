import React from "react";
import { expect, userEvent, within } from "storybook/test";
import { Tabs } from "../components/Tabs/Tabs.jsx";

const items = [
  { id: "all", label: "すべて", content: "すべての記事が表示されます。" },
  { id: "react", label: "React", content: "Reactの記事が表示されます。" },
  { id: "css", label: "CSS", content: "CSSの記事が表示されます。" },
  { id: "disabled", label: "準備中", content: "表示されません。", disabled: true },
];

export default {
  title: "Components/Navigation/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  args: { items, ariaLabel: "記事のカテゴリ" },
  parameters: {
    docs: {
      description: {
        component:
          "同じ階層の表示切り替えに使います。矢印キー、Home、Endで移動できます。ページ遷移には使わないでください。",
      },
    },
  },
};

export const Line = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "React" }));
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent("Reactの記事");
  },
};
export const Pill = { args: { variant: "pill" } };
