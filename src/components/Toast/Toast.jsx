import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "../Button/Button.jsx";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Toast.module.css";

/* Notification banner fixed to the top edge at full width, matching
 * the Genshin admin app: frosted glass, rounded bottom corners only,
 * a 28px round status icon, a 2px variant border with no top border,
 * and the notification-in keyframes (fade/slide in, hold, fade out).
 * The banner is pointer-events: none and dismisses itself, so there
 * is no close button and no in-banner action.
 *
 * The banner is portaled to the topmost same-origin document body.
 * Inside an iframe (for example a Storybook Docs canvas) position:
 * fixed would otherwise be relative to the iframe viewport, so the
 * banner would sit inside the preview frame instead of at the top
 * of the device screen. Outside an iframe the top document is this
 * document, and the portal is a plain portal to document.body. */

const variantIcons = {
  success: "check",
  info: "info",
  warning: "warning",
  error: "close",
};

/* Styles live only in Toast.module.css. When portaling into the
 * top document, the existing stylesheet nodes are cloned there so
 * the class names apply; no style is described in this file. */
const ensureBannerStyles = (targetDocument) => {
  if (targetDocument.querySelector("[data-toast-banner-style]")) return;
  const marker = targetDocument.createElement("meta");
  marker.setAttribute("data-toast-banner-style", "");
  (targetDocument.head ?? targetDocument.documentElement).appendChild(marker);
  document.head
    .querySelectorAll('style, link[rel="stylesheet"]')
    .forEach((node) => {
      (targetDocument.head ?? targetDocument.documentElement).appendChild(
        node.cloneNode(true),
      );
    });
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
  const [openCount, setOpenCount] = useState(defaultOpen ? 1 : 0);
  const [portalTarget, setPortalTarget] = useState(null);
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

  /* Resolve the portal target while open. A same-origin top
   * document gets a host element at the end of its body, the
   * banner styles in its head, and the token values on the host.
   * Cross-origin or top-level pages fall back to this document's
   * body, where the banner CSS already applies. */
  useEffect(() => {
    if (!isOpen) {
      setPortalTarget(null);
      return undefined;
    }
    let host = null;
    try {
      const topWindow = window.top;
      if (topWindow && topWindow !== window && topWindow.document?.body) {
        const topDocument = topWindow.document;
        ensureBannerStyles(topDocument);
        host = topDocument.createElement("div");
        host.setAttribute("data-toast-banner-host", "");
        host.className = "c-toast-host";
        topDocument.body.appendChild(host);
        setPortalTarget(host);
        return () => {
          host?.remove();
        };
      }
    } catch {
      host = null;
    }
    setPortalTarget(document.body);
    return undefined;
  }, [isOpen]);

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

  const bannerNode = isOpen ? (
    <div
      key={openCount}
      role={isUrgent ? "alert" : "status"}
      aria-live={isUrgent ? "assertive" : "polite"}
      className={`${styles["c-toast__panel"]} ${variantClass} ${
        duration <= 0
          ? styles["is-persistent"]
          : styles[
              `is-duration-${Math.min(10000, Math.max(500, Math.round(duration / 500) * 500))}`
            ]
      }`}
    >
      <span className={styles["c-toast__icon"]} aria-hidden="true">
        <Icon name={variantIcons[variant] ?? "info"} size={16} stroke={3} />
      </span>
      <p className={styles["c-toast__text"]}>
        {title ? <strong>{title}</strong> : null}
        {title && message ? " " : null} <br/>
        {message}
      </p>
    </div>
  ) : null;

  return (
    <div className={styles["c-toast"]}>
      <Button variant="outline" label={triggerLabel} onClick={open} disabled={isOpen} />
      {bannerNode && portalTarget
        ? createPortal(bannerNode, portalTarget)
        : null}
    </div>
  );
};

export default Toast;
