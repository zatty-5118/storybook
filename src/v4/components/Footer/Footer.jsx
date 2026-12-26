import { Globe, Rss } from "lucide-react";
import { Icon } from "../Icon/Icon.jsx";
import { Link } from "../Link/Link.jsx";
import styles from "./Footer.module.css";

const navGroups = [
  {
    heading: "サイト",
    items: [
      { label: "ホーム", href: "/" },
      { label: "サービス", href: "/services" },
      { label: "料金", href: "/pricing" },
    ],
  },
  {
    heading: "サポート",
    items: [
      { label: "よくある質問", href: "/faq" },
      { label: "お問い合わせ", href: "/contact" },
      { label: "運営会社", href: "/company" },
    ],
  },
];

const legalItems = [
  { label: "プライバシーポリシー", href: "/privacy" },
  { label: "利用規約", href: "/terms" },
];

const socialItems = [
  {
    label: "公式サイト",
    href: "https://example.com",
    icon: <Globe aria-hidden="true" size={20} strokeWidth={2} />,
  },
  {
    label: "メール",
    href: "mailto:hello@example.com",
    icon: <Icon name="mail" size={20} />,
  },
  {
    label: "更新情報",
    href: "/feed",
    icon: <Rss aria-hidden="true" size={20} strokeWidth={2} />,
  },
];

export const Footer = ({
  variant = "light",
  siteName = "zatty",
  description = "デザインと実装の基準をまとめた、zatty Design Systemです。",
  copyright = "© 2026 zatty",
  showNav = true,
  showSocial = true,
  showLegal = true,
  mobile = false,
}) => {
  const dark = variant === "dark";
  const linkVariant = dark ? "inverse" : "subtle";

  return (
    <footer
      className={[
        styles["c-footer"],
        dark ? styles["c-footer--dark"] : "",
        mobile ? styles["c-footer--mobile"] : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        className={[styles["c-footer__inner"], mobile ? styles["c-footer__inner--mobile"] : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <div
          className={[
            styles["c-footer__main"],
            mobile || !showNav ? styles["c-footer__main--single"] : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <div>
            <Link
              variant={linkVariant}
              href="/"
              onClick={(event) => event.preventDefault()}
              className={styles["c-footer__logo"]}
            >
              {siteName}
            </Link>
            {description ? (
              <p className={styles["c-footer__description"]}>{description}</p>
            ) : null}
            {showSocial ? (
              <ul aria-label="外部リンク" className={styles["c-footer__social"]}>
                {socialItems.map(({ label, href, icon }) => (
                  <li key={label}>
                    <Link
                      variant={linkVariant}
                      href={href}
                      ariaLabel={label}
                      onClick={(event) => event.preventDefault()}
                      className={styles["c-footer__icon-link"]}
                    >
                      {icon}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {showNav ? (
            <nav
              aria-label="補助的な移動先"
              className={[styles["c-footer__nav"], mobile ? styles["c-footer__nav--mobile"] : ""]
                .filter(Boolean)
                .join(" ")}
            >
              {navGroups.map((group) => (
                <div key={group.heading}>
                  <h2 className={styles["c-footer__heading"]}>{group.heading}</h2>
                  <ul className={styles["c-footer__list"]}>
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <Link
                          variant={linkVariant}
                          href={item.href}
                          onClick={(event) => event.preventDefault()}
                          className={styles["c-footer__link"]}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          ) : null}
        </div>

        <div
          className={[styles["c-footer__bottom"], mobile ? styles["c-footer__bottom--mobile"] : ""]
            .filter(Boolean)
            .join(" ")}
        >
          <p className={styles["c-footer__copyright"]}>{copyright}</p>
          {showLegal ? (
            <ul aria-label="規約" className={styles["c-footer__legal"]}>
              {legalItems.map((item) => (
                <li key={item.label}>
                  <Link
                    variant={linkVariant}
                    href={item.href}
                    onClick={(event) => event.preventDefault()}
                    className={`${styles["c-footer__link"]} ${styles["c-footer__legal-link"]}`}
                  >
                    {item.label}
                  </Link>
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
