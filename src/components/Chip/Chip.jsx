import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import styles from "./Chip.module.scss";

/**
 * zatty Design System — Chip
 * Tag / filter. With `onClick` it is a toggle button (aria-pressed),
 * with `onRemove` it shows a remove button, otherwise it is plain text.
 */
const Chip = forwardRef(function Chip(
  {
    variant = "soft",
    size = "md",
    selected = false,
    disabled = false,
    icon,
    onClick,
    onRemove,
    removeLabel = "削除",
    className,
    children,
    ...rest
  },
  ref,
) {
  const classNames = [
    styles.chip,
    styles[variant],
    styles[size],
    selected ? styles.selected : "",
    className || "",
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {icon ? (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className={styles.label}>{children}</span>
    </>
  );

  const removeButton = onRemove ? (
    <button
      type="button"
      className={styles.remove}
      aria-label={removeLabel}
      disabled={disabled}
      onClick={(event) => {
        event.stopPropagation();
        onRemove(event);
      }}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    </button>
  ) : null;

  if (onClick) {
    return (
      <span ref={ref} className={styles.wrapper}>
        <button
          type="button"
          className={classNames}
          aria-pressed={selected}
          disabled={disabled}
          onClick={onClick}
          {...rest}
        >
          {content}
        </button>
        {removeButton}
      </span>
    );
  }

  return (
    <span ref={ref} className={`${classNames} ${disabled ? styles.disabled : ""}`} {...rest}>
      {content}
      {removeButton}
    </span>
  );
});

Chip.propTypes = {
  variant: PropTypes.oneOf(["soft", "outline", "solid"]),
  size: PropTypes.oneOf(["sm", "md"]),
  /** Selected state for filter chips. */
  selected: PropTypes.bool,
  disabled: PropTypes.bool,
  icon: PropTypes.node,
  /** Makes the chip a toggle button. */
  onClick: PropTypes.func,
  /** Shows a remove button. */
  onRemove: PropTypes.func,
  removeLabel: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export { Chip };
export default Chip;
