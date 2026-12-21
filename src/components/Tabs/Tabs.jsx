import React, { useId, useRef, useState } from "react";
import PropTypes from "prop-types";
import styles from "./Tabs.module.scss";

/**
 * zatty Design System — Tabs
 * items: [{ id, label, content, disabled }]
 * Controlled with `value` / `onChange`, or uncontrolled with `defaultValue`.
 * Arrow keys, Home and End move between tabs.
 */
function Tabs({ items, value, defaultValue, onChange, variant = "line", ariaLabel }) {
  const baseId = useId().replace(/:/g, "");
  const firstEnabled = items.find((item) => !item.disabled);
  const [internalValue, setInternalValue] = useState(defaultValue ?? firstEnabled?.id);
  const activeId = value ?? internalValue;
  const tabRefs = useRef({});

  const select = (id) => {
    if (value === undefined) {
      setInternalValue(id);
    }
    onChange?.(id);
  };

  const handleKeyDown = (event, index) => {
    const enabled = items
      .map((item, i) => ({ item, i }))
      .filter(({ item }) => !item.disabled);
    const position = enabled.findIndex(({ i }) => i === index);
    let next = null;
    if (event.key === "ArrowRight") {
      next = enabled[(position + 1) % enabled.length];
    } else if (event.key === "ArrowLeft") {
      next = enabled[(position - 1 + enabled.length) % enabled.length];
    } else if (event.key === "Home") {
      next = enabled[0];
    } else if (event.key === "End") {
      next = enabled[enabled.length - 1];
    }
    if (next) {
      event.preventDefault();
      select(next.item.id);
      tabRefs.current[next.item.id]?.focus();
    }
  };

  const activeItem = items.find((item) => item.id === activeId) ?? firstEnabled;

  return (
    <div className={styles.tabs}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={`${styles.tablist} ${styles[variant]}`}
      >
        {items.map((item, index) => {
          const selected = item.id === activeItem?.id;
          return (
            <button
              key={item.id}
              ref={(element) => {
                tabRefs.current[item.id] = element;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              className={`${styles.tab} ${selected ? styles.selected : ""}`}
              onClick={() => select(item.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {activeItem ? (
        <div
          role="tabpanel"
          id={`${baseId}-panel-${activeItem.id}`}
          aria-labelledby={`${baseId}-tab-${activeItem.id}`}
          className={styles.panel}
        >
          {activeItem.content}
        </div>
      ) : null}
    </div>
  );
}

Tabs.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.node.isRequired,
      content: PropTypes.node,
      disabled: PropTypes.bool,
    }),
  ).isRequired,
  value: PropTypes.string,
  defaultValue: PropTypes.string,
  onChange: PropTypes.func,
  variant: PropTypes.oneOf(["line", "pill"]),
  ariaLabel: PropTypes.string,
};

export { Tabs };
export default Tabs;
