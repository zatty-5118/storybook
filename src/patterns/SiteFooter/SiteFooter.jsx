import React from "react";
import PropTypes from "prop-types";
import { Link } from "../../components/Link/Link.jsx";
import styles from "./SiteFooter.module.scss";

/**
 * Pattern — SiteFooter
 * Logo, link columns and copyright.
 */
function SiteFooter({ logo, description, columns = [], copyright }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <p className={styles.logo}>{logo}</p>
          {description ? <p className={styles.description}>{description}</p> : null}
        </div>
        <div className={styles.columns}>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className={styles.column}>
              <p className={styles.columnTitle}>{column.title}</p>
              {column.items.map((item) => (
                <Link key={item.href} href={item.href} variant="subtle" external={item.external}>
                  {item.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
      </div>
      {copyright ? (
        <div className={styles.bottom}>
          <p className={styles.copyright}>{copyright}</p>
        </div>
      ) : null}
    </footer>
  );
}

SiteFooter.propTypes = {
  logo: PropTypes.node.isRequired,
  description: PropTypes.node,
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      items: PropTypes.arrayOf(
        PropTypes.shape({
          label: PropTypes.node.isRequired,
          href: PropTypes.string.isRequired,
          external: PropTypes.bool,
        }),
      ).isRequired,
    }),
  ),
  copyright: PropTypes.node,
};

export { SiteFooter };
export default SiteFooter;
