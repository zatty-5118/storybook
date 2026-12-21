import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import styles from "./Card.module.scss";

/**
 * zatty Design System — Card
 * Surface container. With `href` the whole card is a link and lifts on hover.
 */
const Card = forwardRef(function Card(
  { variant = "surface", padding = "md", href, as, className, children, ...rest },
  ref,
) {
  const interactive = Boolean(href);
  const classNames = [
    styles.card,
    styles[variant],
    styles[`padding-${padding}`],
    interactive ? styles.interactive : "",
    className || "",
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <a ref={ref} className={classNames} href={href} {...rest}>
        {children}
      </a>
    );
  }

  const Tag = as || "div";
  return (
    <Tag ref={ref} className={classNames} {...rest}>
      {children}
    </Tag>
  );
});

Card.propTypes = {
  variant: PropTypes.oneOf(["surface", "soft", "outline"]),
  padding: PropTypes.oneOf(["none", "sm", "md", "lg"]),
  /** Makes the whole card a link. */
  href: PropTypes.string,
  as: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export { Card };
export default Card;
