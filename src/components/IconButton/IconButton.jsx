import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import styles from "./IconButton.module.scss";

/**
 * zatty Design System — IconButton
 * Icon-only action. `label` is required and becomes the accessible name.
 */
const IconButton = forwardRef(function IconButton(
  {
    label,
    variant = "ghost",
    size = "md",
    loading = false,
    disabled = false,
    href,
    type = "button",
    className,
    children,
    onClick,
    ...rest
  },
  ref,
) {
  const isDisabled = disabled || loading;
  const classNames = [styles.iconButton, styles[variant], styles[size], className || ""]
    .filter(Boolean)
    .join(" ");
  const content = loading ? (
    <span className={styles.spinner} aria-hidden="true" />
  ) : (
    <span className={styles.icon} aria-hidden="true">
      {children}
    </span>
  );

  if (href) {
    return (
      <a
        ref={ref}
        className={classNames}
        href={isDisabled ? undefined : href}
        aria-label={label}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        onClick={isDisabled ? (event) => event.preventDefault() : onClick}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      className={classNames}
      aria-label={label}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onClick={onClick}
      {...rest}
    >
      {content}
    </button>
  );
});

IconButton.propTypes = {
  /** Accessible name. Required because there is no visible text. */
  label: PropTypes.string.isRequired,
  variant: PropTypes.oneOf(["primary", "secondary", "outline", "ghost"]),
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
  href: PropTypes.string,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
};

export { IconButton };
export default IconButton;
