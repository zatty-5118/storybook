import { Icon } from "../Icon/Icon.jsx";
import { Link } from "../Link/Link.jsx";
import styles from "./Footer.module.css";

const navGroups = [
  {
    heading: "サイト",
    boldOnly: false,
    items: [
      { label: "ホーム", href: "/" },
      { label: "サービス", href: "/services" },
      { label: "料金", href: "/pricing" },
    ],
  },
  {
    heading: "サポート",
    boldOnly: true,
    items: [
      { label: "よくあるご質問", href: "/faq" },
      { label: "お問い合わせ", href: "/contact" },
      { label: "運営会社", href: "/company" },
    ],
  },
  {
    heading: "その他",
    boldOnly: true,
    items: [
      { label: "コラム", href: "/column" },
      { label: "ログイン", href: "/login" },
      { label: "サイトマップ", href: "/sitemap" },
    ],
  },
];

const legalItems = [
  { label: "サイトポリシー", href: "/policy" },
  { label: "サイトマップ", href: "/sitemap" },
  { label: "プライバシーポリシー", href: "/privacy" },
  { label: "利用規約", href: "/terms" },
  { label: "情報セキュリティポリシー", href: "/security" },
  { label: "SNS利用規約", href: "/sns-policy" },
];

const socialItems = [
  {
    label: "X",
    href: "https://example.com",
    icon: <span className={styles["c-footer__sns-mark-x"]}>X</span>,
  },
  {
    label: "Facebook",
    href: "https://example.com",
    icon: <span className={styles["c-footer__sns-mark-facebook"]}>f</span>,
  },
  {
    label: "LINE",
    href: "https://example.com",
    icon: <span className={styles["c-footer__sns-mark-line"]}>LINE</span>,
  },
  {
    label: "YouTube",
    href: "https://example.com",
    icon: <span className={styles["c-footer__sns-mark-youtube"]}>▶</span>,
  },
  {
    label: "note",
    href: "https://example.com",
    icon: <span className={styles["c-footer__sns-mark-note"]}>n</span>,
  },
  {
    label: "Instagram",
    href: "https://example.com",
    icon: <span className={styles["c-footer__sns-mark-instagram"]}>◎</span>,
  },
];

export const Footer = ({
  variant = "light",
  siteName = "zatty",
  logoSrc = "https://zatty-5118.github.io/portfolio/images/footer/footer_sb_logo.svg",
  description = "デザインと実装の基準をまとめた、zatty Design Systemです。",
  copyright = "© 2026 zatty",
  showNav = true,
  showSocial = true,
  showLegal = true,
  mobile = false,
}) => {
  const dark = variant === "dark";
  const linkVariant = dark ? "inverse" : "subtle";
  const prevent = (event) => event.preventDefault();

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
      {showSocial ? (
        <div className={styles["c-footer__sns"]}>
          <span className={styles["c-footer__sns-label"]}>公式SNS</span>
          <ul aria-label="公式SNS" className={styles["c-footer__social"]}>
            {socialItems.map(({ label, href, icon }) => (
              <li key={label}>
                <Link
                  variant={linkVariant}
                  href={href}
                  ariaLabel={label}
                  onClick={prevent}
                  className={styles["c-footer__icon-link"]}
                >
                  {icon}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className={styles["c-footer__body"]}>
        <div className={styles["c-footer__inner"]}>
          <div className={styles["c-footer__main"]}>
            <div className={styles["c-footer__contact-card"]}>
              <h2 className={styles["c-footer__contact-heading"]}>
                お問い合わせ
              </h2>
              <p className={styles["c-footer__contact-name"]}>
                zatty Design System 窓口
              </p>
              <div className={styles["c-footer__contact-rows"]}>
                <p className={styles["c-footer__contact-row"]}>
                  <span className={styles["c-footer__contact-tag"]}>MAIL</span>
                  <span>hello@example.com</span>
                </p>
                <p className={styles["c-footer__contact-row"]}>
                  <span className={styles["c-footer__contact-tag"]}>FAQ</span>
                  <Link
                    variant="subtle"
                    href="/faq"
                    onClick={prevent}
                    className={styles["c-footer__contact-link"]}
                  >
                    よくあるご質問
                  </Link>
                </p>
              </div>
              <p className={styles["c-footer__contact-note"]}>
                9:00〜17:00（土日祝日、年末年始を除く）
              </p>
              <p className={styles["c-footer__contact-note"]}>
                ※お問い合わせ前に
                <Link
                  variant="subtle"
                  href="/faq"
                  onClick={prevent}
                  className={styles["c-footer__contact-link"]}
                >
                  よくあるご質問
                </Link>
                をご確認ください。
              </p>
            </div>

            {showNav ? (
              <nav aria-label="補助的な移動先" className={styles["c-footer__nav"]}>
                {navGroups.map((group) => (
                  <div key={group.heading} className={styles["c-footer__group"]}>
                    {group.boldOnly ? null : (
                      <h2 className={styles["c-footer__heading"]}>
                        {group.heading}
                      </h2>
                    )}
                    <ul className={styles["c-footer__list"]}>
                      {group.items.map((item) => (
                        <li key={item.label}>
                          <Link
                            variant={linkVariant}
                            href={item.href}
                            onClick={prevent}
                            className={[
                              styles["c-footer__link"],
                              group.boldOnly ? styles["is-bold"] : "",
                            ]
                              .filter(Boolean)
                              .join(" ")}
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

          {showLegal ? (
            <ul aria-label="規約" className={styles["c-footer__legal"]}>
              {legalItems.map((item) => (
                <li key={item.label}>
                  <Link
                    variant={linkVariant}
                    href={item.href}
                    onClick={prevent}
                    className={styles["c-footer__legal-link"]}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}

          {description ? (
            <p className={styles["c-footer__description"]}>{description}</p>
          ) : null}

          <div className={styles["c-footer__bottom"]}>
            <div className={styles["c-footer__brand"]}>
              <Link
                variant={linkVariant}
                href="/"
                onClick={prevent}
                className={styles["c-footer__logo"]}
              >
                <img
                  src={logoSrc}
                  alt={siteName}
                  className={styles["c-footer__logo-image"]}
                />
              </Link>
              <p className={styles["c-footer__brand-note"]}>
                zatty Design System
                <br />
                デザインと実装の基準
              </p>
            </div>
            <p className={styles["c-footer__slogan"]}>ゆっくり、確かに。</p>
          </div>
        </div>

        <button
          type="button"
          aria-label="ページトップへ"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={styles["c-footer__page-top"]}
        >
          <Icon name="chevron-right" size={24} />
        </button>
      </div>

      <div className={styles["c-footer__copyright-band"]}>
        <p className={styles["c-footer__copyright"]}>{copyright}</p>
      </div>
    </footer>
  );
};

export default Footer;
