import React from "react";
import PropTypes from "prop-types";
import styles from "./TableOfContents.module.scss";

/**
 * Pattern (blog) — TableOfContents
 * items: [{ id, label, level }] — level 2 or 3.
 */
function TableOfContents({ items, activeId, title = "目次" }) {
  return (
    <nav aria-label={title} className={styles.toc}>
      <p className={styles.title}>{title}</p>
      <ol className={styles.list}>
        {items.map((item) => (
          <li key={item.id} className={item.level === 3 ? styles.level3 : undefined}>
            <a
              href={`#${item.id}`}
              className={`${styles.link} ${item.id === activeId ? styles.active : ""}`}
              aria-current={item.id === activeId ? "true" : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

TableOfContents.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.node.isRequired,
      level: PropTypes.number,
    }),
  ).isRequired,
  activeId: PropTypes.string,
  title: PropTypes.node,
};

export { TableOfContents };
export default TableOfContents;
