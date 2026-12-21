import React from "react";
import PropTypes from "prop-types";
import styles from "./Table.module.scss";

/**
 * zatty Design System — Table
 * columns: [{ key, label, align, width }]
 * rows: array of objects; a cell can be customised with column.render(row).
 */
function Table({ columns, rows, caption, emptyText = "データがありません", striped = false }) {
  return (
    <div className={styles.wrapper}>
      <table className={`${styles.table} ${striped ? styles.striped : ""}`}>
        {caption ? <caption className={styles.caption}>{caption}</caption> : null}
        <thead>
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={styles[`align-${column.align || "left"}`]}
                style={column.width ? { width: column.width } : undefined}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className={styles.empty}>
                {emptyText}
              </td>
            </tr>
          ) : (
            rows.map((row, rowIndex) => (
              <tr key={row.id ?? rowIndex}>
                {columns.map((column) => (
                  <td key={column.key} className={styles[`align-${column.align || "left"}`]}>
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

Table.propTypes = {
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.node.isRequired,
      align: PropTypes.oneOf(["left", "center", "right"]),
      width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      render: PropTypes.func,
    }),
  ).isRequired,
  rows: PropTypes.arrayOf(PropTypes.object).isRequired,
  caption: PropTypes.node,
  emptyText: PropTypes.node,
  striped: PropTypes.bool,
};

export { Table };
export default Table;
