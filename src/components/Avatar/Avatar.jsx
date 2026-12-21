import React, { useState } from "react";
import PropTypes from "prop-types";
import styles from "./Avatar.module.scss";

function initials(name) {
  if (!name) return "?";
  return name.trim().slice(0, 2).toUpperCase();
}

/**
 * zatty Design System — Avatar
 * Image with an initials fallback when there is no image or it fails.
 */
function Avatar({ src, name, size = "md", shape = "circle", status }) {
  const [failed, setFailed] = useState(false);
  const classNames = [styles.avatar, styles[size], styles[shape]].join(" ");
  return (
    <span className={styles.wrapper}>
      {src && !failed ? (
        <img className={classNames} src={src} alt={name || ""} onError={() => setFailed(true)} />
      ) : (
        <span className={`${classNames} ${styles.fallback}`} role="img" aria-label={name}>
          {initials(name)}
        </span>
      )}
      {status ? <span className={`${styles.status} ${styles[status]}`} aria-hidden="true" /> : null}
    </span>
  );
}

Avatar.propTypes = {
  src: PropTypes.string,
  name: PropTypes.string,
  size: PropTypes.oneOf(["sm", "md", "lg", "xl"]),
  shape: PropTypes.oneOf(["circle", "rounded"]),
  status: PropTypes.oneOf(["online", "away", "offline"]),
};

export { Avatar };
export default Avatar;
