import React from "react";
import { Badge } from "../components/Badge/Badge.jsx";
import { Table } from "../components/Table/Table.jsx";

const columns = [
  { key: "title", label: "記事" },
  { key: "category", label: "カテゴリ" },
  {
    key: "status",
    label: "状態",
    align: "center",
    render: (row) => (
      <Badge tone={row.status === "公開中" ? "success" : "neutral"}>{row.status}</Badge>
    ),
  },
  { key: "views", label: "閲覧数", align: "right" },
];
const rows = [
  { id: 1, title: "デザインシステムを作り直す", category: "React", status: "公開中", views: "1,234" },
  { id: 2, title: "SCSS Modulesの整理", category: "CSS", status: "公開中", views: "856" },
  { id: 3, title: "Storybook 9への移行", category: "ツール", status: "下書き", views: "—" },
];

export default {
  title: "Components/Display/Table",
  component: Table,
  tags: ["autodocs"],
  args: { columns, rows, caption: "記事一覧" },
  parameters: { docs: { description: { component: "表形式のデータです。狭い画面では横スクロールします。" } } },
};

export const Default = {};
export const Striped = { args: { striped: true } };
export const Empty = { args: { rows: [] } };
