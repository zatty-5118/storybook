import { ChevronLeft, ChevronsLeft, ChevronsRight } from "lucide-react";
import { Icon } from "../Icon/Icon.jsx";
import { Link } from "../Link/Link.jsx";
import styles from "./Pagination.module.css";

const pageRange = (start, end) =>
  Array.from({ length: end - start + 1 }, (_, index) => start + index);

const buildItems = ({ totalPages, current, siblingCount }) => {
  const total = Math.max(1, totalPages);
  const active = Math.min(Math.max(1, current), total);
  const siblings = Math.max(0, siblingCount);
  const pages = new Set([
    1,
    total,
    ...pageRange(
      Math.max(1, active - siblings),
      Math.min(total, active + siblings),
    ),
  ]);
  const sorted = [...pages].sort((a, b) => a - b);
  const items = [];

  sorted.forEach((page, index) => {
    if (index > 0 && page - sorted[index - 1] > 1) {
      items.push({ label: "…", ellipsis: true });
    }
    items.push({ label: String(page), page, href: `?page=${page}` });
  });

  return items;
};

export const Pagination = ({
  totalPages = 12,
  current = 4,
  items = [],
  ariaLabel = "ページ送り",
  showFirstLast = false,
  showPrevNext = true,
  siblingCount = 1,
}) => {
  const total = Math.max(1, totalPages);
  const active = Math.min(Math.max(1, current), total);
  const pageItems =
    items.length > 0
      ? items
      : buildItems({ totalPages: total, current: active, siblingCount });

  const renderControl = ({ label, page, icon, disabled }) => {
    if (disabled) {
      return (
        <span
          aria-disabled="true"
          className={`${styles["c-pagination__item"]} ${styles["is-disabled"]}`}
        >
          {icon}
          {label}
        </span>
      );
    }

    return (
      <Link
        href={`?page=${page}`}
        ariaLabel={`${label}のページへ`}
        onClick={(event) => event.preventDefault()}
        className={`${styles["c-pagination__item"]} ${styles["c-pagination__link"]}`}
      >
        {icon}
        {label}
      </Link>
    );
  };

  return (
    <nav aria-label={ariaLabel} className={styles["c-pagination"]}>
      <ol className={styles["c-pagination__list"]}>
        {showFirstLast ? (
          <li>
            {renderControl({
              label: "最初",
              page: 1,
              icon: (
                <ChevronsLeft aria-hidden="true" size={18} strokeWidth={2} />
              ),
              disabled: active === 1,
            })}
          </li>
        ) : null}
        {showPrevNext ? (
          <li>
            {renderControl({
              label: "前へ",
              page: active - 1,
              icon: (
                <ChevronLeft aria-hidden="true" size={18} strokeWidth={2} />
              ),
              disabled: active === 1,
            })}
          </li>
        ) : null}
        {pageItems.map((item, index) => {
          const isCurrent = item.page === active;
          return (
            <li key={`${item.label}-${index}`}>
              {item.ellipsis ? (
                <span
                  aria-hidden="true"
                  className={`${styles["c-pagination__item"]} ${styles["c-pagination__item--ellipsis"]}`}
                >
                  …
                </span>
              ) : isCurrent ? (
                <span
                  aria-current="page"
                  className={`${styles["c-pagination__item"]} ${styles["is-current"]}`}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href || `?page=${item.page}`}
                  ariaLabel={`${item.label}ページへ`}
                  onClick={(event) => event.preventDefault()}
                  className={`${styles["c-pagination__item"]} ${styles["c-pagination__link"]}`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
        {showPrevNext ? (
          <li>
            {renderControl({
              label: "次へ",
              page: active + 1,
              icon: <Icon name="chevron-right" size={18} />,
              disabled: active === total,
            })}
          </li>
        ) : null}
        {showFirstLast ? (
          <li>
            {renderControl({
              label: "最後",
              page: total,
              icon: (
                <ChevronsRight aria-hidden="true" size={18} strokeWidth={2} />
              ),
              disabled: active === total,
            })}
          </li>
        ) : null}
      </ol>
    </nav>
  );
};

export default Pagination;
