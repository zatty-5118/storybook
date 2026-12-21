import React, { useEffect, useId, useRef, useState } from "react";
import PropTypes from "prop-types";
import { Button } from "../Button/Button.jsx";
import styles from "./Dropdown.module.scss";

const ChevronIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

/**
 * zatty Design System — Dropdown
 * items: [{ id, label, icon, disabled, danger }] or { separator: true }
 * Closes on outside click and Esc. Arrow keys move through items.
 */
function Dropdown({ label, items, onSelect, align = "left", variant = "outline" }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const itemRefs = useRef([]);
  const menuId = useId().replace(/:/g, "");

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const enabledIndexes = items
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => !item.separator && !item.disabled)
    .map(({ index }) => index);

  const handleMenuKeyDown = (event, index) => {
    const position = enabledIndexes.indexOf(index);
    let nextIndex = null;
    if (event.key === "ArrowDown") {
      nextIndex = enabledIndexes[(position + 1) % enabledIndexes.length];
    } else if (event.key === "ArrowUp") {
      nextIndex = enabledIndexes[(position - 1 + enabledIndexes.length) % enabledIndexes.length];
    }
    if (nextIndex !== null && nextIndex !== undefined) {
      event.preventDefault();
      itemRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <span ref={rootRef} className={styles.root}>
      <Button
        variant={variant}
        rightIcon={ChevronIcon}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((current) => !current)}
      >
        {label}
      </Button>
      {open ? (
        <span id={menuId} role="menu" className={`${styles.menu} ${styles[align]}`}>
          {items.map((item, index) =>
            item.separator ? (
              <span key={`separator-${index}`} role="separator" className={styles.separator} />
            ) : (
              <button
                key={item.id}
                ref={(element) => {
                  itemRefs.current[index] = element;
                }}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                className={`${styles.item} ${item.danger ? styles.danger : ""}`}
                onClick={() => {
                  setOpen(false);
                  onSelect?.(item.id);
                }}
                onKeyDown={(event) => handleMenuKeyDown(event, index)}
              >
                {item.icon ? (
                  <span className={styles.icon} aria-hidden="true">
                    {item.icon}
                  </span>
                ) : null}
                {item.label}
              </button>
            ),
          )}
        </span>
      ) : null}
    </span>
  );
}

Dropdown.propTypes = {
  label: PropTypes.node.isRequired,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      label: PropTypes.node,
      icon: PropTypes.node,
      disabled: PropTypes.bool,
      danger: PropTypes.bool,
      separator: PropTypes.bool,
    }),
  ).isRequired,
  onSelect: PropTypes.func,
  align: PropTypes.oneOf(["left", "right"]),
  variant: PropTypes.oneOf(["primary", "secondary", "outline", "ghost"]),
};

export { Dropdown };
export default Dropdown;
