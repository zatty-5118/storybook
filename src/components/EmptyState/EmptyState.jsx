import { Icon } from "../Icon/Icon.jsx";
import styles from "./EmptyState.module.css";

/* Nothing to show yet, with a way forward.
 * Styles live only in EmptyState.module.css; this file uses class names only. */

export const EmptyState = (props) => {
  const {
    icon = "info",
    title = "まだ何もありません",
    description,
    action,
    children,
    className = "",
  } = props;

  return (
    <div
      className={[styles["c-empty-state"], className].filter(Boolean).join(" ")}
    >
      <span className={styles["c-empty-state__icon"]}>
        <Icon name={icon} size={32} />
      </span>
      <p className={styles["c-empty-state__title"]}>{title}</p>
      {description ? (
        <p className={styles["c-empty-state__description"]}>{description}</p>
      ) : null}
      {children}
      {action ? (
        <div className={styles["c-empty-state__action"]}>{action}</div>
      ) : null}
    </div>
  );
};

export default EmptyState;
