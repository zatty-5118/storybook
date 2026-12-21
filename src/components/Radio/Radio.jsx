import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import styles from "./Radio.module.scss";

/**
 * zatty Design System — Radio
 * One option of a group. Give every option the same `name`.
 */
const Radio = forwardRef(function Radio(
  { label, description, disabled = false, className, ...rest },
  ref,
) {
  return (
    <label className={`${styles.root} ${disabled ? styles.disabled : ""} ${className || ""}`}>
      <input ref={ref} type="radio" className={styles.input} disabled={disabled} {...rest} />
      <span className={styles.texts}>
        {label ? <span className={styles.label}>{label}</span> : null}
        {description ? <span className={styles.description}>{description}</span> : null}
      </span>
    </label>
  );
});

Radio.propTypes = {
  label: PropTypes.node,
  description: PropTypes.node,
  disabled: PropTypes.bool,
  className: PropTypes.string,
};

export { Radio };
export default Radio;
