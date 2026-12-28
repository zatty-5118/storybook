import { Badge } from "../Badge/Badge.jsx";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Navigation.module.css";

/* Row or column of links for moving between pages. The
 * current page is marked with aria-current and a filled
 * surface. Styles live only in Navigation.module.css; this
 * file uses class names only. */

const stateClasses = {
  hover: "is-hover",
  focus: "is-focus",
};

export const Navigation = (props) => {
  const {
    items = [],
    current,
    direction = "horizontal",
    label = "メインナビゲーション",
    className = "",
  } = props;

  const navClasses = [
    styles["c-navigation"],
    direction === "vertical" ? styles["is-vertical"] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <nav className={navClasses} aria-label={label}>
      <ul className={styles["c-navigation__list"]}>
        {items.map((item) => {
          const isCurrent = item.value === current;
          const linkClasses = [
            styles["c-navigation__link"],
            isCurrent ? styles["is-current"] : "",
            item.disabled ? styles["is-disabled"] : "",
            stateClasses[item.state] ? styles[stateClasses[item.state]] : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <li key={item.value} className={styles["c-navigation__item"]}>
              <a
                className={linkClasses}
                href={item.disabled ? undefined : (item.href ?? "#")}
                aria-current={isCurrent ? "page" : undefined}
                aria-disabled={item.disabled || undefined}
                tabIndex={item.disabled ? -1 : undefined}
              >
                {item.icon ? <Icon name={item.icon} size={18} /> : null}
                <span>{item.label}</span>
                {item.badge !== undefined ? (
                  <Badge count={item.badge} variant="error" />
                ) : null}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Navigation;
