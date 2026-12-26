import { useEffect, useRef, useState } from "react";
import { CircleAlert, CircleCheck, TriangleAlert } from "lucide-react";
import { Button } from "../Button/Button.jsx";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Toast.module.css";

const variantIcons = {
  success: CircleCheck,
  warning: TriangleAlert,
  error: CircleAlert,
};

export const Toast = ({
  title = "保存しました",
  message = "入力した内容を保存しました。",
  triggerLabel = "通知を表示",
  actionLabel = "",
  variant = "success",
  placement = "bottom-right",
  duration = 5000,
  defaultOpen = false,
  showCloseButton = true,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);
  const VariantIcon = variantIcons[variant];
  const isUrgent = variant === "error" || variant === "warning";
  const placementClass =
    {
      "bottom-left": styles.bottomLeft,
      "top-right": styles.topRight,
      "top-left": styles.topLeft,
    }[placement] ?? styles.bottomRight;
  const variantClass =
    {
      success: styles.success,
      warning: styles.warning,
      error: styles.error,
    }[variant] ?? styles.info;

  useEffect(() => {
    setIsOpen(defaultOpen);
  }, [defaultOpen]);

  useEffect(() => {
    if (!isOpen || isPaused || duration <= 0) return undefined;
    timerRef.current = window.setTimeout(() => setIsOpen(false), duration);
    return () => window.clearTimeout(timerRef.current);
  }, [duration, isOpen, isPaused]);

  return (
    <div className={styles.root}>
      <Button
        variant="outline"
        label={triggerLabel}
        onClick={() => setIsOpen(true)}
      />
      {isOpen ? (
        <div
          role={isUrgent ? "alert" : "status"}
          aria-live={isUrgent ? "assertive" : "polite"}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className={`${styles.toast} ${variantClass} ${placementClass}`}
        >
          <span className={styles.icon} aria-hidden="true">
            {VariantIcon ? (
              <VariantIcon size={24} strokeWidth={2} />
            ) : (
              <Icon name="info" size={24} stroke={2} />
            )}
          </span>
          <div className={styles.body}>
            <div className={styles.title}>{title}</div>
            {message ? <div className={styles.message}>{message}</div> : null}
            {actionLabel ? (
              <Button
                variant="ghost"
                label={actionLabel}
                className={styles.action}
                onClick={() => setIsOpen(false)}
              />
            ) : null}
          </div>
          {showCloseButton ? (
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              icon={<Icon name="close" size={20} stroke={2} />}
              ariaLabel="通知を閉じる"
              className={styles.close}
              onClick={() => setIsOpen(false)}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

export default Toast;
