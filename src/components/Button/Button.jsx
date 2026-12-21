import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import styles from "./Button.module.scss";

/**
 * zatty Design System — Button
 *
 * Appearance (colour, radius, shadow, font) comes from the theme tokens.
 * The component itself only decides structure, variant, size and state.
 * With `href` it renders as a link, otherwise as a button.
 */
const Button = forwardRef(function Button(
  {
    variant = "primary",
    size = "md",
    leftIcon,
    rightIcon,
    loading = false,
    disabled = false,
    fullWidth = false,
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
  const classNames = [
    styles.button,
    styles[variant],
    styles[size],
    fullWidth ? styles.fullWidth : "",
    loading ? styles.loading : "",
    className || "",
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {loading ? <span className={styles.spinner} aria-hidden="true" /> : null}
      {!loading && leftIcon ? (
        <span className={styles.icon} aria-hidden="true">
          {leftIcon}
        </span>
      ) : null}
      <span className={styles.label}>{children}</span>
      {!loading && rightIcon ? (
        <span className={styles.icon} aria-hidden="true">
          {rightIcon}
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <a
        ref={ref}
        className={classNames}
        href={isDisabled ? undefined : href}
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
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onClick={onClick}
      {...rest}
    >
      {content}
    </button>
  );
});

Button.propTypes = {
  /** Visual emphasis. Colour itself comes from the theme. */
  variant: PropTypes.oneOf(["primary", "secondary", "outline", "ghost", "danger"]),
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  leftIcon: PropTypes.node,
  rightIcon: PropTypes.node,
  /** Shows a spinner and blocks interaction without changing width. */
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
  fullWidth: PropTypes.bool,
  /** When set, renders as a link instead of a button. */
  href: PropTypes.string,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
};

export { Button };
export default Button;
