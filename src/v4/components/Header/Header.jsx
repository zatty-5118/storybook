import { useState } from "react";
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

export const Header = ({
  variant = "light",
  siteName = "zatty",
  showNav = true,
  showSearch = true,
  showAction = true,
  sticky = false,
  mobile = false,
}) => {
  const [open, setOpen] = useState(false);
  const dark = variant === "dark";

  const nav = showNav ? (
    <nav
      aria-label="主要な移動先"
      className={[
        styles["c-header__nav"],
        mobile ? styles["c-header__nav--mobile"] : "",
        mobile && open ? styles["is-open"] : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <ul
        className={[styles["c-header__list"], mobile ? styles["c-header__list--mobile"] : ""]
          .filter(Boolean)
          .join(" ")}
      >
        {navItems.map((item) => (
          <li key={item.label}>
            <Link
              variant={dark ? "inverse" : "subtle"}
              href={item.href}
              ariaCurrent={item.current ? "page" : undefined}
              onClick={(event) => event.preventDefault()}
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
      <div
        className={[styles["c-header__inner"], mobile ? styles["c-header__inner--mobile"] : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <Link
          variant={dark ? "inverse" : "subtle"}
          href="/"
          onClick={(event) => event.preventDefault()}
          className={styles["c-header__logo"]}
        >
          {siteName}
        </Link>
        {!mobile ? nav : null}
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
          {showAction && !mobile ? (
            <Link
              variant="inverse"
              href="/signup"
              onClick={(event) => event.preventDefault()}
              className={styles["c-header__action"]}
            >
              始める
            </Link>
          ) : null}
          {mobile && showNav ? (
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              icon={
                open ? (
                  <Icon name="close" size={24} />
                ) : (
                  <Icon name="menu" size={24} />
                )
              }
              ariaLabel={open ? "メニューを閉じる" : "メニューを開く"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className={styles["c-header__icon-button"]}
            />
          ) : null}
        </div>
      </div>
      {mobile ? nav : null}
    </header>
  );
};

export default Header;
