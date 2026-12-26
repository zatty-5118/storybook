import { useCallback, useEffect, useRef, useState } from "react";
import { CircleAlert, CircleCheck, TriangleAlert } from "lucide-react";
import { Button } from "../Button/Button.jsx";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Toast.module.css";

const EXIT_DURATION_MS = 300;
const EXIT_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

const exitOffsetFor = (placement) =>
  ({
    "bottom-left": "translate(-24px, 8px)",
    "top-right": "translate(24px, -8px)",
    "top-left": "translate(-24px, -8px)",
  })[placement] ?? "translate(24px, 8px)";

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
  const toastRef = useRef(null);
  const exitAnimationsRef = useRef([]);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const open = useCallback(() => {
    window.clearTimeout(exitTimerRef.current);
    exitAnimationsRef.current.forEach((animation) => animation.cancel());
    exitAnimationsRef.current = [];
    setIsPaused(false);
    setPhase("open");
  }, []);

  const close = useCallback(() => {
    if (phaseRef.current !== "open") return;
    const duration = exitDurationMs();
    if (duration > 0 && toastRef.current) {
      exitAnimationsRef.current = [
        toastRef.current.animate(
          [
            { opacity: 1, transform: "translate(0, 0)" },
            { opacity: 0, transform: exitOffsetFor(placement) },
          ],
          { duration, easing: EXIT_EASING, fill: "forwards" },
        ),
      ];
    }
    setPhase("closing");
    window.clearTimeout(exitTimerRef.current);
    exitTimerRef.current = window.setTimeout(() => {
      setIsPaused(false);
      setPhase("closed");
    }, exitDurationMs());
  }, [placement]);

  useEffect(
    () => () => {
      window.clearTimeout(exitTimerRef.current);
      exitAnimationsRef.current.forEach((animation) => animation.cancel());
    },
    [],
  );
  const VariantIcon = variantIcons[variant];
  const isUrgent = variant === "error" || variant === "warning";
  const placementClass =
    {
      "bottom-left": styles["c-toast__panel--bottom-left"],
      "top-right": styles["c-toast__panel--top-right"],
      "top-left": styles["c-toast__panel--top-left"],
    }[placement] ?? styles["c-toast__panel--bottom-right"];
  const variantClass =
    {
      success: styles["c-toast__panel--success"],
      warning: styles["c-toast__panel--warning"],
      error: styles["c-toast__panel--error"],
    }[variant] ?? styles["c-toast__panel--info"];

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

  useEffect(() => {
    if (!isOpen || isPaused || duration <= 0) return undefined;
    timerRef.current = window.setTimeout(close, duration);
    return () => window.clearTimeout(timerRef.current);
  }, [duration, isOpen, isPaused, close]);

  return (
    <div className={styles["c-toast"]}>
      <Button
        variant="outline"
        label={triggerLabel}
        onClick={open}
      />
      {isMounted ? (
        <div
          ref={toastRef}
          role={isUrgent ? "alert" : "status"}
          aria-live={isUrgent ? "assertive" : "polite"}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className={`${styles["c-toast__panel"]} ${variantClass} ${placementClass} ${phase === "closing" ? styles["is-closing"] : ""}`}
        >
          <span className={styles["c-toast__icon"]} aria-hidden="true">
            {VariantIcon ? (
              <VariantIcon size={24} strokeWidth={2} />
            ) : (
              <Icon name="info" size={24} stroke={2} />
            )}
          </span>
          <div className={styles["c-toast__body"]}>
            <div className={styles["c-toast__title"]}>{title}</div>
            {message ? <div className={styles["c-toast__message"]}>{message}</div> : null}
            {actionLabel ? (
              <Button
                variant="ghost"
                label={actionLabel}
                className={styles["c-toast__action"]}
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
              className={styles["c-toast__close"]}
              onClick={close}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

export default Toast;
