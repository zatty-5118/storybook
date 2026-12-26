import { useEffect, useState } from "react";
import { Hash } from "lucide-react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Tag.module.css";

const variantClasses = {
  neutral: styles.neutral,
  primary: styles.primary,
  outline: styles.outline,
};

export const Tag = ({
  variant = "neutral",
  size = "md",
  label = "デザイン",
  href = "",
  selected = false,
  disabled = false,
  removable = false,
  showIcon = false,
}) => {
  const [removed, setRemoved] = useState(false);
  const [isSelected, setIsSelected] = useState(selected);

  useEffect(() => {
    setRemoved(false);
  }, [label, removable]);

  useEffect(() => {
    setIsSelected(selected);
  }, [selected]);

  if (removed) {
    return null;
  }

  const small = size === "sm";
  const classNames = [
    styles.root,
    variantClasses[variant] ?? styles.neutral,
    small ? styles.sm : styles.md,
    isSelected ? styles.selected : null,
    disabled ? styles.disabled : null,
    href || removable ? styles.interactive : null,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {showIcon ? (
        <Hash
          aria-hidden="true"
          size={small ? 14 : 16}
          strokeWidth={2}
          className={styles.icon}
        />
      ) : null}
      <span>{label}</span>
      {removable ? (
        <button
          type="button"
          aria-label={`${label}を取り除く`}
          disabled={disabled}
          onClick={() => setRemoved(true)}
          className={styles.remove}
        >
          <Icon name="close" size={14} stroke={2} />
        </button>
      ) : null}
    </>
  );

  if (href && !removable) {
    return (
      <a
        href={href}
        aria-current={isSelected ? "true" : undefined}
        aria-disabled={disabled || undefined}
        onClick={(event) => {
          event.preventDefault();
          if (!disabled) {
            setIsSelected((current) => !current);
          }
        }}
        className={classNames}
      >
        {content}
      </a>
    );
  }

  return <span className={classNames}>{content}</span>;
};

export default Tag;
