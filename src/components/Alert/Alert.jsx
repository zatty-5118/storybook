import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Alert.module.scss";

const iconNames = {
  info: "info",
  success: "success",
  warning: "warning",
  danger: "error",
};

/**
 * zatty Design System — Alert
 * Inline notice that stays on the page. Use Toast for transient messages.
 */
const Alert = forwardRef(function Alert(
  { variant = "info", title, onClose, className, children, ...rest },
  ref,
) {
  const classNames = [styles.alert, styles[variant], className || ""].filter(Boolean).join(" ");
  return (
    <div ref={ref} className={classNames} role={variant === "danger" ? "alert" : "status"} {...rest}>
      <span className={styles.icon}>
        <Icon name={iconNames[variant]} size={20} />
      </span>
      <div className={styles.texts}>
        {title ? <p className={styles.title}>{title}</p> : null}
        {children ? <div className={styles.body}>{children}</div> : null}
      </div>
      {onClose ? (
        <button type="button" className={styles.close} aria-label="閉じる" onClick={onClose}>
          <Icon name="close" size={14} />
        </button>
      ) : null}
    </div>
  );
});

Alert.propTypes = {
  variant: PropTypes.oneOf(["info", "success", "warning", "danger"]),
  title: PropTypes.node,
  onClose: PropTypes.func,
  className: PropTypes.string,
  children: PropTypes.node,
};

export { Alert };
export default Alert;
