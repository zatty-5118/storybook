import React from "react";
import { Breadcrumb } from "../components/Breadcrumb/Breadcrumb.jsx";

export default {
  title: "Components/Navigation/Breadcrumb",
  component: Breadcrumb,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "現在位置を示します。最後の項目が現在ページです。" } } },
};

export const Default = {
  args: {
    items: [
      { label: "ホーム", href: "https://zatty-5118.github.io/blog/" },
      { label: "記事一覧", href: "https://zatty-5118.github.io/blog/" },
      { label: "デザインシステムを作り直す" },
    ],
  },
};
