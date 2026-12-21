import React from "react";
import PropTypes from "prop-types";
import { Text } from "../../components/Text/Text.jsx";
import styles from "./EmptyState.module.scss";

/**
 * Pattern — EmptyState
 * Nothing to show yet: icon, title, description and one action.
 */
function EmptyState({ icon, title, description, action }) {
  return (
    <div className={styles.empty}>
      {icon ? (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <Text variant="heading3" as="p">
        {title}
      </Text>
      {description ? (
        <Text variant="body-sm" tone="secondary" className={styles.description}>
          {description}
        </Text>
      ) : null}
      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
}

EmptyState.propTypes = {
  icon: PropTypes.node,
  title: PropTypes.node.isRequired,
  description: PropTypes.node,
  action: PropTypes.node,
};

export { EmptyState };
export default EmptyState;
