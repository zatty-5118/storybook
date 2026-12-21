import React from "react";
import PropTypes from "prop-types";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Chip } from "../../components/Chip/Chip.jsx";
import { Text } from "../../components/Text/Text.jsx";
import styles from "./WorkCard.module.scss";

/**
 * Pattern (portfolio) — WorkCard
 * Thumbnail, number, category, title, description and tags.
 * With href the whole card is a link; with onClick it is a button.
 */
function WorkCard({ image, imageAlt = "", number, category, title, description, tags = [], href, onClick }) {
  const content = (
    <>
      <span className={styles.thumb}>
        {image ? <img src={image} alt={imageAlt} loading="lazy" /> : null}
        {number ? <span className={styles.number}>{number}</span> : null}
      </span>
      <span className={styles.body}>
        {category ? (
          <span>
            <Badge tone="accent">{category}</Badge>
          </span>
        ) : null}
        <Text variant="heading3" as="span">
          {title}
        </Text>
        {description ? (
          <Text variant="body-sm" tone="secondary" as="span">
            {description}
          </Text>
        ) : null}
        {tags.length > 0 ? (
          <span className={styles.tags}>
            {tags.map((tag) => (
              <Chip key={tag} size="sm" variant="outline">
                {tag}
              </Chip>
            ))}
          </span>
        ) : null}
      </span>
    </>
  );

  if (href) {
    return (
      <a className={styles.card} href={href}>
        {content}
      </a>
    );
  }
  if (onClick) {
    return (
      <button type="button" className={styles.card} onClick={onClick}>
        {content}
      </button>
    );
  }
  return <article className={styles.card}>{content}</article>;
}

WorkCard.propTypes = {
  image: PropTypes.string,
  imageAlt: PropTypes.string,
  number: PropTypes.string,
  category: PropTypes.string,
  title: PropTypes.node.isRequired,
  description: PropTypes.node,
  tags: PropTypes.arrayOf(PropTypes.string),
  href: PropTypes.string,
  onClick: PropTypes.func,
};

export { WorkCard };
export default WorkCard;
