import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import styles from "./Input.module.scss";

/**
 * zatty Design System — Input
 * Single-line text input. Pair with FormField for label and error text.
 */
const Input = forwardRef(function Input(
  { size = "md", invalid = false, disabled = false, leftIcon, rightIcon, className, ...rest },
  ref,
) {
  const wrapperClass = [
    styles.wrapper,
    styles[size],
    invalid ? styles.invalid : "",
    disabled ? styles.disabled : "",
    className || "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <span className={wrapperClass}>
      {leftIcon ? (
        <span className={styles.icon} aria-hidden="true">
          {leftIcon}
        </span>
      ) : null}
      <input ref={ref} className={styles.input} disabled={disabled} aria-invalid={invalid || undefined} {...rest} />
      {rightIcon ? (
        <span className={styles.icon} aria-hidden="true">
          {rightIcon}
        </span>
      ) : null}
    </span>
  );
});

Input.propTypes = {
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  invalid: PropTypes.bool,
  disabled: PropTypes.bool,
  leftIcon: PropTypes.node,
  rightIcon: PropTypes.node,
  className: PropTypes.string,
};

export { Input };
export default Input;
