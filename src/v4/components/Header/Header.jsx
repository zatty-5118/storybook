import { useEffect, useId, useRef, useState } from "react";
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
  const dark = variant === "dark";
  const generatedId = useId().replaceAll(":", "");
  const drawerId = `c-header-${generatedId}-drawer`;
  const menuButtonWrapRef = useRef(null);
  const closeButtonWrapRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      focusButtonIn(closeButtonWrapRef.current);
    } else if (wasOpenRef.current) {
      focusButtonIn(menuButtonWrapRef.current);
    }
    wasOpenRef.current = open;
  }, [open]);

  const navList = (drawer) => (
    <ul
      className={[
        styles["c-header__list"],
        drawer ? styles["c-header__list--drawer"] : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {navItems.map((item) => (
        <li key={item.label}>
          <Link
            variant={dark ? "inverse" : "subtle"}
            href={item.href}
            ariaCurrent={item.current ? "page" : undefined}
            onClick={(event) => {
              event.preventDefault();
              setOpen(false);
            }}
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
  );

  const logo = (
    <Link
      variant={dark ? "inverse" : "subtle"}
      href="/"
      onClick={(event) => {
        event.preventDefault();
        setOpen(false);
      }}
      className={styles["c-header__logo"]}
    >
      <img
        src={logoSrc}
        alt={siteName}
        className={styles["c-header__logo-image"]}
      />
    </Link>
  );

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
        {showNav ? (
          <nav aria-label="主要な移動先" className={styles["c-header__nav"]}>
            {navList(false)}
          </nav>
        ) : null}
        <div className={styles["c-header__actions"]}>
          {showSearch ? (
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              icon={<Icon name="search" size={20} />}
              ariaLabel="検索"
              className={styles["c-header__icon-button"]}
            />
          ) : null}
          {showAction ? (
            <Link
              variant="inverse"
              href="/signup"
              onClick={(event) => event.preventDefault()}
              className={styles["c-header__action"]}
            >
              始める
            </Link>
          ) : null}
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
      </div>
      {open && showNav ? (
        <>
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
                  className={styles["c-header__icon-button"]}
                />
              </span>
            </div>
            <nav
              aria-label="主要な移動先"
              className={styles["c-header__drawer-nav"]}
            >
              {navList(true)}
            </nav>
            {showAction ? (
              <Link
                variant="inverse"
                href="/signup"
                onClick={(event) => {
                  event.preventDefault();
                  setOpen(false);
                }}
                className={styles["c-header__drawer-action"]}
              >
                始める
              </Link>
            ) : null}
          </div>
        </>
      ) : null}
    </header>
  );
};

export default Header;
