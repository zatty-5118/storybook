import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import styles from "./Select.module.scss";

/**
 * zatty Design System — Select
 * Native select for reliability. options: [{ value, label, disabled }]
 */
const Select = forwardRef(function Select(
  { options = [], placeholder, size = "md", invalid = false, disabled = false, className, children, ...rest },
  ref,
) {
  const classNames = [
    styles.select,
    styles[size],
    invalid ? styles.invalid : "",
    className || "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <select
      ref={ref}
      className={classNames}
      disabled={disabled}
      aria-invalid={invalid || undefined}
      {...rest}
    >
      {placeholder ? (
        <option value="" disabled>
          {placeholder}
        </option>
      ) : null}
      {options.map((option) => (
        <option key={option.value} value={option.value} disabled={option.disabled}>
          {option.label}
        </option>
      ))}
      {children}
    </select>
  );
});

Select.propTypes = {
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.node.isRequired,
      disabled: PropTypes.bool,
    }),
  ),
  placeholder: PropTypes.string,
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  invalid: PropTypes.bool,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node,
};

export { Select };
export default Select;
