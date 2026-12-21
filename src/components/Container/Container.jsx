import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import styles from "./Container.module.scss";

/**
 * zatty Design System — Container
 * Page width and side gutters. sm 768 / md 1024 / lg 1280 / xl 1400.
 */
const Container = forwardRef(function Container(
  { size = "lg", as = "div", className, children, ...rest },
  ref,
) {
  const Tag = as;
  const classNames = [styles.container, styles[size], className || ""].filter(Boolean).join(" ");
  return (
    <Tag ref={ref} className={classNames} {...rest}>
      {children}
    </Tag>
  );
});

Container.propTypes = {
  size: PropTypes.oneOf(["sm", "md", "lg", "xl", "full"]),
  as: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export { Container };
export default Container;
