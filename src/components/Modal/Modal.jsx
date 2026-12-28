import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Modal.module.css";

/* A dialog over the page. The bottom variant slides up from
 * the bottom edge with only its top corners rounded. Content
 * is passed as children. Styles live only in
 * Modal.module.css; this file uses class names only. */

const ensureModalStyles = (targetDocument) => {
  if (targetDocument.querySelector("[data-modal-style]")) return;
  const marker = targetDocument.createElement("meta");
  marker.setAttribute("data-modal-style", "");
  (targetDocument.head ?? targetDocument.documentElement).appendChild(marker);
  document.head
    .querySelectorAll('style, link[rel="stylesheet"]')
    .forEach((node) => {
      (targetDocument.head ?? targetDocument.documentElement).appendChild(
        node.cloneNode(true),
      );
    });
};

const sizeClasses = {
  sm: "is-sm",
  md: "is-md",
  lg: "is-lg",
};

export const Modal = (props) => {
  const {
    open = false,
    onClose,
    title,
    variant = "center",
    size = "md",
    children,
    className = "",
  } = props;

  const [mounted, setMounted] = useState(open);
  const [closing, setClosing] = useState(false);
  const [portalTarget, setPortalTarget] = useState(null);
  const closeRef = useRef(null);
  const titleId = useId().replace(/:/g, "");

  useEffect(() => {
    if (open) {
      setMounted(true);
      setClosing(false);
      return undefined;
    }
    if (!mounted) {
      return undefined;
    }
    setClosing(true);
    const timer = setTimeout(() => {
      setMounted(false);
      setClosing(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [open, mounted]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    document.documentElement.classList.add("c-modal-lock");
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape" && onClose) {
        onClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.classList.remove("c-modal-lock");
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!mounted) {
      setPortalTarget(null);
      return undefined;
    }
    let host = null;
    try {
      const topWindow = window.top;
      if (topWindow && topWindow !== window && topWindow.document?.body) {
        const topDocument = topWindow.document;
        ensureModalStyles(topDocument);
        host = topDocument.createElement("div");
        host.setAttribute("data-modal-host", "");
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
  }, [mounted]);

  if (!mounted || !portalTarget) {
    return null;
  }

  const overlayClasses = [
    styles["c-modal"],
    variant === "bottom" ? styles["is-bottom"] : "",
    closing ? styles["is-closing"] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const panelClasses = [
    styles["c-modal__panel"],
    sizeClasses[size] ? styles[sizeClasses[size]] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return createPortal(
    <div
      className={overlayClasses}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && onClose) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        className={panelClasses}
      >
        <div className={styles["c-modal__header"]}>
          {title ? (
            <h2 id={titleId} className={styles["c-modal__title"]}>
              {title}
            </h2>
          ) : (
            <span />
          )}
          <button
            ref={closeRef}
            type="button"
            aria-label="閉じる"
            className={styles["c-modal__close"]}
            onClick={onClose}
          >
            <Icon name="close" size={20} />
          </button>
        </div>
        <div className={styles["c-modal__content"]}>{children}</div>
      </div>
    </div>,
    portalTarget,
  );
};

export default Modal;