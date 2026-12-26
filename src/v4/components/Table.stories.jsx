import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import {
  Title,
  Subtitle,
  Description,
  Primary,
  Controls,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-table-wrap {
  max-width: 100%;
  overflow-x: auto;
}

.c-table {
  border-collapse: collapse;
  color: var(--cl-text-primary);
  font-variant-numeric: tabular-nums;
  min-width: 640px;
  width: 100%;
}

.c-table caption {
  font-weight: 700;
  line-height: 1.5;
  padding-bottom: var(--sp-12);
  text-align: left;
}

.c-table th,
.c-table td {
  border-bottom: 1px solid var(--cl-border-default);
  line-height: 1.5;
  padding: var(--sp-12) var(--sp-16);
  text-align: left;
  vertical-align: top;
}

.c-table thead th {
  background: var(--cl-gray-100);
  border-bottom: 2px solid var(--cl-border-strong);
  font-weight: 700;
}

.c-table--striped tbody tr:nth-child(even) {
  background: var(--cl-gray-50);
}

.c-table--bordered th,
.c-table--bordered td {
  border: 1px solid var(--cl-border-default);
}

.c-table--compact th,
.c-table--compact td {
  padding: var(--sp-8) var(--sp-12);
}

.c-table__align-center {
  text-align: center;
}

.c-table__align-right {
  text-align: right;
}

.c-table__sort {
  align-items: center;
  background: transparent;
  border: 0;
  border-radius: var(--rd-control);
  color: inherit;
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  font-weight: 700;
  gap: var(--sp-4);
  min-height: 44px;
  min-width: 44px;
  padding: var(--sp-8);
}

.c-table__sort:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

.c-table--sticky-header thead th {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
}

.c-table__empty {
  color: var(--cl-text-secondary);
  padding: var(--sp-24) var(--sp-16);
  text-align: center;
}`;

const componentDescription = [
  "行と列の関係を読み取るための表です。",
  "値の比較や、項目ごとの確認が必要な内容に使います。",
  "",
  "列はcolumns、行はrowsの配列で渡します。",
  "列にはkeyとlabelとalignとsortableを指定します。",
  "行にはidと、列のkeyに対応する値を指定します。",
  "画面ごとにcolumnsとrowsだけを変えて使い回します。",
  "",
  "表の内容はcaptionで示します。",
  "見出しセルにはscopeを指定し、並び替えの状態はaria-sortで伝えます。",
  "数値は右寄せにし、桁がそろう書体設定を使います。",
  "狭い画面では、表全体を横にスクロールできる形にします。",
  "押せる範囲は44px以上にします。",
  "",
  "並び替えは、意味のある列だけに付けます。",
  "行が無い場合は、空であることと次の行動を示します。",
  "単に縦へ並べるだけの内容には、リストを使います。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白は、Foundationsのトークンを参照します。",
].join("\n");

const defaultColumns = [
  { key: "name", label: "商品名", align: "left", sortable: true },
  { key: "category", label: "分類", align: "left", sortable: true },
  { key: "price", label: "価格", align: "right", sortable: true },
  { key: "stock", label: "在庫", align: "right", sortable: true },
];

const defaultRows = [
  { id: "item-1", name: "ノート", category: "文具", price: 480, stock: 24 },
  { id: "item-2", name: "マグカップ", category: "生活用品", price: 1280, stock: 8 },
  { id: "item-3", name: "トートバッグ", category: "雑貨", price: 2480, stock: 0 },
];

const formatValue = (value) => {
  if (typeof value === "number") return value.toLocaleString("ja-JP");
  if (value === null || value === undefined || value === "") return "—";
  return String(value);
};

const Table = ({
  caption = "商品の価格と在庫",
  columns = defaultColumns,
  rows = defaultRows,
  variant = "striped",
  density = "comfortable",
  sortable = true,
  defaultSortKey = "",
  defaultSortDirection = "asc",
  stickyHeader = false,
  showCaption = true,
  emptyMessage = "表示できる項目がありません。",
}) => {
  const [sortKey, setSortKey] = useState(defaultSortKey);
  const [sortDirection, setSortDirection] = useState(defaultSortDirection);

  useEffect(() => {
    setSortKey(defaultSortKey);
    setSortDirection(defaultSortDirection);
  }, [defaultSortDirection, defaultSortKey]);

  const sortedRows = useMemo(() => {
    if (!sortable || !sortKey) return rows;
    return [...rows].sort((first, second) => {
      const firstValue = first[sortKey];
      const secondValue = second[sortKey];
      const result =
        typeof firstValue === "number" && typeof secondValue === "number"
          ? firstValue - secondValue
          : String(firstValue ?? "").localeCompare(
              String(secondValue ?? ""),
              "ja",
            );
      return sortDirection === "desc" ? -result : result;
    });
  }, [rows, sortDirection, sortKey, sortable]);

  const cellPadding = density === "compact" ? "8px 12px" : "12px 16px";
  const cellBorder =
    variant === "bordered"
      ? "1px solid #dddddd"
      : undefined;

  const changeSort = (key) => {
    if (sortKey === key) {
      setSortDirection((current) => (current === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(key);
    setSortDirection("asc");
  };

  return (
    <div
      style={{
        boxSizing: "border-box",
        maxWidth: "100%",
        overflowX: "auto",
        width: "min(760px, 90vw)",
      }}
    >
      <table
        style={{
          borderCollapse: "collapse",
          color: "#333333",
          fontFamily: sansFamily,
          fontSize: "16px",
          fontVariantNumeric: "tabular-nums",
          minWidth: "640px",
          width: "100%",
        }}
      >
        {showCaption && caption ? (
          <caption
            style={{
              fontSize: "16px",
              fontWeight: 700,
              lineHeight: 1.5,
              paddingBottom: "12px",
              textAlign: "left",
            }}
          >
            {caption}
          </caption>
        ) : null}
        <thead>
          <tr>
            {columns.map((column) => {
              const isSorted = sortable && sortKey === column.key;
              const SortIcon = isSorted
                ? sortDirection === "asc"
                  ? ArrowUp
                  : ArrowDown
                : ArrowUpDown;
              return (
                <th
                  key={column.key}
                  scope="col"
                  aria-sort={
                    isSorted
                      ? sortDirection === "asc"
                        ? "ascending"
                        : "descending"
                      : undefined
                  }
                  style={{
                    background: "#f2f2f2",
                    border: cellBorder,
                    borderBottom: "2px solid #999999",
                    fontWeight: 700,
                    lineHeight: 1.5,
                    padding: cellPadding,
                    position: stickyHeader ? "sticky" : undefined,
                    textAlign: column.align || "left",
                    top: stickyHeader ? 0 : undefined,
                    verticalAlign: "top",
                    zIndex: stickyHeader ? 200 : undefined,
                  }}
                >
                  {sortable && column.sortable ? (
                    <button
                      type="button"
                      onClick={() => changeSort(column.key)}
                      aria-label={`${column.label}で並び替える`}
                      style={{
                        alignItems: "center",
                        background: "transparent",
                        border: 0,
                        borderRadius: "8px",
                        color: "inherit",
                        cursor: "pointer",
                        display: "inline-flex",
                        flexDirection:
                          column.align === "right" ? "row-reverse" : "row",
                        font: "inherit",
                        fontWeight: 700,
                        gap: "4px",
                        justifyContent:
                          column.align === "right"
                            ? "flex-start"
                            : column.align === "center"
                              ? "center"
                              : "flex-start",
                        minHeight: "44px",
                        minWidth: "44px",
                        padding: "8px",
                      }}
                    >
                      <span>{column.label}</span>
                      <SortIcon aria-hidden="true" size={16} strokeWidth={2} />
                    </button>
                  ) : (
                    column.label
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {sortedRows.length > 0 ? (
            sortedRows.map((row, rowIndex) => (
              <tr
                key={row.id || rowIndex}
                style={{
                  background:
                    variant === "striped" && rowIndex % 2 === 1
                      ? "#f7f7f7"
                      : "#ffffff",
                }}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    style={{
                      border: cellBorder,
                      borderBottom:
                        variant === "bordered"
                          ? undefined
                          : "1px solid #dddddd",
                      lineHeight: 1.5,
                      padding: cellPadding,
                      textAlign: column.align || "left",
                      verticalAlign: "top",
                    }}
                  >
                    {formatValue(row[column.key])}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={Math.max(columns.length, 1)}
                style={{
                  border: cellBorder,
                  borderBottom:
                    variant === "bordered" ? undefined : "1px solid #dddddd",
                  color: "#666666",
                  lineHeight: 1.7,
                  padding: "24px 16px",
                  textAlign: "center",
                }}
              >
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

const tableCode = ({
  caption = "商品の価格と在庫",
  columns = defaultColumns,
  rows = defaultRows,
  variant = "striped",
  density = "comfortable",
  sortable = true,
  defaultSortKey = "",
  defaultSortDirection = "asc",
  stickyHeader = false,
  showCaption = true,
  emptyMessage = "表示できる項目がありません。",
} = {}) =>
  [
    "<Table",
    `  caption=${JSON.stringify(caption)}`,
    "  columns={[",
    ...columns.map(
      (column) =>
        `    { key: ${JSON.stringify(column.key)}, label: ${JSON.stringify(column.label)}, align: ${JSON.stringify(column.align || "left")}, sortable: ${Boolean(column.sortable)} },`,
    ),
    "  ]}",
    "  rows={[",
    ...rows.map((row) => {
      const values = columns
        .map((column) => `${column.key}: ${JSON.stringify(row[column.key] ?? "")}`)
        .join(", ");
      return `    { id: ${JSON.stringify(row.id || "")}${values ? `, ${values}` : ""} },`;
    }),
    "  ]}",
    `  variant=${JSON.stringify(variant)}`,
    `  density=${JSON.stringify(density)}`,
    `  sortable={${sortable}}`,
    `  defaultSortKey=${JSON.stringify(defaultSortKey)}`,
    `  defaultSortDirection=${JSON.stringify(defaultSortDirection)}`,
    `  stickyHeader={${stickyHeader}}`,
    `  showCaption={${showCaption}}`,
    `  emptyMessage=${JSON.stringify(emptyMessage)}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "flex",
  flexDirection: "column",
  fontFamily: sansFamily,
  gap: "32px",
};

