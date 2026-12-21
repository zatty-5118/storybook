import React, { cloneElement, isValidElement, useId, useState } from "react";
import PropTypes from "prop-types";
import styles from "./Tooltip.module.scss";

/**
 * zatty Design System — Tooltip
 * Short hint on hover / focus. Never put essential information only here.
 */
function Tooltip({ label, placement = "top", children }) {
  const [visible, setVisible] = useState(false);
  const tooltipId = useId().replace(/:/g, "");

  const trigger = isValidElement(children)
    ? cloneElement(children, {
        "aria-describedby": visible ? tooltipId : children.props["aria-describedby"],
      })
    : children;

  return (
    <span
      className={styles.wrapper}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {trigger}
      <span
        id={tooltipId}
        role="tooltip"
        className={`${styles.tooltip} ${styles[placement]} ${visible ? styles.visible : ""}`}
      >
        {label}
      </span>
    </span>
  );
}

Tooltip.propTypes = {
  label: PropTypes.node.isRequired,
  placement: PropTypes.oneOf(["top", "bottom"]),
  children: PropTypes.node.isRequired,
};

export { Tooltip };
export default Tooltip;
