import styles from "./Card.module.css";

/* Card that groups a heading, body, and actions. It can be a
 * plain surface or a whole-card link. CardGrid stacks cards
 * on narrow screens and lines up two or three on wide ones.
 * Styles live only in Card.module.css; this file uses class
 * names only. */

const variantClasses = {
  outline: "is-outline",
  shadow: "is-shadow",
  filled: "is-filled",
};

const stateClasses = {
  hover: "is-hover",
  focus: "is-focus",
};

export const Card = (props) => {
  const {
    title,
    description,
    imageLabel,
    variant = "outline",
    href,
    disabled = false,
    state,
    children,
    className = "",
  } = props;

  const cardClasses = [
    styles["c-card"],
    variantClasses[variant] ? styles[variantClasses[variant]] : "",
    href && !disabled ? styles["is-clickable"] : "",
    disabled ? styles["is-disabled"] : "",
    stateClasses[state] ? styles[stateClasses[state]] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {imageLabel ? (
        <div className={styles["c-card__image"]} aria-hidden="true">
          {imageLabel}
        </div>
      ) : null}
      <div className={styles["c-card__body"]}>
        {title ? <h3 className={styles["c-card__title"]}>{title}</h3> : null}
        {description ? (
          <p className={styles["c-card__description"]}>{description}</p>
        ) : null}
        {children ? (
          <div className={styles["c-card__actions"]}>{children}</div>
        ) : null}
      </div>
    </>
  );

  if (href && !disabled) {
    return (
      <a className={cardClasses} href={href}>
        {content}
      </a>
    );
  }

  return (
    <article className={cardClasses} aria-disabled={disabled || undefined}>
      {content}
    </article>
  );
};

export const CardGrid = ({ children }) => (
  <div className={styles["c-card-grid"]}>
    <div className={styles["c-card-grid__inner"]}>{children}</div>
  </div>
);

export default Card;
