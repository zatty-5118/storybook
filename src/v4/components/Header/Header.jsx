import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Button } from "../Button/Button.jsx";
import { Icon } from "../Icon/Icon.jsx";
import { Link } from "../Link/Link.jsx";
import styles from "./Header.module.css";

const navItems = [
  { label: "ホーム", href: "/", current: true },
  { label: "サービス", href: "/services", current: false },
  { label: "料金", href: "/pricing", current: false },
  { label: "お問い合わせ", href: "/contact", current: false },
];

const segmentItems = [
  { label: "コンポーネント", value: "components" },
  { label: "ガイドライン", value: "guidelines" },
];

const focusButtonIn = (wrap) => {
  wrap?.querySelector("button")?.focus();
};

export const Header = ({
  variant = "light",
  siteName = "zatty",
  logoSrc = "https://zatty-5118.github.io/portfolio/images/footer/footer_sb_logo.svg",
  showNav = true,
  showSearch = true,
  showAction = true,
  sticky = false,
  mobile = false,
}) => {
  const [open, setOpen] = useState(false);
  const [segment, setSegment] = useState("components");
  const [portalTarget, setPortalTarget] = useState(null);
  const dark = variant === "dark";
  const generatedId = useId().replaceAll(":", "");
  const drawerId = `c-header-${generatedId}-drawer`;
  const menuButtonWrapRef = useRef(null);
  const closeButtonWrapRef = useRef(null);
  const wasOpenRef = useRef(false);

  // iframeの中で開いても、デバイス全体に表示する。
  // 同一オリジンの親ウィンドウがあれば、そのbodyへポータルで描画する。
  useEffect(() => {
    if (!open) {
      setPortalTarget(null);
      return undefined;
    }
    let host = null;
    try {
      const topWindow = window.top;
      if (topWindow && topWindow !== window && topWindow.document?.body) {
        const topDocument = topWindow.document;
        host = topDocument.createElement("div");
        host.setAttribute("data-header-drawer-host", "");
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
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("is-scroll-locked");
    let topDocument = null;
    try {
      if (window.top && window.top !== window) {
        topDocument = window.top.document;
        topDocument.addEventListener("keydown", onKeyDown);
        topDocument.body.classList.add("is-scroll-locked");
      }
    } catch {
      topDocument = null;
    }
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("is-scroll-locked");
      if (topDocument) {
        topDocument.removeEventListener("keydown", onKeyDown);
        topDocument.body.classList.remove("is-scroll-locked");
      }
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      focusButtonIn(closeButtonWrapRef.current);
      wasOpenRef.current = true;
    } else if (wasOpenRef.current) {
      focusButtonIn(menuButtonWrapRef.current);
      wasOpenRef.current = false;
    }
  }, [open, portalTarget]);

  const prevent = (event) => event.preventDefault();
  const preventAndClose = (event) => {
    event.preventDefault();
    setOpen(false);
  };

  const logo = (
    <Link
      variant={dark ? "inverse" : "subtle"}
      href="/"
      onClick={preventAndClose}
      className={styles["c-header__logo"]}
    >
      <img
        src={logoSrc}
        alt={siteName}
        className={styles["c-header__logo-image"]}
      />
    </Link>
  );

  const segmentPill = (
    <div className={styles["c-header__segment"]} role="group" aria-label="表示の切り替え">
      {segmentItems.map((item) => (
        <button
          key={item.value}
          type="button"
          aria-pressed={segment === item.value}
          onClick={() => setSegment(item.value)}
          className={[
            styles["c-header__segment-button"],
            segment === item.value ? styles["is-selected"] : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {item.label}
        </button>
      ))}
    </div>
  );

  const drawerNode =
    open && showNav ? (
      <div
        className={[
          styles["c-header"],
          styles["c-header__drawer-host"],
          dark ? styles["c-header--dark"] : "",
          mobile ? styles["c-header--mobile"] : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <button
          type="button"
          aria-label="メニューを閉じる"
          onClick={() => setOpen(false)}
          className={styles["c-header__backdrop"]}
        />
        <div
          id={drawerId}
          role="dialog"
          aria-modal="true"
          aria-label="メニュー"
          className={styles["c-header__drawer"]}
        >
          <div className={styles["c-header__drawer-head"]}>
            {logo}
            {segmentPill}
            <span
              ref={closeButtonWrapRef}
              className={styles["c-header__close-button-wrap"]}
            >
              <Button
                variant="ghost"
                size="sm"
                iconOnly
                icon={<Icon name="close" size={24} />}
                ariaLabel="メニューを閉じる"
                onClick={() => setOpen(false)}
                className={styles["c-header__close-button"]}
              />
            </span>
          </div>
          <div className={styles["c-header__drawer-body"]}>
            <div className={styles["c-header__drawer-actions"]}>
              <Link
                variant="subtle"
                href="/login"
                onClick={preventAndClose}
                className={styles["c-header__drawer-login"]}
              >
                ログイン
              </Link>
              {showAction ? (
                <Link
                  variant="inverse"
                  href="/signup"
                  onClick={preventAndClose}
                  className={styles["c-header__drawer-signup"]}
                >
                  始める
                </Link>
              ) : null}
            </div>
            <nav aria-label="主要な移動先">
              <ul className={styles["c-header__drawer-list"]}>
                {navItems.map((item) => (
                  <li key={item.label}>
                    <Link
                      variant={dark ? "inverse" : "subtle"}
                      href={item.href}
                      ariaCurrent={item.current ? "page" : undefined}
                      onClick={preventAndClose}
                      className={[
                        styles["c-header__drawer-link"],
                        item.current ? styles["is-current"] : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      <span>{item.label}</span>
                      <Icon name="chevron-right" size={20} />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            {showSearch ? (
              <button
                type="button"
                className={styles["c-header__drawer-search"]}
              >
                <Icon name="search" size={20} />
                <span>検索</span>
              </button>
            ) : null}
          </div>
        </div>
      </div>
    ) : null;

  return (
    <header
      className={[
        styles["c-header"],
        dark ? styles["c-header--dark"] : "",
        sticky ? styles["c-header--sticky"] : "",
        mobile ? styles["c-header--mobile"] : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={styles["c-header__inner"]}>
        {logo}
        {segmentPill}
        <div className={styles["c-header__right"]}>
          <div className={styles["c-header__utility"]}>
            <Link
              variant={dark ? "inverse" : "subtle"}
              href="/login"
              onClick={prevent}
              className={styles["c-header__utility-link"]}
            >
              <Icon name="user" size={16} />
              <span>ログイン</span>
            </Link>
            {showAction ? (
              <Link
                variant={dark ? "inverse" : "subtle"}
                href="/signup"
                onClick={prevent}
                className={styles["c-header__utility-link"]}
              >
                始める
              </Link>
            ) : null}
            <Link
              variant={dark ? "inverse" : "subtle"}
              href="/faq"
              onClick={prevent}
              className={styles["c-header__utility-link"]}
            >
              よくあるご質問
            </Link>
            {showSearch ? (
              <button
                type="button"
                className={styles["c-header__utility-search"]}
              >
                <Icon name="search" size={16} />
                <span>検索</span>
              </button>
            ) : null}
          </div>
          {showNav ? (
            <nav aria-label="主要な移動先" className={styles["c-header__nav"]}>
              <ul className={styles["c-header__list"]}>
                {navItems.map((item) => (
                  <li key={item.label}>
                    <Link
                      variant={dark ? "inverse" : "subtle"}
                      href={item.href}
                      ariaCurrent={item.current ? "page" : undefined}
                      onClick={prevent}
                      className={[
                        styles["c-header__link"],
                        item.current ? styles["is-current"] : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </div>
        {showNav ? (
          <span
            ref={menuButtonWrapRef}
            className={styles["c-header__menu-button-wrap"]}
          >
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              icon={<Icon name="menu" size={24} />}
              ariaLabel="メニューを開く"
              aria-expanded={open}
              aria-controls={drawerId}
              onClick={() => setOpen(true)}
              className={styles["c-header__menu-button"]}
            />
          </span>
        ) : null}
      </div>
      <div aria-hidden="true" className={styles["c-header__corner"]}>
        <span className={styles["c-header__corner-text"]}>
          zatty
          <br />
          Design System
        </span>
      </div>
      {drawerNode
        ? portalTarget
          ? createPortal(drawerNode, portalTarget)
          : drawerNode
        : null}
    </header>
  );
};

export default Header;
