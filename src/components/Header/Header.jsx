import { useEffect, useState } from "react";
import { Button } from "../Button/Button.jsx";
import { HamburgerMenu } from "../HamburgerMenu/HamburgerMenu.jsx";
import { Navigation } from "../Navigation/Navigation.jsx";
import styles from "./Header.module.css";

/* Logo on the left, navigation on the right.
 * On small screens the navigation moves into the hamburger menu.
 * Styles live only in Header.module.css; this file uses class names only. */

export const Header = (props) => {
  const {
    logo = "サイト名",
    logoHref = "#",
    items = [],
    current,
    variant = "default",
    action,
    className = "",
  } = props;

  const [open, setOpen] = useState(false);
  const [layout, setLayout] = useState("");

  useEffect(() => {
    if (document.querySelector(".sb-components-inner-sp")) {
      setLayout("sb-layout-sp");
    } else if (document.querySelector(".sb-components-inner-pc")) {
      setLayout("sb-layout-pc");
    }
  }, []);

  const rootClasses = [
    styles["c-header"],
    variant === "glass" ? styles["is-glass"] : "",
    layout,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={rootClasses}>
      <div className={styles["c-header__inner"]}>
        <a href={logoHref} className={styles["c-header__logo"]}>
          {logo}
        </a>
        <div className={styles["c-header__nav"]}>
          <Navigation items={items} current={current} />
        </div>
        {action ? (
          <div className={styles["c-header__action"]}>{action}</div>
        ) : null}
        <div className={styles["c-header__menu-button"]}>
          <Button
            variant="ghost"
            icon="menu"
            iconOnly
            ariaLabel="メニューを開く"
            onClick={() => setOpen(true)}
          />
        </div>
      </div>
      <HamburgerMenu open={open} onClose={() => setOpen(false)}>
        <Navigation items={items} current={current} direction="vertical" />
      </HamburgerMenu>
    </header>
  );
};

export default Header;
