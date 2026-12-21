import React from "react";
import PropTypes from "prop-types";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Chip } from "../../components/Chip/Chip.jsx";
import { Text } from "../../components/Text/Text.jsx";
import styles from "./ArticleCard.module.scss";

/**
 * Pattern (blog) — ArticleCard
 * Date, category, title, excerpt and tags. The whole card is a link.
 */
function ArticleCard({ href, date, category, title, excerpt, tags = [] }) {
  return (
    <a className={styles.card} href={href}>
      <span className={styles.meta}>
        {date ? (
          <Text variant="caption" tone="secondary" as="span">
            {date}
          </Text>
        ) : null}
        {category ? <Badge tone="accent">{category}</Badge> : null}
      </span>
      <Text variant="heading3" as="span">
        {title}
      </Text>
      {excerpt ? (
        <Text variant="body-sm" tone="secondary" as="span">
          {excerpt}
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
    </a>
  );
}

ArticleCard.propTypes = {
  href: PropTypes.string.isRequired,
  date: PropTypes.node,
  category: PropTypes.string,
  title: PropTypes.node.isRequired,
  excerpt: PropTypes.node,
  tags: PropTypes.arrayOf(PropTypes.string),
};

export { ArticleCard };
export default ArticleCard;
