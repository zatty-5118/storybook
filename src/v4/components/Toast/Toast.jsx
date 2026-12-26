import { useEffect, useRef, useState } from "react";
import { CircleAlert, CircleCheck, TriangleAlert } from "lucide-react";
import { Button } from "../Button/Button.jsx";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Toast.module.css";

const EXIT_DURATION_MS = 150;

const exitDurationMs = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? 0
    : EXIT_DURATION_MS;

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
  const [phase, setPhase] = useState(defaultOpen ? "open" : "closed");
  const isOpen = phase === "open";
  const isMounted = phase !== "closed";
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);
  const exitTimerRef = useRef(null);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const open = () => {
    window.clearTimeout(exitTimerRef.current);
    setIsPaused(false);
    setPhase("open");
  };

  const close = () => {
    if (phaseRef.current !== "open") return;
    setPhase("closing");
    window.clearTimeout(exitTimerRef.current);
    exitTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
      setPhase("closed");
    }, exitDurationMs());
  };

  useEffect(
    () => () => window.clearTimeout(exitTimerRef.current),
    [],
  );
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
  }, [defaultOpen]);

  useEffect(() => {
    if (!isOpen || isPaused || duration <= 0) return undefined;
    timerRef.current = window.setTimeout(close, duration);
    return () => window.clearTimeout(timerRef.current);
  }, [duration, isOpen, isPaused]);

  return (
    <div className={styles.root}>
      <Button
        variant="outline"
        label={triggerLabel}
        onClick={open}
      />
      {isMounted ? (
        <div
          role={isUrgent ? "alert" : "status"}
          aria-live={isUrgent ? "assertive" : "polite"}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className={`${styles.toast} ${variantClass} ${placementClass} ${phase === "closing" ? styles.toastClosing : ""}`}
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
                onClick={close}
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
              onClick={close}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

export default Toast;
