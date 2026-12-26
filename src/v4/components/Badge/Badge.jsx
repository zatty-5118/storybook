import { Sparkles, Tag, TriangleAlert } from "lucide-react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Badge.module.css";

const variantClasses = {
  neutral: styles["c-badge--neutral"],
  primary: styles["c-badge--primary"],
  success: styles["c-badge--success"],
  warning: styles["c-badge--warning"],
  error: styles["c-badge--error"],
  info: styles["c-badge--info"],
};

const appearanceClasses = {
  solid: styles["c-badge--solid"],
  soft: styles["c-badge--soft"],
  outline: styles["c-badge--outline"],
};

const directIcons = {
  neutral: Tag,
  primary: Sparkles,
  warning: TriangleAlert,
};

const iconNames = {
  success: "check",
  error: "close",
  info: "info",
};

export const Badge = ({
  variant = "neutral",
  appearance = "soft",
  size = "md",
  label = "新着",
  showDot = false,
  showIcon = false,
}) => {
  const small = size === "sm";
  const DirectIcon = directIcons[variant];
  const classNames = [
    styles["c-badge"],
    variantClasses[variant] ?? styles["c-badge--neutral"],
    appearanceClasses[appearance] ?? styles["c-badge--soft"],
    small ? styles["c-badge--sm"] : styles["c-badge--md"],
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <span className={classNames}>
      {showDot ? <span aria-hidden="true" className={styles["c-badge__dot"]} /> : null}
      {showIcon ? (
        DirectIcon ? (
          <DirectIcon
            aria-hidden="true"
            size={small ? 14 : 16}
            strokeWidth={2}
            className={styles["c-badge__icon"]}
          />
        ) : (
          <Icon
            name={iconNames[variant] ?? "info"}
            size={small ? 14 : 16}
            stroke={2}
          />
        )
      ) : null}
      {label}
    </span>
  );
};

export default Badge;
