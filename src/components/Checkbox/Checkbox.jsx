import React, { forwardRef, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import styles from "./Checkbox.module.scss";

/**
 * zatty Design System — Checkbox
 * Native checkbox with a themed box. Supports indeterminate.
 */
const Checkbox = forwardRef(function Checkbox(
  { label, description, indeterminate = false, disabled = false, invalid = false, className, ...rest },
  ref,
) {
  const innerRef = useRef(null);
  useEffect(() => {
    if (innerRef.current) {
      innerRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  const setRef = (element) => {
    innerRef.current = element;
    if (typeof ref === "function") ref(element);
    else if (ref) ref.current = element;
  };

  return (
    <label className={`${styles.root} ${disabled ? styles.disabled : ""} ${className || ""}`}>
      <input
        ref={setRef}
        type="checkbox"
        className={`${styles.input} ${invalid ? styles.invalid : ""}`}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        {...rest}
      />
      <span className={styles.texts}>
        {label ? <span className={styles.label}>{label}</span> : null}
        {description ? <span className={styles.description}>{description}</span> : null}
      </span>
    </label>
  );
});

Checkbox.propTypes = {
  label: PropTypes.node,
  description: PropTypes.node,
  indeterminate: PropTypes.bool,
  disabled: PropTypes.bool,
  invalid: PropTypes.bool,
  className: PropTypes.string,
};

export { Checkbox };
export default Checkbox;
