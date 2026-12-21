import React from "react";
import PropTypes from "prop-types";
import styles from "./Divider.module.scss";

/**
 * zatty Design System — Divider
 * A rule between sections, optionally with a label in the middle.
 */
function Divider({ label, orientation = "horizontal", className }) {
  if (orientation === "vertical") {
    return <span role="separator" aria-orientation="vertical" className={`${styles.vertical} ${className || ""}`} />;
  }
  if (label) {
    return (
      <span role="separator" className={`${styles.withLabel} ${className || ""}`}>
        <span className={styles.line} aria-hidden="true" />
        <span className={styles.label}>{label}</span>
        <span className={styles.line} aria-hidden="true" />
      </span>
    );
  }
  return <hr className={`${styles.horizontal} ${className || ""}`} />;
}

Divider.propTypes = {
  label: PropTypes.node,
  orientation: PropTypes.oneOf(["horizontal", "vertical"]),
  className: PropTypes.string,
};

export { Divider };
export default Divider;
