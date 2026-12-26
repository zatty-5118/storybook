import { Icon } from "../Icon/Icon.jsx";
import styles from "./Avatar.module.css";

const sizeClasses = {
  sm: styles["c-avatar--sm"],
  md: styles["c-avatar--md"],
  lg: styles["c-avatar--lg"],
  xl: styles["c-avatar--xl"],
};

const iconSizes = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
};

const shapeClasses = {
  circle: styles["c-avatar--circle"],
  rounded: styles["c-avatar--rounded"],
  square: styles["c-avatar--square"],
};

const statusClasses = {
  online: styles["c-avatar__status--online"],
  away: styles["c-avatar__status--away"],
  busy: styles["c-avatar__status--busy"],
  offline: styles["c-avatar__status--offline"],
};

const statusLabels = {
  online: "オンライン",
  away: "離席中",
  busy: "取り込み中",
  offline: "オフライン",
};

const initialsOf = (name) => {
  const trimmed = name.trim();
  if (!trimmed) {
    return "";
  }
  const parts = trimmed.split(/\s+/);
  if (parts.length > 1 && /^[A-Za-z]/.test(trimmed)) {
    return parts
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");
  }
  return trimmed.slice(0, 1);
};

export const Avatar = ({
  size = "md",
  shape = "circle",
  name = "山田 花子",
  src = "",
  status = "none",
  showIcon = false,
}) => {
  const statusLabel = statusLabels[status];
  const label = statusLabel ? `${name}、${statusLabel}` : name;
  const classNames = [
    styles["c-avatar"],
    sizeClasses[size] ?? styles["c-avatar--md"],
    shapeClasses[shape] ?? styles["c-avatar--circle"],
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span role="img" aria-label={label} className={classNames}>
      {src ? (
        <img src={src} alt="" className={styles["c-avatar__image"]} />
      ) : showIcon ? (
        <Icon name="user" size={iconSizes[size] ?? 20} stroke={2} />
      ) : (
        <span aria-hidden="true">{initialsOf(name)}</span>
      )}
      {statusLabel ? (
        <span
          aria-hidden="true"
          className={`${styles["c-avatar__status"]} ${statusClasses[status]}`}
        />
      ) : null}
    </span>
  );
};

export default Avatar;
