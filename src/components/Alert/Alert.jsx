import { useState } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Alert.module.css";

/* A notice that stays in the page.
 * The body is passed as children. Styles live only in
 * Alert.module.css; this file uses class names only. */

const variantClasses = {
  default: "is-default",
  success: "is-success",
  warning: "is-warning",
  error: "is-error",
  info: "is-info",
};

const variantIcons = {
  default: "info",
  success: "success",
  warning: "warning",
  error: "error",
  info: "info",
};

export const Alert = (props) => {
  const {
    title,
    variant = "default",
    action,
    dismissible = false,
    onClose,
    children,
    className = "",
  } = props;

  const [closed, setClosed] = useState(false);

  if (closed) {
    return null;
  }

  const rootClasses = [
    styles["c-alert"],
    variantClasses[variant] ? styles[variantClasses[variant]] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const close = () => {
    setClosed(true);
    onClose?.();
  };

  return (
    <div
      className={rootClasses}
      role={variant === "error" || variant === "warning" ? "alert" : "status"}
    >
      <span className={styles["c-alert__icon"]} aria-hidden="true">
        <Icon name={variantIcons[variant] ?? "info"} size={24} stroke={2} />
      </span>
      <div className={styles["c-alert__body"]}>
        {title ? <p className={styles["c-alert__title"]}>{title}</p> : null}
        {children ? (
          <div className={styles["c-alert__text"]}>{children}</div>
        ) : null}
        {action ? <div className={styles["c-alert__action"]}>{action}</div> : null}
      </div>
      {dismissible ? (
        <button
          type="button"
          className={styles["c-alert__close"]}
          aria-label="閉じる"
          onClick={close}
        >
          <Icon name="close" size={20} stroke={2} />
        </button>
      ) : null}
    </div>
  );
};

export default Alert;
