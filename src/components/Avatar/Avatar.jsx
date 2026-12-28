import styles from "./Avatar.module.css";

/* Person marker with initials, an optional status dot, and a
 * group form that overlaps several avatars. Styles live only
 * in Avatar.module.css; this file uses class names only. */

const sizeClasses = {
  sm: "is-sm",
  md: "is-md",
  lg: "is-lg",
  xl: "is-xl",
};

const colorClasses = {
  blue: "is-blue",
  green: "is-green",
  amber: "is-amber",
  red: "is-red",
  purple: "is-purple",
};

const statusClasses = {
  online: "is-online",
  away: "is-away",
  offline: "is-offline",
};

export const Avatar = (props) => {
  const {
    name,
    initials,
    size = "md",
    shape = "circle",
    color = "blue",
    status,
    className = "",
  } = props;

  const text = initials ?? (name ? name.slice(0, 1) : "?");

  const avatarClasses = [
    styles["c-avatar"],
    sizeClasses[size] ? styles[sizeClasses[size]] : "",
    shape === "square" ? styles["is-square"] : "",
    colorClasses[color] ? styles[colorClasses[color]] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={avatarClasses} role="img" aria-label={name ?? text}>
      <span aria-hidden="true">{text}</span>
      {status ? (
        <span
          className={[
            styles["c-avatar__status"],
            statusClasses[status] ? styles[statusClasses[status]] : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-hidden="true"
        />
      ) : null}
    </span>
  );
};

export const AvatarGroup = ({ children, max, total }) => {
  const items = Array.isArray(children) ? children : [children];
  const shown = max ? items.slice(0, max) : items;
  const rest = total !== undefined ? total - shown.length : items.length - shown.length;

  return (
    <span className={styles["c-avatar-group"]}>
      {shown}
      {rest > 0 ? (
        <span className={styles["c-avatar-group__more"]}>+{rest}</span>
      ) : null}
    </span>
  );
};

export default Avatar;
