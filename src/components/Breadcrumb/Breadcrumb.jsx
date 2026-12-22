import React from "react";
import PropTypes from "prop-types";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Breadcrumb.module.scss";

/**
 * zatty Design System — Breadcrumb
 * items: [{ label, href }] — the last item is the current page.
 */
function Breadcrumb({ items, ariaLabel = "パンくずリスト" }) {
  return (
    <nav aria-label={ariaLabel} className={styles.breadcrumb}>
      <ol className={styles.list}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className={styles.item}>
              {index > 0 ? (
                <span className={styles.separator} aria-hidden="true">
                  <Icon name="chevron-right" size={14} />
                </span>
              ) : null}
              {isLast || !item.href ? (
                <span className={styles.current} aria-current={isLast ? "page" : undefined}>
                  {item.label}
                </span>
              ) : (
                <a className={styles.link} href={item.href}>
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

Breadcrumb.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.node.isRequired,
      href: PropTypes.string,
    }),
  ).isRequired,
  ariaLabel: PropTypes.string,
};

export { Breadcrumb };
export default Breadcrumb;
