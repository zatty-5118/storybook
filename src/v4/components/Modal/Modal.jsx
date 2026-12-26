import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "../Button/Button.jsx";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Modal.module.css";

const EXIT_DURATION_MS = 350;
const EXIT_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

const exitDurationMs = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? 0
    : EXIT_DURATION_MS;

const sizeClassNames = {
  sm: styles["c-modal__dialog--sm"],
  md: styles["c-modal__dialog--md"],
  lg: styles["c-modal__dialog--lg"],
};

export const Modal = ({
  title = "変更を保存しますか",
  content = "入力した内容を保存します。保存した内容は、あとから変更できます。",
  triggerLabel = "モーダルを開く",
  primaryLabel = "保存する",
  secondaryLabel = "キャンセル",
  variant = "default",
  size = "md",
  defaultOpen = false,
  closeOnBackdrop = true,
  showCloseButton = true,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const titleId = `c-modal-${generatedId}-title`;
  const bodyId = `c-modal-${generatedId}-body`;
  const [phase, setPhase] = useState(defaultOpen ? "open" : "closed");
  const isOpen = phase === "open";
  const isMounted = phase !== "closed";
  const [portalTarget, setPortalTarget] = useState(null);
  const triggerRef = useRef(null);
  const dialogRef = useRef(null);
  const backdropRef = useRef(null);
  const exitAnimationsRef = useRef([]);
  const wasOpenRef = useRef(false);
  const exitTimerRef = useRef(null);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  const open = () => {
    window.clearTimeout(exitTimerRef.current);
    exitAnimationsRef.current.forEach((animation) => animation.cancel());
    exitAnimationsRef.current = [];
    setPhase("open");
  };

  const close = () => {
    if (phaseRef.current !== "open") return;
    const duration = exitDurationMs();
    if (duration > 0) {
      const options = { duration, easing: EXIT_EASING, fill: "forwards" };
      exitAnimationsRef.current = [
        backdropRef.current?.animate(
          [{ opacity: 1 }, { opacity: 0 }],
          options,
        ),
        dialogRef.current?.animate(
          [
            { opacity: 1, transform: "translateY(0) scale(1)" },
            { opacity: 0, transform: "translateY(12px) scale(0.97)" },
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
  };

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
  }, [defaultOpen]);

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
        host.setAttribute("data-modal-fullscreen-host", "");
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
    const dialog = dialogRef.current;
    if (phase === "open") {
      const focusable = dialog?.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      (focusable?.[0] ?? dialog)?.focus();
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const items = Array.from(
        dialog.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const activeElement =
        dialog.getRootNode()?.activeElement ?? document.activeElement;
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
  }, [isMounted, phase, portalTarget]);
  const primaryVariant = variant === "danger" ? "danger" : "primary";
  const dialogClassName = [
    styles["c-modal__dialog"],
    sizeClassNames[size] ?? sizeClassNames.md,
  ].join(" ");

  const modalNode = isMounted ? (
        <div
          ref={backdropRef}
          onMouseDown={(event) => {
            if (closeOnBackdrop && event.target === event.currentTarget) close();
          }}
          className={`${styles["c-modal__backdrop"]} ${phase === "closing" ? styles["is-closing"] : ""}`}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={bodyId}
            tabIndex={-1}
            onMouseDown={(event) => {
              if (closeOnBackdrop && event.target === event.currentTarget) close();
            }}
            className={dialogClassName}
          >
            <div className={styles["c-modal__header"]}>
              <h2 id={titleId} className={styles["c-modal__title"]}>
                {title}
              </h2>
              {showCloseButton ? (
                <span className={styles["c-modal__close-wrap"]}>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconOnly
                    icon={<Icon name="close" size={24} stroke={2} />}
                    ariaLabel="閉じる"
                    onClick={close}
                    className={styles["c-modal__close-button"]}
                  />
                </span>
              ) : null}
            </div>
            <div id={bodyId} className={styles["c-modal__body"]}>
              {content}
            </div>
            <div className={styles["c-modal__actions"]}>
              <Button
                variant={primaryVariant}
                onClick={close}
                className={styles["c-modal__action-button"]}
              >
                {primaryLabel}
              </Button>
              {secondaryLabel ? (
                <Button
                  variant="outline"
                  onClick={close}
                  className={styles["c-modal__action-button"]}
                >
                  {secondaryLabel}
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null;

  return (
    <div className={styles["c-modal"]}>
      <span ref={triggerRef} className={styles["c-modal__trigger-wrap"]}>
        <Button
          variant="primary"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          onClick={open}
          className={styles["c-modal__action-button"]}
        >
          {triggerLabel}
        </Button>
      </span>
      {portalTarget ? createPortal(modalNode, portalTarget) : modalNode}
    </div>
  );
};

export default Modal;
