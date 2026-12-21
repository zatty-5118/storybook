import React from "react";
import { expect, userEvent, within } from "storybook/test";
import { Accordion } from "../components/Accordion/Accordion.jsx";

const items = [
  { id: "what", title: "zatty Design Systemとは？", content: "portfolioとblogで共通の土台と部品をまとめたデザインシステムです。" },
  { id: "theme", title: "テーマはどう切り替える？", content: "data-themeとdata-modeを切り替えます。部品の使い方は変わりません。" },
  { id: "soon", title: "準備中の項目", content: "表示されません。", disabled: true },
];

export default {
  title: "Components/Navigation/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  args: { items },
  parameters: { docs: { description: { component: "開閉する見出しと本文です。既定では1つだけ開きます。" } } },
  decorators: [(storyFn) => <div style={{ maxWidth: 560 }}>{storyFn()}</div>],
};

export const Default = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: /zatty Design Systemとは/ });
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-expanded", "true");
  },
};
export const AllowMultiple = { args: { allowMultiple: true, defaultOpen: ["what", "theme"] } };
