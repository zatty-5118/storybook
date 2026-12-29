import { Icon } from "../Icon/Icon.jsx";
import styles from "./List.module.css";

/* Items read one by one, separated by lines.
 * Notes are small annotations under the main text.
 * Styles live only in List.module.css; this file uses class names only. */

export const List = (props) => {
  const { children, variant, className = "" } = props;
  return (
    <ul
      className={[
        styles["c-list"],
        variant === "bulleted" ? styles["is-bulleted"] : "",
        variant === "numbered" ? styles["is-numbered"] : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </ul>
  );
};

export const ListItem = (props) => {
  const {
    title,
    description,
    icon,
    leading,
    trailing,
    href,
    selected = false,
    disabled = false,
    state,
    children,
    className = "",
  } = props;

  const classes = [
    styles["c-list__item"],
    href ? styles["is-clickable"] : "",
    selected ? styles["is-selected"] : "",
    disabled ? styles["is-disabled"] : "",
    state ? styles[`is-${state}`] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {leading ? (
        <span className={styles["c-list__leading"]}>{leading}</span>
      ) : icon ? (
        <span className={styles["c-list__icon"]}>
          <Icon name={icon} size={24} />
        </span>
      ) : null}
      <span className={styles["c-list__body"]}>
        {title ? <span className={styles["c-list__title"]}>{title}</span> : null}
        {description ? (
          <span className={styles["c-list__description"]}>{description}</span>
        ) : null}
        {children}
      </span>
      {trailing ? (
        <span className={styles["c-list__trailing"]}>{trailing}</span>
      ) : href ? (
        <span className={styles["c-list__arrow"]}>
          <Icon name="chevron-right" size={20} />
        </span>
      ) : null}
    </>
  );

  return (
    <li className={classes}>
      {href && !disabled ? (
        <a href={href} className={styles["c-list__link"]}>
          {content}
        </a>
      ) : (
        <div
          className={styles["c-list__link"]}
          aria-disabled={disabled || undefined}
        >
          {content}
        </div>
      )}
    </li>
  );
};

export const NoteList = (props) => {
  const { children, className = "" } = props;
  return (
    <ul
      className={[styles["c-list__notes"], className].filter(Boolean).join(" ")}
    >
      {children}
    </ul>
  );
};

export const NoteItem = (props) => {
  const { marker, variant = "default", children, className = "" } = props;
  const classes = [
    styles["c-list__note"],
    variant === "caution" ? styles["is-caution"] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <li className={classes}>
      {marker ? (
        <span className={styles["c-list__note-marker"]}>{marker}</span>
      ) : null}
      <span>{children}</span>
    </li>
  );
};

export default List;
