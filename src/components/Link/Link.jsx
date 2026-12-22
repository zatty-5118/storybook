import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Link.module.scss";

/**
 * zatty Design System — Link
 * Inline navigation. Use Button when the action is the main call to action.
 */
const Link = forwardRef(function Link(
  { href, variant = "default", external = false, className, children, target, rel, ...rest },
  ref,
) {
  const classNames = [styles.link, styles[variant], className || ""].filter(Boolean).join(" ");
  return (
    <a
      ref={ref}
      className={classNames}
      href={href}
      target={target || (external ? "_blank" : undefined)}
      rel={rel || (external ? "noopener noreferrer" : undefined)}
      {...rest}
    >
      <span>{children}</span>
      {external ? (
        <span className={styles.icon}>
          <Icon name="external" size={16} />
        </span>
      ) : null}
    </a>
  );
});

Link.propTypes = {
  href: PropTypes.string.isRequired,
  /** default: accent + underline. subtle: text colour. nav: no underline until hover. */
  variant: PropTypes.oneOf(["default", "subtle", "nav"]),
  /** Opens in a new tab and shows the external icon. */
  external: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
  target: PropTypes.string,
  rel: PropTypes.string,
};

export { Link };
export default Link;
