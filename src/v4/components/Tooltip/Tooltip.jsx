import { useEffect, useId, useState } from "react";
import { Button } from "../Button/Button.jsx";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Tooltip.module.css";

const placementClassNames = {
  top: styles["c-tooltip__bubble--top"],
  bottom: styles["c-tooltip__bubble--bottom"],
  left: styles["c-tooltip__bubble--left"],
  right: styles["c-tooltip__bubble--right"],
};

const arrowPlacementClassNames = {
  top: styles["c-tooltip__arrow--top"],
  bottom: styles["c-tooltip__arrow--bottom"],
  left: styles["c-tooltip__arrow--left"],
  right: styles["c-tooltip__arrow--right"],
};

export const Tooltip = ({
  label = "補足を見る",
  content = "入力した内容は、送信するまで保存されません。",
  placement = "top",
  variant = "dark",
  defaultOpen = false,
  showArrow = true,
  showIcon = true,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const tooltipId = `c-tooltip-${generatedId}`;
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    setIsOpen(defaultOpen);
    setIsDismissed(false);
  }, [defaultOpen]);

  const open = () => {
    if (!isDismissed) setIsOpen(true);
  };
  const close = () => {
    setIsOpen(false);
    setIsDismissed(false);
  };

  const bubbleClassName = [
    styles["c-tooltip__bubble"],
    variant === "light" ? styles["c-tooltip__bubble--light"] : "",
    placementClassNames[placement] ?? placementClassNames.top,
  ]
    .filter(Boolean)
    .join(" ");
  const arrowClassName = [
    styles["c-tooltip__arrow"],
    arrowPlacementClassNames[placement] ?? arrowPlacementClassNames.top,
  ].join(" ");

  return (
    <span
      className={styles["c-tooltip"]}
      onMouseEnter={open}
      onMouseLeave={close}
      onFocus={open}
      onBlur={close}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setIsOpen(false);
          setIsDismissed(true);
        }
      }}
    >
      <Button
        variant="outline"
        icon={
          showIcon ? <Icon name="info" size={20} stroke={2} /> : undefined
        }
        aria-describedby={isOpen ? tooltipId : undefined}
        className={styles["c-tooltip__trigger"]}
      >
        {label}
      </Button>
      {isOpen ? (
        <span id={tooltipId} role="tooltip" className={bubbleClassName}>
          {content}
          {showArrow ? (
            <span aria-hidden="true" className={arrowClassName} />
          ) : null}
        </span>
      ) : null}
    </span>
  );
};

export default Tooltip;
