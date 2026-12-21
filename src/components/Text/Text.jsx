import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import styles from "./Text.module.scss";

const defaultTags = {
  display: "h1",
  heading1: "h1",
  heading2: "h2",
  heading3: "h3",
  body: "p",
  "body-sm": "p",
  caption: "span",
  label: "span",
};

/**
 * zatty Design System — Text
 * One component for all text. `variant` decides size/weight/line-height,
 * `as` decides the HTML tag so heading order stays semantic.
 */
const Text = forwardRef(function Text(
  { variant = "body", as, tone = "primary", weight, align, truncate = false, className, children, ...rest },
  ref,
) {
  const Tag = as || defaultTags[variant] || "p";
  const classNames = [
    styles.text,
    styles[variant],
    styles[`tone-${tone}`],
    weight ? styles[`weight-${weight}`] : "",
    align ? styles[`align-${align}`] : "",
    truncate ? styles.truncate : "",
    className || "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <Tag ref={ref} className={classNames} {...rest}>
      {children}
    </Tag>
  );
});

Text.propTypes = {
  variant: PropTypes.oneOf([
    "display",
    "heading1",
    "heading2",
    "heading3",
    "body",
    "body-sm",
    "caption",
    "label",
  ]),
  /** HTML tag. Defaults from variant; override to keep heading order correct. */
  as: PropTypes.string,
  tone: PropTypes.oneOf(["primary", "secondary", "accent", "inverse", "danger"]),
  weight: PropTypes.oneOf(["regular", "medium", "bold", "black"]),
  align: PropTypes.oneOf(["left", "center", "right"]),
  truncate: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export { Text };
export default Text;
