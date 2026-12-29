import { useEffect, useState } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Footer.module.css";

/* Site name and links at the bottom of the page.
 * On small screens the link columns become accordions.
 * Styles live only in Footer.module.css; this file uses class names only. */

export const Footer = (props) => {
  const {
    logo = "サイト名",
    description,
    columns = [],
    sns = [],
    copyright,
    legal = [],
    variant = "dark",
    className = "",
  } = props;

  const [open, setOpen] = useState([]);
  const [layout, setLayout] = useState("");

  useEffect(() => {
    if (document.querySelector(".sb-components-inner-sp")) {
      setLayout("sb-layout-sp");
    } else if (document.querySelector(".sb-components-inner-pc")) {
      setLayout("sb-layout-pc");
    }
  }, []);

  const toggle = (title) => {
    setOpen((current) =>
      current.includes(title)
        ? current.filter((value) => value !== title)
        : [...current, title],
    );
  };

  const rootClasses = [
    styles["c-footer"],
    variant === "light" ? styles["is-light"] : "",
    layout,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <footer className={rootClasses}>
      <div className={styles["c-footer__inner"]}>
        <div className={styles["c-footer__top"]}>
          <div className={styles["c-footer__brand"]}>
            <p className={styles["c-footer__logo"]}>{logo}</p>
            {description ? (
              <p className={styles["c-footer__description"]}>{description}</p>
            ) : null}
            {sns.length > 0 ? (
              <ul className={styles["c-footer__sns"]}>
                {sns.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href ?? "#"}
                      aria-label={item.label}
                      className={styles["c-footer__sns-link"]}
                    >
                      {item.mark ?? item.label.slice(0, 1)}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <div className={styles["c-footer__columns"]}>
            {columns.map((column) => {
              const isOpen = open.includes(column.title);
              return (
                <div key={column.title} className={styles["c-footer__column"]}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(column.title)}
                    className={[
                      styles["c-footer__column-title"],
                      isOpen ? styles["is-open"] : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {column.title}
                    <span className={styles["c-footer__chevron"]}>
                      <Icon name="chevron-down" size={20} />
                    </span>
                  </button>
                  <ul
                    className={[
                      styles["c-footer__links"],
                      isOpen ? styles["is-open"] : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href ?? "#"}
                          className={styles["c-footer__link"]}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
        <div className={styles["c-footer__bottom"]}>
          {copyright ? (
            <p className={styles["c-footer__copyright"]}>{copyright}</p>
          ) : null}
          {legal.length > 0 ? (
            <ul className={styles["c-footer__legal"]}>
              {legal.map((link) => (
                <li key={link.label}>
                  <a href={link.href ?? "#"} className={styles["c-footer__link"]}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
