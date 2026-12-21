import React from "react";
import PropTypes from "prop-types";
import styles from "./Spinner.module.scss";

/**
 * zatty Design System — Spinner
 * Short waits. For page-level loading prefer Skeleton.
 */
function Spinner({ size = "md", label = "読み込み中" }) {
  return (
    <span role="status" aria-label={label} className={`${styles.spinner} ${styles[size]}`} />
  );
}

Spinner.propTypes = {
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  label: PropTypes.string,
};

export { Spinner };
export default Spinner;
