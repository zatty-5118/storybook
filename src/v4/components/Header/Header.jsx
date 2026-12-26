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
        styles.nav,
        mobile ? styles.navMobile : "",
        mobile && open ? styles.navOpen : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <ul
        className={[styles.list, mobile ? styles.listMobile : ""]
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
                styles.link,
                item.current ? styles.linkCurrent : "",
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
        styles.root,
        dark ? styles.dark : "",
        sticky ? styles.sticky : "",
        mobile ? styles.mobile : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        className={[styles.inner, mobile ? styles.innerMobile : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <Link
          variant={dark ? "inverse" : "subtle"}
          href="/"
          onClick={(event) => event.preventDefault()}
          className={styles.logo}
        >
          {siteName}
        </Link>
        {!mobile ? nav : null}
        <div className={styles.actions}>
          {showSearch ? (
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              icon={<Icon name="search" size={20} />}
              ariaLabel="検索"
              className={styles.iconButton}
            />
          ) : null}
          {showAction && !mobile ? (
            <Link
              variant="inverse"
              href="/signup"
              onClick={(event) => event.preventDefault()}
              className={styles.action}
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
              className={styles.iconButton}
            />
          ) : null}
        </div>
      </div>
      {mobile ? nav : null}
    </header>
  );
};

export default Header;