const meta = {
  title: "Components/Table",
  component: Table,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: componentDescription,
      },
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Description />
          <Primary />
          <Controls />
          <Stories />
          <Heading>CSS</Heading>
          <Source code={cssSnippet} language="css" />
        </>
      ),
    },
  },
  argTypes: {
    caption: { control: "text", description: "表の内容を示す見出しです。" },
    columns: {
      control: "object",
      description: "列の配列です。keyとlabelとalignとsortableを指定します。",
    },
    rows: {
      control: "object",
      description: "行の配列です。idと列のkeyに対応する値を指定します。",
    },
    variant: {
      control: "select",
      options: ["plain", "striped", "bordered"],
      description: "行と枠線の見た目です。",
    },
    density: {
      control: "select",
      options: ["comfortable", "compact"],
      description: "セルの余白の広さです。",
    },
    sortable: {
      control: "boolean",
      description: "列見出しで並び替えられるかどうかです。",
    },
    defaultSortKey: {
      control: "text",
      description: "最初に並び替える列のkeyです。空にすると並び替えません。",
    },
    defaultSortDirection: {
      control: "select",
      options: ["asc", "desc"],
      description: "最初の並び順です。",
    },
    stickyHeader: {
      control: "boolean",
      description: "縦にスクロールする時に見出しを固定するかどうかです。",
    },
    showCaption: {
      control: "boolean",
      description: "表の見出しを表示するかどうかです。",
    },
    emptyMessage: {
      control: "text",
      description: "行が無い時に表示する文言です。",
    },
  },
  args: {
    caption: "商品の価格と在庫",
    columns: defaultColumns,
    rows: defaultRows,
    variant: "striped",
    density: "comfortable",
    sortable: true,
    defaultSortKey: "",
    defaultSortDirection: "asc",
    stickyHeader: false,
    showCaption: true,
    emptyMessage: "表示できる項目がありません。",
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで列と行と見た目を切り替えて確認します。\n列見出しを押すと、その列で並び替えられます。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => tableCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Table caption="線だけの表" variant="plain" sortable={false} />
      <Table caption="行ごとに色を変えた表" variant="striped" sortable={false} />
      <Table caption="枠線で囲んだ表" variant="bordered" sortable={false} />
      <Table
        caption="余白を詰めた表"
        variant="plain"
        density="compact"
        sortable={false}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "行を目で追いやすい形を基本にします。\n枠線は、セルの対応を強く示したい時だけ使います。\n余白を詰める場合も、文字の読みやすさを保ちます。",
      },
      source: {
        code: [
          tableCode({ caption: "線だけの表", variant: "plain", sortable: false }),
          tableCode({
            caption: "行ごとに色を変えた表",
            variant: "striped",
            sortable: false,
          }),
          tableCode({
            caption: "枠線で囲んだ表",
            variant: "bordered",
            sortable: false,
          }),
          tableCode({
            caption: "余白を詰めた表",
            variant: "plain",
            density: "compact",
            sortable: false,
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <Table
        caption="価格の高い順"
        defaultSortKey="price"
        defaultSortDirection="desc"
      />
      <Table
        caption="検索結果"
        rows={[]}
        sortable={false}
        emptyMessage="条件に合う商品がありません。検索条件を変えてください。"
      />
      <Table caption="見出しを固定する表" stickyHeader sortable={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "並び替えの状態は、矢印とaria-sortで伝えます。\n行が無い場合は、空であることと次の行動を示します。\n長い表では、見出しを固定して列の意味を保ちます。",
      },
      source: {
        code: [
          tableCode({
            caption: "価格の高い順",
            defaultSortKey: "price",
            defaultSortDirection: "desc",
          }),
          tableCode({
            caption: "検索結果",
            rows: [],
            sortable: false,
            emptyMessage: "条件に合う商品がありません。検索条件を変えてください。",
          }),
          tableCode({
            caption: "見出しを固定する表",
            stickyHeader: true,
            sortable: false,
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

const orderColumns = [
  { key: "date", label: "注文日", align: "left", sortable: true },
  { key: "number", label: "注文番号", align: "left", sortable: false },
  { key: "status", label: "状態", align: "center", sortable: true },
  { key: "total", label: "合計金額", align: "right", sortable: true },
];

const orderRows = [
  { id: "order-1", date: "2026年12月20日", number: "A-1024", status: "発送済み", total: 3760 },
  { id: "order-2", date: "2026年12月24日", number: "A-1031", status: "準備中", total: 1280 },
  { id: "order-3", date: "2026年12月25日", number: "A-1038", status: "受付済み", total: 2480 },
];

export const Usage = {
  render: () => (
    <div style={sectionStyle}>
      <Table
        caption="注文の状態と合計金額"
        columns={orderColumns}
        rows={orderRows}
        defaultSortKey="date"
        defaultSortDirection="desc"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "注文日と状態と金額を比べる内容に使います。\n金額は右寄せにし、桁をそろえて読みやすくします。\n並び替えは、意味のある列だけに付けます。",
      },
      source: {
        code: tableCode({
          caption: "注文の状態と合計金額",
          columns: orderColumns,
          rows: orderRows,
          defaultSortKey: "date",
          defaultSortDirection: "desc",
        }),
        language: "jsx",
      },
    },
  },
};
