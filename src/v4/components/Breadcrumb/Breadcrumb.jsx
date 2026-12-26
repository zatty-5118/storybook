import { Icon } from "../Icon/Icon.jsx";
import { Link } from "../Link/Link.jsx";
import styles from "./Breadcrumb.module.css";

const defaultItems = [
  { label: "ホーム", href: "/" },
  { label: "記事", href: "/articles" },
  { label: "デザイン", href: "/articles/design" },
  { label: "コンポーネント" },
];

export const Breadcrumb = ({
  items = defaultItems,
  separator = "chevron",
  ariaLabel = "パンくずリスト",
  showHomeIcon = false,
}) => (
  <nav aria-label={ariaLabel} className={styles["c-breadcrumb"]}>
    <ol className={styles["c-breadcrumb__list"]}>
      {items.map((item, index) => {
        const isCurrent = index === items.length - 1;
        const isFirst = index === 0;
        return (
          <li key={`${item.label}-${index}`} className={styles["c-breadcrumb__item"]}>
            {index > 0 ? (
              <span aria-hidden="true" className={styles["c-breadcrumb__separator"]}>
                {separator === "slash" ? (
                  "/"
                ) : (
                  <Icon name="chevron-right" size={16} />
                )}
              </span>
            ) : null}
            {isCurrent ? (
              <span aria-current="page" className={styles["is-current"]}>
                {isFirst && showHomeIcon ? (
                  <Icon name="home" size={18} />
                ) : null}
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                onClick={(event) => event.preventDefault()}
                className={styles["c-breadcrumb__link"]}
              >
                {isFirst && showHomeIcon ? (
                  <Icon name="home" size={18} />
                ) : null}
                {item.label}
              </Link>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);

export default Breadcrumb;
