import { Icon } from "../Icon/Icon.jsx";
import styles from "./Breadcrumb.module.css";

/* Path from the top page to the current page. The last item
 * is the current page and is not a link. Styles live only in
 * Breadcrumb.module.css; this file uses class names only. */

const stateClasses = {
  hover: "is-hover",
  focus: "is-focus",
};

export const Breadcrumb = (props) => {
  const { items = [], className = "" } = props;

  const navClasses = [styles["c-breadcrumb"], className]
    .filter(Boolean)
    .join(" ");

  return (
    <nav className={navClasses} aria-label="パンくずリスト">
      <ol className={styles["c-breadcrumb__list"]}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const linkClasses = [
            styles["c-breadcrumb__link"],
            stateClasses[item.state] ? styles[stateClasses[item.state]] : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <li key={`${item.label}-${index}`} className={styles["c-breadcrumb__item"]}>
              {index > 0 ? (
                <span className={styles["c-breadcrumb__separator"]} aria-hidden="true">
                  <Icon name="chevron-right" size={14} />
                </span>
              ) : null}
              {isLast ? (
                <span className={styles["c-breadcrumb__current"]} aria-current="page">
                  {item.icon ? <Icon name={item.icon} size={16} /> : null}
                  {item.label}
                </span>
              ) : (
                <a className={linkClasses} href={item.href ?? "#"}>
                  {item.icon ? <Icon name={item.icon} size={16} /> : null}
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
