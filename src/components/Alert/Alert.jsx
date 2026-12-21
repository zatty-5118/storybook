import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import styles from "./Alert.module.scss";

const icons = {
  info: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5" />
      <path d="M12 8h.01" />
    </svg>
  ),
  success: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.5 2.5 2.5 4.5-5" />
    </svg>
  ),
  warning: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4 2.5 20h19L12 4Z" />
      <path d="M12 10v4" />
      <path d="M12 17h.01" />
    </svg>
  ),
  danger: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m9 9 6 6M15 9l-6 6" />
    </svg>
  ),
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
      <span className={styles.icon}>{icons[variant]}</span>
      <div className={styles.texts}>
        {title ? <p className={styles.title}>{title}</p> : null}
        {children ? <div className={styles.body}>{children}</div> : null}
      </div>
      {onClose ? (
        <button type="button" className={styles.close} aria-label="閉じる" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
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
