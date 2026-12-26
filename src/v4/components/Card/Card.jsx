import { Icon } from "../Icon/Icon.jsx";
import styles from "./Card.module.css";

const variantClassNames = {
  elevated: "c-card--elevated",
  outlined: "c-card--outlined",
  filled: "c-card--filled",
};

const stateClassNames = {
  default: "",
  hover: "is-hover",
  focus: "is-focused",
  selected: "is-selected",
  disabled: "is-disabled",
};

export const Card = ({
  variant = "elevated",
  layout = "vertical",
  title = "デザインの土台を整える",
  description = "色と余白と文字の決めを先に揃えると、画面ごとのばらつきが減ります。",
  meta = "ガイドライン",
  showImage = true,
  actionLabel = "詳しく見る",
  href = "",
  selected = false,
  disabled = false,
  state = "default",
}) => {
  const effectiveState = disabled ? "disabled" : selected ? "selected" : state;
  const isLink = Boolean(href) && !disabled;
  const Tag = isLink ? "a" : "article";
  const horizontal = layout === "horizontal";
  return (
    <Tag
      {...(isLink ? { href, onClick: (event) => event.preventDefault() } : {})}
      aria-disabled={disabled ? "true" : undefined}
      className={[
        styles["c-card"],
        styles[variantClassNames[variant]] ?? "",
        horizontal ? styles["c-card--horizontal"] : "",
        isLink ? styles["c-card--link"] : "",
        stateClassNames[effectiveState]
          ? styles[stateClassNames[effectiveState]]
          : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {showImage ? (
        <div
          aria-hidden="true"
          className={[styles["c-card__image"], horizontal ? styles["c-card__image--horizontal"] : ""]
            .filter(Boolean)
            .join(" ")}
        />
      ) : null}
      <div className={styles["c-card__body"]}>
        {meta ? <p className={styles["c-card__meta"]}>{meta}</p> : null}
        <h3 className={styles["c-card__title"]}>{title}</h3>
        {description ? (
          <p className={styles["c-card__description"]}>{description}</p>
        ) : null}
        {actionLabel ? (
          <span className={styles["c-card__action"]}>
            {actionLabel}
            <Icon name="arrow-right" size={18} />
          </span>
        ) : null}
      </div>
      {effectiveState === "selected" ? (
        <span aria-hidden="true" className={styles["c-card__selected-mark"]}>
          <Icon name="check" size={16} stroke={3} />
        </span>
      ) : null}
    </Tag>
  );
};

export default Card;
