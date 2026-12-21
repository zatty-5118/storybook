import React from "react";
import PropTypes from "prop-types";
import { Link } from "../../components/Link/Link.jsx";
import styles from "./SiteHeader.module.scss";

/**
 * Pattern — SiteHeader
 * Logo, navigation and actions. Site-specific decoration stays in the site.
 */
function SiteHeader({ logo, logoHref = "/", items = [], currentHref, actions }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.logo} href={logoHref}>
          {logo}
        </a>
        <nav aria-label="メインナビゲーション" className={styles.nav}>
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              variant="nav"
              aria-current={item.href === currentHref ? "page" : undefined}
              className={item.href === currentHref ? styles.current : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        {actions ? <div className={styles.actions}>{actions}</div> : null}
      </div>
    </header>
  );
}

SiteHeader.propTypes = {
  logo: PropTypes.node.isRequired,
  logoHref: PropTypes.string,
  items: PropTypes.arrayOf(
    PropTypes.shape({ label: PropTypes.node.isRequired, href: PropTypes.string.isRequired }),
  ),
  currentHref: PropTypes.string,
  actions: PropTypes.node,
};

export { SiteHeader };
export default SiteHeader;
