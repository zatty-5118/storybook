import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import styles from "./Textarea.module.scss";

/**
 * zatty Design System — Textarea
 * Multi-line input. Pair with FormField for label and error text.
 */
const Textarea = forwardRef(function Textarea(
  { invalid = false, disabled = false, rows = 4, className, ...rest },
  ref,
) {
  const classNames = [
    styles.textarea,
    invalid ? styles.invalid : "",
    className || "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <textarea
      ref={ref}
      className={classNames}
      rows={rows}
      disabled={disabled}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
});

Textarea.propTypes = {
  invalid: PropTypes.bool,
  disabled: PropTypes.bool,
  rows: PropTypes.number,
  className: PropTypes.string,
};

export { Textarea };
export default Textarea;
