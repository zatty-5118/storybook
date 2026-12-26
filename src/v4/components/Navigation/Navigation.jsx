import { FileText } from "lucide-react";
import { Icon } from "../Icon/Icon.jsx";
import { Link } from "../Link/Link.jsx";
import styles from "./Navigation.module.css";

const navItems = [
  { label: "ホーム", href: "/", iconName: "home" },
  { label: "記事", href: "/articles", iconName: null },
  { label: "私たちについて", href: "/about", iconName: "info" },
  { label: "お問い合わせ", href: "/contact", iconName: "mail" },
  { label: "設定", href: "/settings", iconName: "settings" },
];

export const Navigation = ({
  variant = "horizontal",
  ariaLabel = "主要な移動先",
  current = "ホーム",
  showIcons = false,
}) => {
  const vertical = variant === "vertical";
  const bottom = variant === "bottom";

  return (
    <nav
      aria-label={ariaLabel}
      className={[
        styles.root,
        vertical ? styles.vertical : "",
        bottom ? styles.bottom : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <ul className={styles.list}>
        {navItems.map((item) => {
          const isCurrent = item.label === current;
          return (
            <li
              key={item.label}
              className={vertical ? styles.itemVertical : undefined}
            >
              <Link
                variant="subtle"
                href={item.href}
                ariaCurrent={isCurrent ? "page" : undefined}
                onClick={(event) => event.preventDefault()}
                className={[
                  styles.link,
                  isCurrent ? styles.linkCurrent : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {showIcons || bottom ? (
                  item.iconName ? (
                    <Icon name={item.iconName} size={20} />
                  ) : (
                    <FileText aria-hidden="true" size={20} strokeWidth={2} />
                  )
                ) : null}
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Navigation;
