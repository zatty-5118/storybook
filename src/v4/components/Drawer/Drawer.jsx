import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "../Button/Button.jsx";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Drawer.module.css";

const EXIT_DURATION_MS = 350;
const EXIT_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

const exitTransformFor = (placement) =>
  ({
    left: "translateX(-100%)",
    bottom: "translateY(100%)",
  })[placement] ?? "translateX(100%)";

const exitDurationMs = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? 0
    : EXIT_DURATION_MS;

const sizeClassNames = {
  sm: styles["c-drawer__panel--sm"],
  md: styles["c-drawer__panel--md"],
  lg: styles["c-drawer__panel--lg"],
};

const placementClassNames = {
  right: styles["c-drawer__panel--right"],
  left: styles["c-drawer__panel--left"],
  bottom: styles["c-drawer__panel--bottom"],
};

export const Drawer = ({
  title = "絞り込み",
  content = "条件を選ぶと、一覧の表示が変わります。条件はあとから変更できます。",
  triggerLabel = "ドロワーを開く",
  primaryLabel = "条件を適用する",
  secondaryLabel = "キャンセル",
  placement = "right",
  size = "md",
  defaultOpen = false,
  closeOnBackdrop = true,
  showCloseButton = true,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const titleId = `c-drawer-${generatedId}-title`;
  const bodyId = `c-drawer-${generatedId}-body`;
  const [phase, setPhase] = useState(defaultOpen ? "open" : "closed");
  const isOpen = phase === "open";
  const isMounted = phase !== "closed";
  const [portalTarget, setPortalTarget] = useState(null);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const backdropRef = useRef(null);
  const exitAnimationsRef = useRef([]);
  const wasOpenRef = useRef(false);
  const exitTimerRef = useRef(null);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const open = useCallback(() => {
    window.clearTimeout(exitTimerRef.current);
    exitAnimationsRef.current.forEach((animation) => animation.cancel());
    exitAnimationsRef.current = [];
    setPhase("open");
  }, []);

  const close = useCallback(() => {
    if (phaseRef.current !== "open") return;
    const duration = exitDurationMs();
    if (duration > 0) {
      const options = { duration, easing: EXIT_EASING, fill: "forwards" };
      exitAnimationsRef.current = [
        backdropRef.current?.animate(
          [{ opacity: 1 }, { opacity: 0 }],
          options,
        ),
        panelRef.current?.animate(
          [
            { transform: "translate(0, 0)" },
            { transform: exitTransformFor(placement) },
          ],
          options,
        ),
      ].filter(Boolean);
    }
    setPhase("closing");
    window.clearTimeout(exitTimerRef.current);
    exitTimerRef.current = window.setTimeout(
      () => setPhase("closed"),
      exitDurationMs(),
    );
  }, [placement]);

  useEffect(
    () => () => {
      window.clearTimeout(exitTimerRef.current);
      exitAnimationsRef.current.forEach((animation) => animation.cancel());
    },
    [],
  );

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

  // iframeの中で開いても、デバイス全体に表示する。
  // 同一オリジンの親ウィンドウがあれば、そのbodyへポータルで描画する。
  useEffect(() => {
    if (!isMounted) {
      setPortalTarget(null);
      return undefined;
    }
    let host = null;
    try {
      const topWindow = window.top;
      if (topWindow && topWindow !== window && topWindow.document?.body) {
        const topDocument = topWindow.document;
        host = topDocument.createElement("div");
        host.setAttribute("data-drawer-fullscreen-host", "");
        host.style.cssText =
          "position:fixed;inset:0;z-index:2147483647;margin:0;padding:0;";
        const shadow = host.attachShadow({ mode: "open" });
        document.head
          .querySelectorAll('style, link[rel="stylesheet"]')
          .forEach((node) => {
            shadow.appendChild(node.cloneNode(true));
          });
        const container = topDocument.createElement("div");
        shadow.appendChild(container);
        topDocument.body.appendChild(host);
        setPortalTarget(container);
      }
    } catch {
      host = null;
      setPortalTarget(null);
    }
    return () => {
      host?.remove();
    };
  }, [isMounted]);

  useEffect(() => {
    if (!isMounted) {
      if (wasOpenRef.current) {
        const triggerButton =
          triggerRef.current?.querySelector("button") ?? triggerRef.current;
        triggerButton?.focus();
      }
      wasOpenRef.current = false;
      return undefined;
    }
    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let topDocument = null;
    let previousTopOverflow = "";
    try {
      if (window.top && window.top !== window) {
        topDocument = window.top.document;
        previousTopOverflow = topDocument.body.style.overflow;
        topDocument.body.style.overflow = "hidden";
      }
    } catch {
      topDocument = null;
    }
    const panel = panelRef.current;
    if (phase === "open") {
      const focusable = panel?.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      (focusable?.[0] ?? panel)?.focus();
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const items = Array.from(
        panel.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const activeElement =
        panel.getRootNode()?.activeElement ?? document.activeElement;
      if (event.shiftKey && activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    topDocument?.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (topDocument) topDocument.body.style.overflow = previousTopOverflow;
      document.removeEventListener("keydown", onKeyDown);
      topDocument?.removeEventListener("keydown", onKeyDown);
    };
  }, [isMounted, phase, portalTarget, close]);
  const panelClassName = [
    styles["c-drawer__panel"],
    placementClassNames[placement] ?? placementClassNames.right,
    placement === "bottom"
      ? ""
      : (sizeClassNames[size] ?? sizeClassNames.md),
  ]
    .filter(Boolean)
    .join(" ");

  const drawerNode = isMounted ? (
        <div
          ref={backdropRef}
          onMouseDown={(event) => {
            if (closeOnBackdrop && event.target === event.currentTarget) close();
          }}
          className={`${styles["c-drawer__backdrop"]} ${phase === "closing" ? styles["is-closing"] : ""}`}
        >
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={bodyId}
            tabIndex={-1}
            className={panelClassName}
          >
            <div className={styles["c-drawer__header"]}>
              <h2 id={titleId} className={styles["c-drawer__title"]}>
                {title}
              </h2>
              {showCloseButton ? (
                <span className={styles["c-drawer__close-wrap"]}>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconOnly
                    icon={<Icon name="close" size={24} stroke={2} />}
                    ariaLabel="閉じる"
                    onClick={close}
                    className={styles["c-drawer__close-button"]}
                  />
                </span>
              ) : null}
            </div>
            <div id={bodyId} className={styles["c-drawer__body"]}>
              {content}
            </div>
            <div className={styles["c-drawer__actions"]}>
              <Button
                variant="primary"
                onClick={close}
                className={styles["c-drawer__action-button"]}
              >
                {primaryLabel}
              </Button>
              {secondaryLabel ? (
                <Button
                  variant="outline"
                  onClick={close}
                  className={styles["c-drawer__action-button"]}
                >
                  {secondaryLabel}
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null;

  return (
    <div className={styles["c-drawer"]}>
      <span ref={triggerRef} className={styles["c-drawer__trigger-wrap"]}>
        <Button
          variant="primary"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          onClick={open}
          className={styles["c-drawer__action-button"]}
        >
          {triggerLabel}
        </Button>
      </span>
      {portalTarget ? createPortal(drawerNode, portalTarget) : drawerNode}
    </div>
  );
};

export default Drawer;
