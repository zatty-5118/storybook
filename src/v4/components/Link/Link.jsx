import { Icon } from "../Icon/Icon.jsx";
import styles from "./Link.module.css";

const variantClasses = {
  default: styles.default,
  subtle: styles.subtle,
  inverse: styles.inverse,
};

const stateClasses = {
  visited: styles.stateVisited,
  hover: styles.stateHover,
  active: styles.stateActive,
  focus: styles.stateFocus,
};

export const Link = ({
  variant = "default",
  href = "/guide",
  label,
  children,
  external = false,
  showIcon = false,
  state = "default",
  onClick,
  ariaLabel,
  ariaCurrent,
  className,
  ...rest
}) => {
  const classNames = [
    styles.root,
    variantClasses[variant] ?? styles.default,
    stateClasses[state],
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <a
      {...rest}
      href={href}
      target={external ? "_blank" : rest.target}
      rel={external ? "noopener noreferrer" : rest.rel}
      aria-label={ariaLabel ?? rest["aria-label"]}
      aria-current={ariaCurrent ?? rest["aria-current"]}
      onClick={
        onClick ?? ((event) => event.preventDefault())
      }
      className={classNames}
    >
      {children ?? label ?? "料金プランを見る"}
      {external ? (
        <span aria-hidden="true" className={styles.icon}>
          <Icon name="external" size={16} stroke={2} />
        </span>
      ) : showIcon ? (
        <span aria-hidden="true" className={styles.icon}>
          <Icon name="arrow-right" size={16} stroke={2} />
        </span>
      ) : null}
      {external ? (
        <span className={styles.srOnly}>（新しいタブで開きます）</span>
      ) : null}
    </a>
  );
};

export default Link;
