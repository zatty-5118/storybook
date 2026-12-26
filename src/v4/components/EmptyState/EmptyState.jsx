import { Bell, File, Inbox } from "lucide-react";
import { Icon } from "../Icon/Icon.jsx";
import { Link } from "../Link/Link.jsx";
import styles from "./EmptyState.module.css";

const lucideIcons = {
  inbox: Inbox,
  file: File,
  bell: Bell,
};

const iconSizes = {
  sm: 20,
  md: 24,
  lg: 32,
};

export const EmptyState = ({
  title = "まだ項目がありません",
  description = "最初の項目を作成すると、ここに表示されます。",
  icon = "inbox",
  variant = "plain",
  size = "md",
  align = "center",
  showIcon = true,
  primaryLabel = "項目を作成する",
  primaryHref = "#",
  secondaryLabel = "",
  secondaryHref = "#",
}) => {
  const LucideIcon = lucideIcons[icon];
  const iconSize = iconSizes[size] ?? iconSizes.md;
  const rootClass = [
    styles["c-empty-state"],
    variant === "card" ? styles["c-empty-state--card"] : "",
    size === "sm" ? styles["c-empty-state--sm"] : size === "lg" ? styles["c-empty-state--lg"] : "",
    align === "left" ? styles["c-empty-state--left"] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClass}>
      {showIcon ? (
        <span aria-hidden="true" className={styles["c-empty-state__icon"]}>
          {icon === "search" ? (
            <Icon name="search" size={iconSize} stroke={2} />
          ) : icon === "heart" ? (
            <Icon name="heart" size={iconSize} stroke={2} />
          ) : LucideIcon ? (
            <LucideIcon size={iconSize} strokeWidth={2} aria-hidden="true" />
          ) : (
            <Inbox size={iconSize} strokeWidth={2} aria-hidden="true" />
          )}
        </span>
      ) : null}
      <p className={styles["c-empty-state__title"]}>{title}</p>
      {description ? <p className={styles["c-empty-state__description"]}>{description}</p> : null}
      {primaryLabel || secondaryLabel ? (
        <span className={styles["c-empty-state__actions"]}>
          {primaryLabel ? (
            <Link
              variant="inverse"
              href={primaryHref}
              label={primaryLabel}
              className={`${styles["c-empty-state__action"]} ${styles["c-empty-state__action--primary"]}`}
              onClick={(event) => event.preventDefault()}
            />
          ) : null}
          {secondaryLabel ? (
            <Link
              variant="subtle"
              href={secondaryHref}
              label={secondaryLabel}
              className={`${styles["c-empty-state__action"]} ${styles["c-empty-state__action--secondary"]}`}
              onClick={(event) => event.preventDefault()}
            />
          ) : null}
        </span>
      ) : null}
    </div>
  );
};

export default EmptyState;
