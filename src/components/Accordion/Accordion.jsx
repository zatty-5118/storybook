import { Children, isValidElement, useId, useState } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Accordion.module.css";

/* Headings that open and close their panel. Panel content is
 * passed as children of AccordionItem. Styles live only in
 * Accordion.module.css; this file uses class names only. */

const stateClasses = {
  hover: "is-hover",
  focus: "is-focus",
};

export const AccordionItem = () => null;

export const Accordion = (props) => {
  const {
    children,
    multiple = false,
    defaultOpen = [],
    onChange,
    className = "",
  } = props;

  const items = Children.toArray(children)
    .filter(isValidElement)
    .map((child) => ({ ...child.props, content: child.props.children }));

  const [openValues, setOpenValues] = useState(defaultOpen);
  const baseId = useId().replace(/:/g, "");

  const toggle = (value) => {
    const isOpen = openValues.includes(value);
    const next = isOpen
      ? openValues.filter((open) => open !== value)
      : multiple
        ? [...openValues, value]
        : [value];
    setOpenValues(next);
    if (onChange) {
      onChange(next);
    }
  };

  const rootClasses = [styles["c-accordion"], className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClasses}>
      {items.map((item) => {
        const open = openValues.includes(item.value);
        const headingClasses = [
          styles["c-accordion__heading"],
          open ? styles["is-open"] : "",
          stateClasses[item.state] ? styles[stateClasses[item.state]] : "",
        ]
          .filter(Boolean)
          .join(" ");
        const panelClasses = [
          styles["c-accordion__panel"],
          open ? styles["is-open"] : "",
        ]
          .filter(Boolean)
          .join(" ");

        return (
          <div key={item.value} className={styles["c-accordion__item"]}>
            <h3 className={styles["c-accordion__title"]}>
              <button
                type="button"
                id={`${baseId}-heading-${item.value}`}
                aria-expanded={open}
                aria-controls={`${baseId}-panel-${item.value}`}
                disabled={item.disabled}
                className={headingClasses}
                onClick={() => toggle(item.value)}
              >
                {item.icon ? <Icon name={item.icon} size={20} /> : null}
                <span className={styles["c-accordion__label"]}>
                  {item.title}
                </span>
                <span className={styles["c-accordion__chevron"]}>
                  <Icon name="chevron-down" size={20} />
                </span>
              </button>
            </h3>
            <div
              id={`${baseId}-panel-${item.value}`}
              role="region"
              aria-labelledby={`${baseId}-heading-${item.value}`}
              className={panelClasses}
            >
              <div className={styles["c-accordion__panel-inner"]}>
                <div className={styles["c-accordion__content"]}>
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
