import { Icon } from "../Icon/Icon.jsx";
import styles from "./Button.module.css";

const variantClasses = {
  primary: styles["c-button--primary"],
  secondary: styles["c-button--secondary"],
  outline: styles["c-button--outline"],
  ghost: styles["c-button--ghost"],
  danger: styles["c-button--danger"],
  inverse: styles["c-button--inverse"],
};

const sizeClasses = {
  sm: styles["c-button--sm"],
  md: styles["c-button--md"],
  lg: styles["c-button--lg"],
};

const stateClasses = {
  hover: styles["is-hover"],
  active: styles["is-active"],
  focus: styles["is-focus"],
  disabled: styles["is-disabled"],
};

export const Button = ({
  variant = "primary",
  size = "md",
  label,
  children,
  disabled = false,
  loading = false,
  showIcon = false,
  state = "default",
  type = "button",
  onClick,
  icon,
  iconOnly = false,
  ariaLabel,
  className,
  ...rest
}) => {
  const isDisabled = disabled || loading;
  const effectiveState = isDisabled && !loading ? "disabled" : state;
  const classNames = [
    styles["c-button"],
    variantClasses[variant] ?? styles["c-button--primary"],
    sizeClasses[size] ?? styles["c-button--md"],
    stateClasses[effectiveState],
    loading ? styles["c-button--loading"] : null,
    iconOnly ? styles["c-button--icon-only"] : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const iconNode = loading ? (
    <span aria-hidden="true" className={styles["c-button__spinner"]} />
  ) : icon ? (
    <span aria-hidden="true" className={styles["c-button__icon"]}>
      {icon}
    </span>
  ) : showIcon ? (
    <span aria-hidden="true" className={styles["c-button__icon"]}>
      <Icon name="plus" size={20} stroke={2} />
    </span>
  ) : iconOnly && !children ? (
    <span aria-hidden="true" className={styles["c-button__icon"]}>
      <Icon name="plus" size={20} stroke={2} />
    </span>
  ) : null;
  return (
    <button
      {...rest}
      type={type}
      disabled={isDisabled}
      aria-busy={loading ? "true" : rest["aria-busy"]}
      aria-label={
        ariaLabel ??
        rest["aria-label"] ??
        (iconOnly && typeof label === "string" ? label : undefined)
      }
      onClick={onClick}
      className={classNames}
    >
      {iconNode}
      {iconOnly
        ? iconNode
          ? null
          : children
        : loading
          ? "送信中…"
          : (children ?? label ?? "保存する")}
    </button>
  );
};

export default Button;
