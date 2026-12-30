import styles from "./Themes.module.css";

/* Shared pieces for the four site-theme patterns (brand,
 * corporate, campaign, admin). The themes differ in primary
 * colour, density and what each section is for; the editorial
 * grammar — left-aligned headings, a numbered English eyebrow
 * label and a hairline rule — is shared. Styles live only in
 * Themes.module.css; this file uses class names only. */

export const Eyebrow = ({ index, label, inverse = false }) => (
  <p
    className={
      inverse
        ? `${styles["c-theme-eyebrow"]} ${styles["c-theme-eyebrow--inverse"]}`
        : styles["c-theme-eyebrow"]
    }
  >
    <span className={styles["c-theme-eyebrow__label"]}>
      {index ? `${index} — ` : null}
      {label}
    </span>
    <span className={styles["c-theme-eyebrow__rule"]} aria-hidden="true" />
  </p>
);

export const SectionHeading = ({ index, eyebrow, title, lead }) => (
  <div className={styles["c-theme-heading"]}>
    <Eyebrow index={index} label={eyebrow} />
    <h2 className={styles["c-theme-heading__title"]}>{title}</h2>
    {lead ? <p className={styles["c-theme-heading__lead"]}>{lead}</p> : null}
  </div>
);

export const Phrase = ({ children }) => (
  <span className={styles["c-theme-heading__title-phrase"]}>{children}</span>
);

