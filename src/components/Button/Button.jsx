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

const iconSizes = {
  sm: 16,
  md: 20,
  lg: 24,
};

/* Storybookで状態を見せるためのクラス。
 * 実際のホバー・押下・フォーカスはCSSの疑似クラスで表す。 */
const stateClasses = {
  hover: styles["is-hover"],
  active: styles["is-active"],
  focus: styles["is-focus"],
};

export const Button = ({
  variant = "primary",
  size = "md",
  label,
  children,
  disabled = false,
  loading = false,
  icon,
  iconOnly = false,
  ariaLabel,
  state = "default",
  type = "button",
  onClick,
  className,
  ...rest
}) => {
  const isDisabled = disabled || loading;
  const classNames = [
    styles["c-button"],
    variantClasses[variant] ?? styles["c-button--primary"],
    sizeClasses[size] ?? styles["c-button--md"],
    stateClasses[state],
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
      {typeof icon === "string" ? (
        <Icon name={icon} size={iconSizes[size] ?? 20} stroke={2} />
      ) : (
        icon
      )}
    </span>
  ) : null;

  const text = children ?? label ?? "保存する";

  return (
    <button
      {...rest}
      type={type}
      disabled={isDisabled}
      aria-busy={loading ? "true" : rest["aria-busy"]}
      aria-label={
        ariaLabel ??
        rest["aria-label"] ??
        (iconOnly && typeof text === "string" ? text : undefined)
      }
      onClick={onClick}
      className={classNames}
    >
      {iconNode}
      {iconOnly ? null : text}
    </button>
  );
};

export default Button;
