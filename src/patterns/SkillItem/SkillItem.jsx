import React from "react";
import PropTypes from "prop-types";
import { Progress } from "../../components/Progress/Progress.jsx";
import { Text } from "../../components/Text/Text.jsx";
import styles from "./SkillItem.module.scss";

/**
 * Pattern (portfolio) — SkillItem
 * Icon, name and level. Level is shown as a bar, not as a score claim.
 */
function SkillItem({ icon, name, level, description }) {
  return (
    <div className={styles.item}>
      <div className={styles.header}>
        {icon ? (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        ) : null}
        <Text variant="label" as="span">
          {name}
        </Text>
      </div>
      {level !== undefined ? <Progress value={level} size="sm" label={`${name}の習熟度`} /> : null}
      {description ? (
        <Text variant="caption" tone="secondary" as="span">
          {description}
        </Text>
      ) : null}
    </div>
  );
}

SkillItem.propTypes = {
  icon: PropTypes.node,
  name: PropTypes.node.isRequired,
  level: PropTypes.number,
  description: PropTypes.node,
};

export { SkillItem };
export default SkillItem;
