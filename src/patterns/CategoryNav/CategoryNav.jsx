import React from "react";
import PropTypes from "prop-types";
import { Chip } from "../../components/Chip/Chip.jsx";
import styles from "./CategoryNav.module.scss";

/**
 * Pattern (blog) — CategoryNav
 * Category filter row built on Chip.
 */
function CategoryNav({ categories, active, onChange, ariaLabel = "カテゴリ" }) {
  return (
    <nav aria-label={ariaLabel} className={styles.nav}>
      {categories.map((category) => (
        <Chip
          key={category.id}
          selected={category.id === active}
          onClick={() => onChange?.(category.id)}
        >
          {category.label}
          {category.count !== undefined ? (
            <span className={styles.count}>{category.count}</span>
          ) : null}
        </Chip>
      ))}
    </nav>
  );
}

CategoryNav.propTypes = {
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.node.isRequired,
      count: PropTypes.number,
    }),
  ).isRequired,
  active: PropTypes.string,
  onChange: PropTypes.func,
  ariaLabel: PropTypes.string,
};

export { CategoryNav };
export default CategoryNav;
