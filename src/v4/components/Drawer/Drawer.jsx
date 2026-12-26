import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "../Button/Button.jsx";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Drawer.module.css";

const sizeClassNames = {
  sm: styles.panelSm,
  md: styles.panelMd,
  lg: styles.panelLg,
};

const placementClassNames = {
  right: styles.panelRight,
  left: styles.panelLeft,
  bottom: styles.panelBottom,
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
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [portalTarget, setPortalTarget] = useState(null);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    setIsOpen(defaultOpen);
  }, [defaultOpen]);

  // iframeの中で開いても、デバイス全体に表示する。
  // 同一オリジンの親ウィンドウがあれば、そのbodyへポータルで描画する。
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
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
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
    const focusable = panel?.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    (focusable?.[0] ?? panel)?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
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
  }, [isOpen, portalTarget]);

  const close = () => setIsOpen(false);
  const panelClassName = [
    styles.panel,
    placementClassNames[placement] ?? placementClassNames.right,
    placement === "bottom"
      ? ""
      : (sizeClassNames[size] ?? sizeClassNames.md),
  ]
    .filter(Boolean)
    .join(" ");

  const drawerNode = isOpen ? (
        <div
          onMouseDown={(event) => {
            if (closeOnBackdrop && event.target === event.currentTarget) close();
          }}
          className={styles.backdrop}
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
            <div className={styles.header}>
              <h2 id={titleId} className={styles.title}>
                {title}
              </h2>
              {showCloseButton ? (
                <span className={styles.closeWrap}>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconOnly
                    icon={<Icon name="close" size={24} stroke={2} />}
                    ariaLabel="閉じる"
                    onClick={close}
                    className={styles.closeButton}
                  />
                </span>
              ) : null}
            </div>
            <div id={bodyId} className={styles.body}>
              {content}
            </div>
            <div className={styles.actions}>
              <Button
                variant="primary"
                onClick={close}
                className={styles.actionButton}
              >
                {primaryLabel}
              </Button>
              {secondaryLabel ? (
                <Button
                  variant="outline"
                  onClick={close}
                  className={styles.actionButton}
                >
                  {secondaryLabel}
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null;

  return (
    <div className={styles.root}>
      <span ref={triggerRef} className={styles.triggerWrap}>
        <Button
          variant="primary"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(true)}
          className={styles.actionButton}
        >
          {triggerLabel}
        </Button>
      </span>
      {portalTarget ? createPortal(drawerNode, portalTarget) : drawerNode}
    </div>
  );
};

export default Drawer;
