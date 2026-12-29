import { cloneElement, isValidElement, useId, useState } from "react";
import styles from "./Tooltip.module.css";

/* A short note shown while the trigger is hovered or focused.
 * The trigger is passed as children. Styles live only in
 * Tooltip.module.css; this file uses class names only. */

const placementClasses = {
  top: "is-top",
  bottom: "is-bottom",
  left: "is-left",
  right: "is-right",
};

export const Tooltip = (props) => {
  const {
    label,
    placement = "top",
    defaultOpen = false,
    children,
    className = "",
  } = props;

  const [open, setOpen] = useState(defaultOpen);
  const tooltipId = useId().replace(/:/g, "");

  const rootClasses = [styles["c-tooltip"], className]
    .filter(Boolean)
    .join(" ");

  const bubbleClasses = [
    styles["c-tooltip__bubble"],
    placementClasses[placement] ? styles[placementClasses[placement]] : "",
    open ? styles["is-open"] : "",
  ]
    .filter(Boolean)
    .join(" ");

  const trigger = isValidElement(children)
    ? cloneElement(children, {
        "aria-describedby": open ? tooltipId : undefined,
      })
    : children;

  return (
    <span
      className={rootClasses}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {trigger}
      <span id={tooltipId} role="tooltip" className={bubbleClasses}>
        {label}
      </span>
    </span>
  );
};

export default Tooltip;
