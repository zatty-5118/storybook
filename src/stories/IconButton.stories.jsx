import React from "react";
import { expect, fn, userEvent, within } from "storybook/test";
import { IconButton } from "../components/IconButton/IconButton.jsx";

const SearchIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);
const MoonIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5Z" />
  </svg>
);
const row = { display: "flex", gap: "12px", alignItems: "center" };

export default {
  title: "Components/Actions/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  args: { label: "検索", children: SearchIcon, onClick: fn() },
  parameters: {
    docs: {
      description: {
        component:
          "アイコンだけのボタンです。label が読み上げ名になるため必須です。意味が伝わりにくいアイコンには Tooltip を併用してください。 [Figmaで見る](https://www.figma.com/design/RDrc5ZhgHVl8TnO6Q6fnXs/zatty-Design-System?node-id=2-183)",
      },
    },
  },
};

export const Default = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "検索" }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};
export const Variants = {
  render: (args) => (
    <div style={row}>
      <IconButton {...args} variant="primary" />
      <IconButton {...args} variant="secondary" />
      <IconButton {...args} variant="secondary" />
      <IconButton {...args} variant="ghost" />
    </div>
  ),
};
export const Sizes = {
  render: (args) => (
    <div style={row}>
      <IconButton {...args} size="sm" />
      <IconButton {...args} size="md" />
      <IconButton {...args} size="lg" />
    </div>
  ),
};
export const States = {
  render: (args) => (
    <div style={row}>
      <IconButton {...args} label="ダークモードに切り替える">{MoonIcon}</IconButton>
      <IconButton {...args} loading />
      <IconButton {...args} disabled />
    </div>
  ),
};
