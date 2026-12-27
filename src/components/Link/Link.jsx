import { Icon } from "../Icon/Icon.jsx";
import styles from "./Link.module.css";

/* Text link that follows the surrounding font size. Variants are
 * the standard blue underlined link, a subtle body-coloured one,
 * and an inverse one for dark surfaces. External links open in a
 * new tab, carry the external icon, and announce the new tab to
 * assistive technology. Styles live only in Link.module.css;
 * this file uses class names only. */

const variantClasses = {
  subtle: "c-link--subtle",
  inverse: "c-link--inverse",
};

const stateClasses = {
  hover: "is-hover",
  active: "is-active",
  focus: "is-focus",
  visited: "is-visited",
};

export const Link = (props) => {
  const {
    href = "#",
    label,
    children,
    variant = "default",
    external = false,
    icon,
    iconPosition = "end",
    iconOnly = false,
    ariaLabel,
    disabled = false,
    state,
    className = "",
    onClick,
    ...rest
  } = props;

  const iconName = icon ?? (external ? "external" : null);
  const iconNode = iconName ? (
    <span className={styles["c-link__icon"]} aria-hidden="true">
      {typeof iconName === "string" ? (
        <Icon name={iconName} size={16} stroke={2} />
      ) : (
        iconName
      )}
    </span>
  ) : null;

  const text = iconOnly ? null : (children ?? label);
  const accessibleLabel =
    ariaLabel ?? (iconOnly && typeof label === "string" ? label : undefined);

  const classes = [
    styles["c-link"],
    variantClasses[variant] ? styles[variantClasses[variant]] : "",
    stateClasses[state] ? styles[stateClasses[state]] : "",
    disabled ? styles["is-disabled"] : "",
    iconOnly ? styles["c-link--icon-only"] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {iconPosition === "start" ? iconNode : null}
      {text}
      {iconPosition === "end" ? iconNode : null}
      {external ? (
        <span className={styles["c-link__sr-only"]}>
          （新しいタブで開きます）
        </span>
      ) : null}
    </>
  );

  if (disabled) {
    return (
      <a
        className={classes}
        aria-disabled="true"
        aria-label={accessibleLabel}
        tabIndex={-1}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <a
      className={classes}
      href={href}
      aria-label={accessibleLabel}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...rest}
    >
      {content}
    </a>
  );
};

export default Link;
