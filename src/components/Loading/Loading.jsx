import styles from "./Loading.module.css";

/* Waiting state while content is being prepared.
 * Styles live only in Loading.module.css; this file uses class names only. */

export const Loading = (props) => {
  const {
    label = "読み込み中",
    size = "md",
    variant = "spinner",
    fullScreen = false,
    className = "",
  } = props;

  if (variant === "skeleton") {
    return (
      <div
        role="status"
        aria-label={label}
        className={[styles["c-loading__skeleton"], className]
          .filter(Boolean)
          .join(" ")}
      >
        <span className={styles["c-loading__skeleton-media"]} />
        <span className={styles["c-loading__skeleton-line"]} />
        <span
          className={[
            styles["c-loading__skeleton-line"],
            styles["is-short"],
          ].join(" ")}
        />
        <span
          className={[
            styles["c-loading__skeleton-line"],
            styles["is-medium"],
          ].join(" ")}
        />
      </div>
    );
  }

  const classes = [
    styles["c-loading"],
    styles[`is-${size}`],
    fullScreen ? styles["is-full-screen"] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div role="status" aria-label={label} className={classes}>
      <span className={styles["c-loading__spinner"]} aria-hidden="true" />
      {label ? <span className={styles["c-loading__label"]}>{label}</span> : null}
    </div>
  );
};

export default Loading;
