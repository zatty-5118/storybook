import { Icon } from "../Icon/Icon.jsx";
import styles from "./Tag.module.css";

/* Label for a category or a chosen filter. It can be plain,
 * removable, or selectable. Styles live only in
 * Tag.module.css; this file uses class names only. */

const variantClasses = {
  soft: "is-soft",
  outline: "is-outline",
  filled: "is-filled",
};

const stateClasses = {
  hover: "is-hover",
  focus: "is-focus",
};

export const Tag = (props) => {
  const {
    label,
    variant = "soft",
    selected = false,
    selectable = false,
    onSelect,
    onRemove,
    disabled = false,
    state,
    className = "",
  } = props;

  const tagClasses = [
    styles["c-tag"],
    variantClasses[variant] ? styles[variantClasses[variant]] : "",
    selected ? styles["is-selected"] : "",
    disabled ? styles["is-disabled"] : "",
    stateClasses[state] ? styles[stateClasses[state]] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const removeButton = onRemove ? (
    <button
      type="button"
      className={styles["c-tag__remove"]}
      aria-label={`${label}を外す`}
      disabled={disabled}
      onClick={onRemove}
    >
      <Icon name="close" size={14} />
    </button>
  ) : null;

  if (selectable) {
    return (
      <button
        type="button"
        className={tagClasses}
        aria-pressed={selected}
        disabled={disabled}
        onClick={onSelect}
      >
        {label}
        {removeButton}
      </button>
    );
  }

  return (
    <span className={tagClasses}>
      {label}
      {removeButton}
    </span>
  );
};

export default Tag;
