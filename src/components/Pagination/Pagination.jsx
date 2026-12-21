import React from "react";
import PropTypes from "prop-types";
import styles from "./Pagination.module.scss";

function pageItems(page, totalPages, siblingCount) {
  const total = siblingCount * 2 + 5;
  if (totalPages <= total) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const left = Math.max(2, page - siblingCount);
  const right = Math.min(totalPages - 1, page + siblingCount);
  const items = [1];
  if (left > 2) items.push("ellipsis-left");
  for (let p = left; p <= right; p += 1) items.push(p);
  if (right < totalPages - 1) items.push("ellipsis-right");
  items.push(totalPages);
  return items;
}

/**
 * zatty Design System — Pagination
 * Controlled with `page` / `totalPages` / `onPageChange`.
 */
function Pagination({ page, totalPages, onPageChange, siblingCount = 1, ariaLabel = "ページ送り" }) {
  if (totalPages < 2) return null;
  const items = pageItems(page, totalPages, siblingCount);
  return (
    <nav aria-label={ariaLabel} className={styles.pagination}>
      <button
        type="button"
        className={styles.button}
        aria-label="前のページ"
        disabled={page <= 1}
        onClick={() => onPageChange?.(page - 1)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m14 6-6 6 6 6" />
        </svg>
      </button>
      {items.map((item) =>
        typeof item === "string" ? (
          <span key={item} className={styles.ellipsis} aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            className={`${styles.button} ${item === page ? styles.current : ""}`}
            aria-current={item === page ? "page" : undefined}
            aria-label={`${item}ページ目`}
            onClick={() => onPageChange?.(item)}
          >
            {item}
          </button>
        ),
      )}
      <button
        type="button"
        className={styles.button}
        aria-label="次のページ"
        disabled={page >= totalPages}
        onClick={() => onPageChange?.(page + 1)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m10 6 6 6-6 6" />
        </svg>
      </button>
    </nav>
  );
}

Pagination.propTypes = {
  page: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func,
  siblingCount: PropTypes.number,
  ariaLabel: PropTypes.string,
};

export { Pagination };
export default Pagination;
