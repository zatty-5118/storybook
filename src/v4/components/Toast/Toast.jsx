import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "../Button/Button.jsx";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Toast.module.css";

/* Notification banner fixed to the top edge at full width, matching
 * the Genshin admin app: frosted glass, rounded bottom corners only,
 * a 28px round status icon, a 2px variant border with no top border,
 * and the notification-in keyframes (fade/slide in, hold, fade out).
 * The banner is pointer-events: none and dismisses itself, so there
 * is no close button and no in-banner action. */

const variantIcons = {
  success: "check",
  info: "info",
  warning: "info",
  error: "close",
};

/* Deprecated props (actionLabel, placement, showCloseButton) are
 * accepted for backward compatibility and ignored: the banner is
 * always fixed to the top edge, dismisses itself, and has no
 * in-banner action or close button. They are simply not read. */
export const Toast = (props) => {
  const {
    title = "保存しました",
    message = "入力した内容を保存しました。",
    triggerLabel = "通知を表示",
    variant = "success",
    duration = 3000,
    defaultOpen = false,
  } = props;
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [openCount, setOpenCount] = useState(0);
  const timerRef = useRef(null);

  const open = useCallback(() => {
    window.clearTimeout(timerRef.current);
    setOpenCount((count) => count + 1);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    window.clearTimeout(timerRef.current);
    setIsOpen(false);
  }, []);

  const isFirstDefaultOpenRef = useRef(true);
  useEffect(() => {
    if (isFirstDefaultOpenRef.current) {
      isFirstDefaultOpenRef.current = false;
      return;
    }
    if (defaultOpen) {
      open();
    } else {
      close();
    }
  }, [defaultOpen, open, close]);

  /* The keyframes themselves fade the banner out at 100%, so the
   * unmount timer matches the animation duration. A duration of 0
   * keeps the banner up (enter-and-hold keyframes). */
  useEffect(() => {
    if (!isOpen || duration <= 0) return undefined;
    timerRef.current = window.setTimeout(close, duration);
    return () => window.clearTimeout(timerRef.current);
  }, [duration, isOpen, openCount, close]);

  const isUrgent = variant === "error" || variant === "warning";
  const variantClass =
    {
      success: styles["c-toast__panel--success"],
      warning: styles["c-toast__panel--warning"],
      error: styles["c-toast__panel--error"],
    }[variant] ?? styles["c-toast__panel--info"];

  return (
    <div className={styles["c-toast"]}>
      <Button variant="outline" label={triggerLabel} onClick={open} />
      {isOpen ? (
        <div
          key={openCount}
          role={isUrgent ? "alert" : "status"}
          aria-live={isUrgent ? "assertive" : "polite"}
          style={
            duration > 0
              ? { "--toast-duration": `${duration}ms` }
              : undefined
          }
          className={`${styles["c-toast__panel"]} ${variantClass} ${
            duration <= 0 ? styles["is-persistent"] : ""
          }`}
        >
          <span className={styles["c-toast__icon"]} aria-hidden="true">
            <Icon
              name={variantIcons[variant] ?? "info"}
              size={16}
              stroke={3}
            />
          </span>
          <p className={styles["c-toast__text"]}>
            {title ? <strong>{title}</strong> : null}
            {title && message ? " " : null}
            {message}
          </p>
        </div>
      ) : null}
    </div>
  );
};

export default Toast;
