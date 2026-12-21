import React, { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { Pagination } from "../components/Pagination/Pagination.jsx";

export default {
  title: "Components/Navigation/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: "一覧のページ送りです。現在ページはaria-currentで示します。" } } },
};

export const Default = {
  render: function DefaultStory() {
    const [page, setPage] = useState(3);
    return <Pagination page={page} totalPages={10} onPageChange={setPage} />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "次のページ" }));
    await expect(canvas.getByRole("button", { name: "4ページ目" })).toHaveAttribute("aria-current", "page");
  },
};
export const ManyPages = {
  render: function ManyStory() {
    const [page, setPage] = useState(12);
    return <Pagination page={page} totalPages={30} onPageChange={setPage} />;
  },
};
