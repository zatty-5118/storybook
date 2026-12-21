import React, { useState } from "react";
import PropTypes from "prop-types";
import styles from "./CodeBlock.module.scss";

/**
 * Pattern (blog) — CodeBlock
 * Filename / language header and a copy button. Highlighting is the site's job.
 */
function CodeBlock({ code, language, filename }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <figure className={styles.block}>
      <figcaption className={styles.header}>
        <span className={styles.name}>{filename || language || "code"}</span>
        <button type="button" className={styles.copy} onClick={copy}>
          {copied ? "コピーしました" : "コピー"}
        </button>
      </figcaption>
      <pre className={styles.pre}>
        <code>{code}</code>
      </pre>
    </figure>
  );
}

CodeBlock.propTypes = {
  code: PropTypes.string.isRequired,
  language: PropTypes.string,
  filename: PropTypes.string,
};

export { CodeBlock };
export default CodeBlock;
