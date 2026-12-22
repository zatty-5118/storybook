import React from "react";
import PropTypes from "prop-types";
import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Chip } from "../../components/Chip/Chip.jsx";
import { Dialog } from "../../components/Dialog/Dialog.jsx";
import { Text } from "../../components/Text/Text.jsx";
import styles from "./WorkModal.module.scss";

/**
 * Pattern (portfolio) — WorkModal
 * Work detail on top of Dialog. links: [{ label, href, primary }]
 */
function WorkModal({ open, onClose, image, imageAlt = "", category, title, description, tags = [], links = [] }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="lg"
      title={title}
      footer={
        links.length > 0 ? (
          <>
            {links.map((link) => (
              <Button
                key={link.href}
                href={link.href}
                variant={link.primary ? "primary" : "secondary"}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </Button>
            ))}
          </>
        ) : null
      }
    >
      <div className={styles.content}>
        {image ? <img className={styles.image} src={image} alt={imageAlt} /> : null}
        {category ? (
          <span>
            <Badge tone="accent">{category}</Badge>
          </span>
        ) : null}
        {description ? <Text variant="body">{description}</Text> : null}
        {tags.length > 0 ? (
          <span className={styles.tags}>
            {tags.map((tag) => (
              <Chip key={tag} size="sm" variant="outline">
                {tag}
              </Chip>
            ))}
          </span>
        ) : null}
      </div>
    </Dialog>
  );
}

WorkModal.propTypes = {
  open: PropTypes.bool,
  onClose: PropTypes.func,
  image: PropTypes.string,
  imageAlt: PropTypes.string,
  category: PropTypes.string,
  title: PropTypes.node.isRequired,
  description: PropTypes.node,
  tags: PropTypes.arrayOf(PropTypes.string),
  links: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.node.isRequired,
      href: PropTypes.string.isRequired,
      primary: PropTypes.bool,
    }),
  ),
};

export { WorkModal };
export default WorkModal;
