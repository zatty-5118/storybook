import { Children, isValidElement, useId, useRef, useState } from "react";
import { Badge } from "../Badge/Badge.jsx";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Tabs.module.css";

/* Tabs that switch the panel below. The sliding variant keeps
 * equal-width tabs and moves one underline under the chosen
 * tab. Styles live only in Tabs.module.css; this file uses
 * class names only. */

const stateClasses = {
  hover: "is-hover",
  focus: "is-focus",
};

export const Tab = () => null;

export const Tabs = (props) => {
  const {
    children,
    value,
    defaultValue,
    variant = "underline",
    onChange,
    className = "",
  } = props;

  const items = Children.toArray(children)
    .filter(isValidElement)
    .map((child) => ({ ...child.props, content: child.props.children }));

  const [innerValue, setInnerValue] = useState(
    defaultValue ?? items[0]?.value,
  );
  const current = value ?? innerValue;
  const currentIndex = Math.max(
    items.findIndex((item) => item.value === current),
    0,
  );
  const baseId = useId().replace(/:/g, "");
  const tabRefs = useRef([]);

  const select = (next) => {
    if (value === undefined) {
      setInnerValue(next);
    }
    if (onChange) {
      onChange(next);
    }
  };

  const onKeyDown = (event, index) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
      return;
    }
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    let nextIndex = index;
    for (let count = 0; count < items.length; count += 1) {
      nextIndex = (nextIndex + step + items.length) % items.length;
      if (!items[nextIndex].disabled) {
        break;
      }
    }
    select(items[nextIndex].value);
    tabRefs.current[nextIndex]?.focus();
  };

  const rootClasses = [
    styles["c-tabs"],
    variant === "sliding" ? styles["is-sliding"] : "",
    variant === "pill" ? styles["is-pill"] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const indicatorClasses = [
    styles["c-tabs__indicator"],
    styles[`is-count-${items.length}`],
    styles[`is-index-${currentIndex}`],
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClasses}>
      <div className={styles["c-tabs__list"]} role="tablist">
        {items.map((item, index) => {
          const selected = item.value === current;
          const tabClasses = [
            styles["c-tabs__tab"],
            selected ? styles["is-selected"] : "",
            stateClasses[item.state] ? styles[stateClasses[item.state]] : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <button
              key={item.value}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.value}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.value}`}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              className={tabClasses}
              onClick={() => select(item.value)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {item.icon ? <Icon name={item.icon} size={18} /> : null}
              <span>{item.label}</span>
              {item.badge !== undefined ? (
                <Badge count={item.badge} variant="error" />
              ) : null}
            </button>
          );
        })}
        {variant === "sliding" || variant === "pill" ? (
          <span className={indicatorClasses} aria-hidden="true" />
        ) : null}
      </div>
      {items.map((item) => (
        <div
          key={item.value}
          role="tabpanel"
          id={`${baseId}-panel-${item.value}`}
          aria-labelledby={`${baseId}-tab-${item.value}`}
          hidden={item.value !== current}
          className={styles["c-tabs__panel"]}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
};

export default Tabs;
