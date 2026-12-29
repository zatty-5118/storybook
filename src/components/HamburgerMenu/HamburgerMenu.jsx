import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./HamburgerMenu.module.css";

/* A menu that slides in from the side.
 * Content is passed as children. Styles live only in
 * HamburgerMenu.module.css; this file uses class names only. */

const ensureMenuStyles = (targetDocument) => {
  if (targetDocument.querySelector("[data-hamburger-menu-style]")) return;
  const marker = targetDocument.createElement("meta");
  marker.setAttribute("data-hamburger-menu-style", "");
  (targetDocument.head ?? targetDocument.documentElement).appendChild(marker);
  document.head
    .querySelectorAll('style, link[rel="stylesheet"]')
    .forEach((node) => {
      (targetDocument.head ?? targetDocument.documentElement).appendChild(
        node.cloneNode(true),
      );
    });
};

export const HamburgerMenu = (props) => {
  const {
    open = false,
    onClose,
    title = "メニュー",
    side = "right",
    children,
    className = "",
  } = props;

  const [mounted, setMounted] = useState(open);
  const [portalTarget, setPortalTarget] = useState(null);
  const [layout, setLayout] = useState("");
  const closeRef = useRef(null);
  const titleId = useId().replace(/:/g, "");

  useEffect(() => {
    if (open) {
      setMounted(true);
      return undefined;
    }
    if (!mounted) {
      return undefined;
    }
    const timer = setTimeout(() => {
      setMounted(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [open, mounted]);

  useEffect(() => {
    if (!open) {
      return undefined;
    }
    document.documentElement.classList.add("c-hamburger-menu-lock");
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape" && onClose) {
        onClose();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.classList.remove("c-hamburger-menu-lock");
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!mounted) {
      setPortalTarget(null);
      return undefined;
    }
    if (document.querySelector(".sb-components-inner-sp")) {
      setLayout("sb-layout-sp");
    } else if (document.querySelector(".sb-components-inner-pc")) {
      setLayout("sb-layout-pc");
    } else {
      setLayout("");
    }
    let host = null;
    try {
      const topWindow = window.top;
      if (topWindow && topWindow !== window && topWindow.document?.body) {
        const topDocument = topWindow.document;
        ensureMenuStyles(topDocument);
        host = topDocument.createElement("div");
        host.setAttribute("data-hamburger-menu-host", "");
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
    styles["c-hamburger-menu"],
    side === "left" ? styles["is-left"] : styles["is-right"],
    !open ? styles["is-closing"] : "",
    layout,
    className,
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
        aria-labelledby={titleId}
        className={styles["c-hamburger-menu__panel"]}
        onAnimationEnd={() => {
          if (!open) {
            setMounted(false);
          }
        }}
      >
        <div className={styles["c-hamburger-menu__header"]}>
          <p id={titleId} className={styles["c-hamburger-menu__title"]}>
            {title}
          </p>
          <button
            ref={closeRef}
            type="button"
            className={styles["c-hamburger-menu__close"]}
            aria-label="閉じる"
            onClick={onClose}
          >
            <Icon name="close" size={24} stroke={2} />
          </button>
        </div>
        <div className={styles["c-hamburger-menu__body"]}>{children}</div>
      </div>
    </div>,
    portalTarget,
  );
};

export default HamburgerMenu;
