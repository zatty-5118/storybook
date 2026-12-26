import { Sparkles, Tag, TriangleAlert } from "lucide-react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Badge.module.css";

const variantClasses = {
  neutral: styles.neutral,
  primary: styles.primary,
  success: styles.success,
  warning: styles.warning,
  error: styles.error,
  info: styles.info,
};

const appearanceClasses = {
  solid: styles.solid,
  soft: styles.soft,
  outline: styles.outline,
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
    styles.root,
    variantClasses[variant] ?? styles.neutral,
    appearanceClasses[appearance] ?? styles.soft,
    small ? styles.sm : styles.md,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <span className={classNames}>
      {showDot ? <span aria-hidden="true" className={styles.dot} /> : null}
      {showIcon ? (
        DirectIcon ? (
          <DirectIcon
            aria-hidden="true"
            size={small ? 14 : 16}
            strokeWidth={2}
            className={styles.icon}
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
