import React from "react";
import PropTypes from "prop-types";
import styles from "./Skeleton.module.scss";

/**
 * zatty Design System — Skeleton
 * Loading placeholder that keeps the layout from jumping.
 */
function Skeleton({ variant = "rect", width, height, lines = 1, className }) {
  if (variant === "text" && lines > 1) {
    return (
      <span className={styles.lines} aria-hidden="true">
        {Array.from({ length: lines }, (_, i) => (
          <span
            key={i}
            className={`${styles.skeleton} ${styles.text} ${className || ""}`}
            style={{ width: i === lines - 1 ? "60%" : width || "100%" }}
          />
        ))}
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`${styles.skeleton} ${styles[variant]} ${className || ""}`}
      style={{ width, height }}
    />
  );
}

Skeleton.propTypes = {
  variant: PropTypes.oneOf(["rect", "circle", "text"]),
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  lines: PropTypes.number,
  className: PropTypes.string,
};

export { Skeleton };
export default Skeleton;
