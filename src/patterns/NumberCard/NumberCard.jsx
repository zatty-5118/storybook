import React from "react";
import PropTypes from "prop-types";
import { Text } from "../../components/Text/Text.jsx";
import styles from "./NumberCard.module.scss";

/**
 * Pattern (portfolio) — NumberCard
 * One big number with a label. The number is the protagonist.
 */
function NumberCard({ number, unit, label, description }) {
  return (
    <div className={styles.card}>
      <p className={styles.number}>
        {number}
        {unit ? <span className={styles.unit}>{unit}</span> : null}
      </p>
      <Text variant="label" as="p">
        {label}
      </Text>
      {description ? (
        <Text variant="body-sm" tone="secondary" as="p">
          {description}
        </Text>
      ) : null}
    </div>
  );
}

NumberCard.propTypes = {
  number: PropTypes.node.isRequired,
  unit: PropTypes.node,
  label: PropTypes.node.isRequired,
  description: PropTypes.node,
};

export { NumberCard };
export default NumberCard;
