import { useState } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Pagination.module.css";

/* Page numbers with previous and next. Only the numbers are
 * boxed with a rounded outline; previous and next are plain
 * text. Long ranges are shortened with an ellipsis. Styles
 * live only in Pagination.module.css; this file uses class
 * names only. */

const pageItems = (current, total, compact) => {
  if (compact) {
    const pages = [current - 1, current, current + 1].filter(
      (page, index, list) =>
        page >= 1 && page <= total && list.indexOf(page) === index,
    );
    return pages.sort((a, b) => a - b);
  }
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }
  const pages = [1, current - 1, current, current + 1, total].filter(
    (page, index, list) =>
      page >= 1 && page <= total && list.indexOf(page) === index,
  );
  return pages.sort((a, b) => a - b);
};

export const Pagination = (props) => {
  const {
    total = 5,
    page,
    defaultPage = 1,
    compact = false,
    onChange,
    className = "",
  } = props;

  const [innerPage, setInnerPage] = useState(defaultPage);
  const current = page ?? innerPage;

  const move = (next) => {
    const clamped = Math.min(Math.max(next, 1), total);
    if (page === undefined) {
      setInnerPage(clamped);
    }
    if (onChange) {
      onChange(clamped);
    }
  };

  const pages = pageItems(current, total, compact);
  const items = [];
  pages.forEach((pageNumber, index) => {
    if (index > 0 && pageNumber - pages[index - 1] > 1) {
      items.push({ type: "ellipsis", key: `ellipsis-${pageNumber}` });
    }
    items.push({ type: "page", value: pageNumber, key: `page-${pageNumber}` });
  });

  const navClasses = [
    styles["c-pagination"],
    compact ? styles["is-compact"] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav className={navClasses} aria-label="ページ送り">
      <button
        type="button"
        className={`${styles["c-pagination__move"]} ${styles["c-pagination__edge"]}`}
        disabled={current <= 1}
        onClick={() => move(1)}
      >
        最初へ
      </button>
      <button
        type="button"
        className={styles["c-pagination__move"]}
        disabled={current <= 1}
        onClick={() => move(current - 1)}
      >
        <Icon name="chevron-left" size={16} />
        前へ
      </button>
      <ul className={styles["c-pagination__list"]}>
        {items.map((item) =>
          item.type === "ellipsis" ? (
            <li key={item.key} className={styles["c-pagination__ellipsis"]} aria-hidden="true">
              …
            </li>
          ) : (
            <li key={item.key}>
              <button
                type="button"
                className={[
                  styles["c-pagination__page"],
                  item.value === current ? styles["is-current"] : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-current={item.value === current ? "page" : undefined}
                aria-label={`${item.value}ページ目`}
                onClick={() => move(item.value)}
              >
                {item.value}
              </button>
            </li>
          ),
        )}
      </ul>
      <button
        type="button"
        className={styles["c-pagination__move"]}
        disabled={current >= total}
        onClick={() => move(current + 1)}
      >
        次へ
        <Icon name="chevron-right" size={16} />
      </button>
      <button
        type="button"
        className={`${styles["c-pagination__move"]} ${styles["c-pagination__edge"]}`}
        disabled={current >= total}
        onClick={() => move(total)}
      >
        最後へ
      </button>
    </nav>
  );
};

export default Pagination;
