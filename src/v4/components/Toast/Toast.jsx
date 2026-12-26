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
  warning: "info",
  error: "close",
};

/* Design tokens the banner CSS references. When the banner is
 * portaled into another document, that document may not define
 * them, so the resolved values are copied onto the portal host. */
const tokenNames = [
  "--ty-font-sans",
  "--cl-white-50",
  "--cl-gray-900",
  "--cl-info-default",
  "--cl-warning-default",
  "--cl-text-primary",
  "--cl-text-inverse",
  "--z-toast",
];

/* Copy the banner's own style rules from this document into the
 * target document head, once. The rules are matched by the hashed
 * CSS Modules class names, so they apply to the portaled banner
 * exactly as they do here. Matching by substring also picks up the
 * keyframes and the media-query rules, whose text contains the
 * class or keyframe names. */
/* Minimal critical CSS rebuilt from the hashed CSS Modules class
 * names. This is appended after any copied rules, so the banner
 * keeps its design and animation in the target document even when
 * rule collection finds nothing (for example when the host page
 * serves styles this document cannot read). Values mirror
 * Toast.module.css. */
const buildFallbackCss = () => {
  const panel = styles["c-toast__panel"];
  const icon = styles["c-toast__icon"];
  const text = styles["c-toast__text"];
  if (!panel || !icon || !text) return "";
  const variantRule = (name, color) => {
    const variant = styles[`c-toast__panel--${name}`];
    return variant
      ? `.${variant}{border-color:${color}}.${variant} .${icon}{background-color:${color}}`
      : "";
  };
  const persistent = styles["is-persistent"];
  return [
    `.${panel}{--toast-duration:3000ms;align-items:center;animation-duration:var(--toast-duration);animation-fill-mode:forwards;animation-name:c-toast-notification-in-fallback;animation-timing-function:ease-in-out;backdrop-filter:blur(12px) saturate(160%);-webkit-backdrop-filter:blur(12px) saturate(160%);background:color-mix(in srgb,var(--cl-white-50,#ffffff) 60%,transparent);border:2px solid var(--cl-info-default,#1c6692);border-radius:0 0 12px 12px;border-top:none;box-shadow:0 8px 24px rgba(0,0,0,0.15);box-sizing:border-box;color:var(--cl-text-primary,#333333);display:flex;font-family:var(--ty-font-sans,"Inter","Noto Sans JP","Zen Kaku Gothic New",sans-serif);gap:12px;left:0;margin:0;padding:calc(env(safe-area-inset-top,0px) + 14px) calc(env(safe-area-inset-right,0px) + 18px) 14px calc(env(safe-area-inset-left,0px) + 18px);pointer-events:none;position:fixed;right:0;top:0;width:100%;z-index:2147483647}`,
    persistent
      ? `.${panel}.${persistent}{animation-name:c-toast-notification-hold-fallback}`
      : "",
    `.${text}{font-size:14px;line-height:1.6;margin:0;min-width:0}`,
    `.${icon}{align-items:center;background-color:var(--cl-info-default,#1c6692);border-radius:50%;color:#ffffff;display:flex;flex-shrink:0;font-weight:700;height:28px;justify-content:center;width:28px}`,
    variantRule("info", "var(--cl-info-default,#1c6692)"),
    variantRule("success", "#2e9e5b"),
    variantRule("warning", "var(--cl-warning-default,#8a5a00)"),
    variantRule("error", "#d64545"),
    "@keyframes c-toast-notification-in-fallback{0%{opacity:0;transform:translateY(-12px)}10%{opacity:1;transform:translateY(0)}80%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(-12px)}}",
    "@keyframes c-toast-notification-hold-fallback{0%{opacity:0;transform:translateY(-12px)}10%{opacity:1;transform:translateY(0)}100%{opacity:1;transform:translateY(0)}}",
    `@media (prefers-color-scheme:dark){.${panel}{background:color-mix(in srgb,var(--cl-gray-900,#111111) 60%,transparent);color:var(--cl-text-inverse,#ffffff)}}`,
    `@media (prefers-reduced-motion:reduce){.${panel}{animation:none}}`,
  ]
    .filter(Boolean)
    .join("\n");
};

const ensureBannerStyles = (targetDocument) => {
  if (targetDocument.querySelector("style[data-toast-banner-style]")) {
    return;
  }
  const needles = [
    ...Object.values(styles),
    "c-toast",
    "c-icon",
    "c-toast-notification",
  ];
  const collected = [];
  for (const sheet of document.styleSheets) {
    let rules;
    try {
      rules = sheet.cssRules;
    } catch {
      continue;
    }
    for (const rule of rules) {
      const text = rule.cssText;
      if (text && needles.some((needle) => needle && text.includes(needle))) {
        collected.push(text);
      }
    }
  }
  const fallback = buildFallbackCss();
  if (collected.length === 0 && !fallback) return;
  const styleElement = targetDocument.createElement("style");
  styleElement.setAttribute("data-toast-banner-style", "");
  styleElement.textContent = [...collected, fallback]
    .filter(Boolean)
    .join("\n");
  (targetDocument.head ?? targetDocument.documentElement).appendChild(
    styleElement,
  );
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
        host.style.cssText =
          "position:fixed;inset:0;z-index:2147483647;margin:0;padding:0;pointer-events:none;transform:none;filter:none;perspective:none;contain:none;";
        const rootStyles = window.getComputedStyle(document.documentElement);
        for (const name of tokenNames) {
          const value = rootStyles.getPropertyValue(name).trim();
          if (value) host.style.setProperty(name, value);
        }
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
      style={{
        /* Critical positioning inline, independent of whether the
         * copied stylesheet reaches the portal document. The class
         * CSS still carries the design. */
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        width: "100%",
        zIndex: 2147483647,
        boxSizing: "border-box",
        margin: 0,
        pointerEvents: "none",
        /* Frosted glass inline too, so the portal copy cannot lose
         * it: translucent fill comes from the class CSS. */
        backdropFilter: "blur(12px) saturate(160%)",
        WebkitBackdropFilter: "blur(12px) saturate(160%)",
        ...(duration > 0 ? { "--toast-duration": `${duration}ms` } : null),
      }}
      className={`${styles["c-toast__panel"]} ${variantClass} ${
        duration <= 0 ? styles["is-persistent"] : ""
      }`}
    >
      <span className={styles["c-toast__icon"]} aria-hidden="true">
        <Icon name={variantIcons[variant] ?? "info"} size={16} stroke={3} />
      </span>
      <p className={styles["c-toast__text"]}>
        {title ? <strong>{title}</strong> : null}
        {title && message ? " " : null}
        {message}
      </p>
    </div>
  ) : null;

  return (
    <div className={styles["c-toast"]}>
      <Button variant="outline" label={triggerLabel} onClick={open} />
      {bannerNode && portalTarget
        ? createPortal(bannerNode, portalTarget)
        : null}
    </div>
  );
};

export default Toast;
