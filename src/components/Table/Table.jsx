import { Icon } from "../Icon/Icon.jsx";
import styles from "./Table.module.css";

/* Rows and cells are passed as children.
 * Styles live only in Table.module.css; this file uses class names only. */

export const Table = (props) => {
  const { caption, striped = false, children, className = "" } = props;

  const rootClasses = [
    styles["c-table"],
    striped ? styles["is-striped"] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={styles["c-table__scroll"]}>
      <table className={rootClasses}>
        {caption ? (
          <caption className={styles["c-table__caption"]}>{caption}</caption>
        ) : null}
        {children}
      </table>
    </div>
  );
};

export const TableHead = ({ children }) => (
  <thead className={styles["c-table__head"]}>{children}</thead>
);

export const TableBody = ({ children }) => (
  <tbody className={styles["c-table__body"]}>{children}</tbody>
);

export const TableRow = (props) => {
  const { selected = false, children } = props;

  return (
    <tr
      className={[
        styles["c-table__row"],
        selected ? styles["is-selected"] : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-selected={selected || undefined}
    >
      {children}
    </tr>
  );
};

export const TableHeaderCell = (props) => {
  const { sortable = false, sortDirection, onSort, children } = props;

  if (!sortable) {
    return (
      <th scope="col" className={styles["c-table__header-cell"]}>
        {children}
      </th>
    );
  }

  return (
    <th
      scope="col"
      className={styles["c-table__header-cell"]}
      aria-sort={
        sortDirection === "asc"
          ? "ascending"
          : sortDirection === "desc"
            ? "descending"
            : undefined
      }
    >
      <button
        type="button"
        className={styles["c-table__sort"]}
        onClick={onSort}
      >
        {children}
        <Icon
          name={
            sortDirection === "asc"
              ? "chevron-up"
              : sortDirection === "desc"
                ? "chevron-down"
                : "chevron-down"
          }
          size={16}
          stroke={2}
        />
      </button>
    </th>
  );
};

export const TableCell = (props) => {
  const { align, children } = props;

  const classes = [
    styles["c-table__cell"],
    align === "right" ? styles["is-right"] : "",
    align === "center" ? styles["is-center"] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return <td className={classes}>{children}</td>;
};

export default Table;
