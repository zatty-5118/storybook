import React, { useId, useState } from "react";
import PropTypes from "prop-types";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Accordion.module.scss";

/**
 * zatty Design System — Accordion
 * items: [{ id, title, content, disabled }]
 * One open at a time by default; `allowMultiple` opens several.
 */
function Accordion({ items, allowMultiple = false, defaultOpen = [] }) {
  const baseId = useId().replace(/:/g, "");
  const [openIds, setOpenIds] = useState(defaultOpen);

  const toggle = (id) => {
    setOpenIds((current) => {
      if (current.includes(id)) return current.filter((openId) => openId !== id);
      return allowMultiple ? [...current, id] : [id];
    });
  };

  return (
    <div className={styles.accordion}>
      {items.map((item) => {
        const open = openIds.includes(item.id);
        return (
          <div key={item.id} className={styles.item}>
            <h3 className={styles.heading}>
              <button
                type="button"
                id={`${baseId}-button-${item.id}`}
                className={styles.button}
                aria-expanded={open}
                aria-controls={`${baseId}-panel-${item.id}`}
                disabled={item.disabled}
                onClick={() => toggle(item.id)}
              >
                <span>{item.title}</span>
                <span className={`${styles.chevron} ${open ? styles.open : ""}`} aria-hidden="true">
                  <Icon name="chevron-down" size={20} />
                </span>
              </button>
            </h3>
            <div
              id={`${baseId}-panel-${item.id}`}
              role="region"
              aria-labelledby={`${baseId}-button-${item.id}`}
              className={`${styles.panel} ${open ? styles.panelOpen : ""}`}
              hidden={!open}
            >
              <div className={styles.panelInner}>{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

Accordion.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.node.isRequired,
      content: PropTypes.node,
      disabled: PropTypes.bool,
    }),
  ).isRequired,
  allowMultiple: PropTypes.bool,
  defaultOpen: PropTypes.arrayOf(PropTypes.string),
};

export { Accordion };
export default Accordion;
