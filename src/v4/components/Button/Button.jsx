import { Icon } from "../Icon/Icon.jsx";
import styles from "./Button.module.css";

const variantClasses = {
  primary: styles.primary,
  secondary: styles.secondary,
  outline: styles.outline,
  ghost: styles.ghost,
  danger: styles.danger,
};

const sizeClasses = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
};

const stateClasses = {
  hover: styles.stateHover,
  active: styles.stateActive,
  focus: styles.stateFocus,
  disabled: styles.stateDisabled,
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
    styles.root,
    variantClasses[variant] ?? styles.primary,
    sizeClasses[size] ?? styles.md,
    stateClasses[effectiveState],
    loading ? styles.loading : null,
    iconOnly ? styles.iconOnly : null,
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const iconNode = loading ? (
    <span aria-hidden="true" className={styles.spinner} />
  ) : icon ? (
    <span aria-hidden="true" className={styles.icon}>
      {icon}
    </span>
  ) : showIcon ? (
    <span aria-hidden="true" className={styles.icon}>
      <Icon name="plus" size={20} stroke={2} />
    </span>
  ) : iconOnly && !children ? (
    <span aria-hidden="true" className={styles.icon}>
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
