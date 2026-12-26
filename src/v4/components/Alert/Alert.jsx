import { useEffect, useState } from "react";
import { CircleAlert, CircleCheck, TriangleAlert } from "lucide-react";
import { Button } from "../Button/Button.jsx";
import { Icon } from "../Icon/Icon.jsx";
import { Link } from "../Link/Link.jsx";
import styles from "./Alert.module.css";

const variantIcons = {
  success: CircleCheck,
  warning: TriangleAlert,
  error: CircleAlert,
};

export const Alert = ({
  title = "入力内容を確認してください",
  message = "未入力の項目が2件あります。示された項目を入力してください。",
  variant = "warning",
  appearance = "soft",
  actionLabel = "",
  actionHref = "#",
  dismissible = true,
  showIcon = true,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const VariantIcon = variantIcons[variant];
  const isSolid = appearance === "solid";
  const isUrgent = variant === "error" || variant === "warning";
  const variantClass =
    {
      success: styles["c-alert--success"],
      warning: styles["c-alert--warning"],
      error: styles["c-alert--error"],
    }[variant] ?? styles["c-alert--info"];
  const appearanceClass =
    {
      solid: styles["c-alert--solid"],
      outline: styles["c-alert--outline"],
    }[appearance] ?? "";

  useEffect(() => {
    setIsVisible(true);
  }, [appearance, dismissible, message, title, variant]);

  if (!isVisible) return null;

  return (
    <div
      role={isUrgent ? "alert" : "status"}
      className={`${styles["c-alert"]} ${variantClass} ${appearanceClass}`}
    >
      {showIcon ? (
        <span className={styles["c-alert__icon"]} aria-hidden="true">
          {VariantIcon ? (
            <VariantIcon size={24} strokeWidth={2} />
          ) : (
            <Icon name="info" size={24} stroke={2} />
          )}
        </span>
      ) : null}
      <div className={styles["c-alert__body"]}>
        <div className={styles["c-alert__title"]}>{title}</div>
        {message ? <div className={styles["c-alert__message"]}>{message}</div> : null}
        {actionLabel ? (
          <Link
            variant={isSolid ? "inverse" : "subtle"}
            href={actionHref}
            label={actionLabel}
            className={styles["c-alert__action"]}
            onClick={(event) => event.preventDefault()}
          />
        ) : null}
      </div>
      {dismissible ? (
        <Button
          variant="ghost"
          size="sm"
          iconOnly
          icon={<Icon name="close" size={20} stroke={2} />}
          ariaLabel={`「${title}」を閉じる`}
          className={styles["c-alert__close"]}
          onClick={() => setIsVisible(false)}
        />
      ) : null}
    </div>
  );
};

export default Alert;
