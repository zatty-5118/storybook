import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import styles from "./Badge.module.scss";

/**
 * zatty Design System — Badge
 * Small status label. Not interactive; use Chip for tags and filters.
 */
const Badge = forwardRef(function Badge(
  { tone = "neutral", variant = "soft", className, children, ...rest },
  ref,
) {
  const classNames = [styles.badge, styles[tone], styles[variant], className || ""]
    .filter(Boolean)
    .join(" ");
  return (
    <span ref={ref} className={classNames} {...rest}>
      {children}
    </span>
  );
});

Badge.propTypes = {
  tone: PropTypes.oneOf(["neutral", "accent", "success", "warning", "danger", "info"]),
  variant: PropTypes.oneOf(["soft", "solid"]),
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export { Badge };
export default Badge;
