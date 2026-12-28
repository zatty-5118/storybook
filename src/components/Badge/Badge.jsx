import styles from "./Badge.module.css";

/* Small label for a state or a count. Display only; actions
 * belong to Button or Link. Styles live only in
 * Badge.module.css; this file uses class names only. */

const variantClasses = {
  default: "is-default",
  success: "is-success",
  warning: "is-warning",
  error: "is-error",
  info: "is-info",
};

export const Badge = (props) => {
  const {
    label,
    count,
    max = 99,
    variant = "default",
    dot = false,
    className = "",
  } = props;

  const text =
    count !== undefined ? (count > max ? `${max}+` : String(count)) : label;

  const badgeClasses = [
    styles["c-badge"],
    variantClasses[variant] ? styles[variantClasses[variant]] : "",
    count !== undefined ? styles["is-count"] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={badgeClasses}>
      {dot ? <span className={styles["c-badge__dot"]} aria-hidden="true" /> : null}
      {text}
    </span>
  );
};

export default Badge;
