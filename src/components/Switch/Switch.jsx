import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import styles from "./Switch.module.scss";

/**
 * zatty Design System — Switch
 * Immediate on/off setting. Use Checkbox when the choice is submitted later.
 */
const Switch = forwardRef(function Switch(
  { label, description, checked = false, disabled = false, onChange, className, ...rest },
  ref,
) {
  return (
    <span className={`${styles.root} ${disabled ? styles.disabled : ""} ${className || ""}`}>
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={typeof label === "string" ? label : undefined}
        className={`${styles.track} ${checked ? styles.on : ""}`}
        disabled={disabled}
        onClick={() => onChange?.(!checked)}
        {...rest}
      >
        <span className={styles.thumb} aria-hidden="true" />
      </button>
      {label || description ? (
        <span className={styles.texts}>
          {label ? <span className={styles.label}>{label}</span> : null}
          {description ? <span className={styles.description}>{description}</span> : null}
        </span>
      ) : null}
    </span>
  );
});

Switch.propTypes = {
  label: PropTypes.node,
  description: PropTypes.node,
  checked: PropTypes.bool,
  disabled: PropTypes.bool,
  onChange: PropTypes.func,
  className: PropTypes.string,
};

export { Switch };
export default Switch;
