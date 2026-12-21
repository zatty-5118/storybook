import React from "react";
import { Avatar } from "../components/Avatar/Avatar.jsx";

const row = { display: "flex", gap: "16px", alignItems: "center" };

export default {
  title: "Components/Display/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "画像がない時は名前の頭文字を表示します。" } } },
};

export const Sizes = {
  render: () => (
    <div style={row}>
      <Avatar name="zatty" size="sm" />
      <Avatar name="zatty" size="md" />
      <Avatar name="zatty" size="lg" />
      <Avatar name="zatty" size="xl" />
    </div>
  ),
};
export const Variants = {
  render: () => (
    <div style={row}>
      <Avatar name="zatty" shape="rounded" size="lg" />
      <Avatar name="zatty" size="lg" status="online" />
      <Avatar name="miyazaki" size="lg" status="away" />
      <Avatar src="https://example.invalid/avatar.png" name="画像なし" size="lg" />
    </div>
  ),
};
