import React, { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import styles from "./BottomMenu.module.scss";

/**
 * Pattern (portfolio) — BottomMenu
 * Fixed bottom-center pill navigation with a sliding selection pill,
 * matching the portfolio header nav. Items: { id, label, href? }.
 * With href items render as links, otherwise buttons via onSelect.
 */
function BottomMenu({ items, currentId, onSelect, ariaLabel = "ページ" }) {
  const navRef = useRef(null);
  const pillRef = useRef(null);

  useEffect(() => {
    const nav = navRef.current;
    const pill = pillRef.current;
    if (!nav || !pill) return;
    const active = nav.querySelector(`[data-id="${currentId}"]`);
    if (!active) return;
    pill.style.width = `${active.offsetWidth}px`;
    pill.style.transform = `translateX(${active.offsetLeft - 5}px)`;
  }, [currentId, items]);

  return (
    <nav ref={navRef} className={styles.nav} aria-label={ariaLabel}>
      <span ref={pillRef} className={styles.pill} aria-hidden="true" />
      {items.map((item) => {
        const isCurrent = item.id === currentId;
        const className = `${styles.item} ${isCurrent ? styles.isOn : ""}`.trim();
        return item.href ? (
          <a
            key={item.id}
            data-id={item.id}
            className={className}
            href={item.href}
            aria-current={isCurrent ? "page" : undefined}
          >
            {item.label}
          </a>
        ) : (
          <button
            key={item.id}
            type="button"
            data-id={item.id}
            className={className}
            aria-current={isCurrent ? "page" : undefined}
            onClick={() => onSelect?.(item.id)}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}

BottomMenu.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.node.isRequired,
      href: PropTypes.string,
    }),
  ).isRequired,
  currentId: PropTypes.string,
  onSelect: PropTypes.func,
  ariaLabel: PropTypes.string,
};

export { BottomMenu };
export default BottomMenu;
