import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import styles from "./Table.module.css";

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

const alignClass = (align) =>
  align === "right"
    ? styles["c-table__cell--right"]
    : align === "center"
      ? styles["c-table__cell--center"]
      : styles["c-table__cell--left"];

export const Table = ({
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

  const changeSort = (key) => {
    if (sortKey === key) {
      setSortDirection((current) => (current === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(key);
    setSortDirection("asc");
  };

  const rootClass = [
    styles["c-table"],
    variant === "striped" ? styles["c-table--striped"] : "",
    variant === "bordered" ? styles["c-table--bordered"] : "",
    density === "compact" ? styles["c-table--compact"] : "",
    stickyHeader ? styles["c-table--sticky-header"] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClass}>
      <table className={styles["c-table__table"]}>
        {showCaption && caption ? (
          <caption className={styles["c-table__caption"]}>{caption}</caption>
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
                  className={alignClass(column.align)}
                >
                  {sortable && column.sortable ? (
                    <button
                      type="button"
                      onClick={() => changeSort(column.key)}
                      aria-label={`${column.label}で並び替える`}
                      className={`${styles["c-table__sort-button"]} ${
                        column.align === "right"
                          ? styles["c-table__sort-button--right"]
                          : column.align === "center"
                            ? styles["c-table__sort-button--center"]
                            : ""
                      }`}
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
              <tr key={row.id || rowIndex}>
                {columns.map((column) => (
                  <td key={column.key} className={alignClass(column.align)}>
                    {formatValue(row[column.key])}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={Math.max(columns.length, 1)} className={styles["c-table__empty"]}>
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
