import React from "react";
import PropTypes from "prop-types";
import styles from "./Progress.module.scss";

/**
 * zatty Design System — Progress
 * Determinate with `value`, or indeterminate when value is omitted.
 */
function Progress({ value, max = 100, variant = "accent", size = "md", label, showValue = false }) {
  const indeterminate = value === undefined || value === null;
  const percent = indeterminate ? 0 : Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={styles.root}>
      {label || showValue ? (
        <div className={styles.header}>
          {label ? <span className={styles.label}>{label}</span> : <span />}
          {showValue && !indeterminate ? (
            <span className={styles.value}>{Math.round(percent)}%</span>
          ) : null}
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-label={typeof label === "string" ? label : undefined}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={indeterminate ? undefined : value}
        className={`${styles.track} ${styles[size]}`}
      >
        <div
          className={`${styles.bar} ${styles[variant]} ${indeterminate ? styles.indeterminate : ""}`}
          style={indeterminate ? undefined : { width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

Progress.propTypes = {
  value: PropTypes.number,
  max: PropTypes.number,
  variant: PropTypes.oneOf(["accent", "success", "warning", "danger"]),
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  label: PropTypes.node,
  showValue: PropTypes.bool,
};

export { Progress };
export default Progress;
