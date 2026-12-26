import { Icon } from "../Icon/Icon.jsx";
import styles from "./Card.module.css";

const variantClassNames = {
  elevated: "elevated",
  outlined: "outlined",
  filled: "filled",
};

const stateClassNames = {
  default: "",
  hover: "stateHover",
  focus: "stateFocus",
  selected: "stateSelected",
  disabled: "stateDisabled",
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
        styles.root,
        styles[variantClassNames[variant]] ?? "",
        horizontal ? styles.horizontal : "",
        isLink ? styles.rootLink : "",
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
          className={[styles.media, horizontal ? styles.mediaHorizontal : ""]
            .filter(Boolean)
            .join(" ")}
        />
      ) : null}
      <div className={styles.body}>
        {meta ? <p className={styles.meta}>{meta}</p> : null}
        <h3 className={styles.title}>{title}</h3>
        {description ? (
          <p className={styles.description}>{description}</p>
        ) : null}
        {actionLabel ? (
          <span className={styles.action}>
            {actionLabel}
            <Icon name="arrow-right" size={18} />
          </span>
        ) : null}
      </div>
      {effectiveState === "selected" ? (
        <span aria-hidden="true" className={styles.selectedMark}>
          <Icon name="check" size={16} stroke={3} />
        </span>
      ) : null}
    </Tag>
  );
};

export default Card;
