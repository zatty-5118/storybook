import styles from "./Themes.module.css";

/* The one piece shared by the four site-theme patterns.
 * The themes no longer share a heading grammar: brand drifts
 * without dividers, corporate is a site frame with a header
 * and footer, campaign pushes towards applying, and admin is
 * dense screens. What stays common is breaking headings
 * between phrases, never inside a word. Styles live only in
 * Themes.module.css; this file uses class names only. */

export const Phrase = ({ children }) => (
  <span className={styles["c-theme-phrase"]}>{children}</span>
);
