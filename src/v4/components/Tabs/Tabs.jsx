import { useId, useRef, useState } from "react";
import styles from "./Tabs.module.css";

const defaultItems = [
  {
    id: "overview",
    label: "概要",
    content: "サービスの概要と、主な特徴をここに示します。",
    badge: "",
    disabled: false,
  },
  {
    id: "features",
    label: "機能",
    content: "利用できる機能と、それぞれの使い方をここに示します。",
    badge: "12",
    disabled: false,
  },
  {
    id: "pricing",
    label: "料金",
    content: "料金の区分と、含まれる内容をここに示します。",
    badge: "",
    disabled: false,
  },
  {
    id: "support",
    label: "サポート",
    content: "問い合わせの方法と、対応時間をここに示します。",
    badge: "",
    disabled: true,
  },
];

export const Tabs = ({
  items = defaultItems,
  defaultSelected = "overview",
  variant = "underline",
  ariaLabel = "内容の切り替え",
  fullWidth = false,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const firstEnabled = items.find((item) => !item.disabled);
  const initial =
    items.find((item) => item.id === defaultSelected && !item.disabled) ||
    firstEnabled;
  const [selected, setSelected] = useState(initial ? initial.id : "");
  const tabRefs = useRef({});
  const active =
    items.find((item) => item.id === selected && !item.disabled) || initial;

  const selectAndFocus = (item) => {
    setSelected(item.id);
    const node = tabRefs.current[item.id];
    if (node) node.focus();
  };

  const onKeyDown = (event, index) => {
    const enabled = items
      .map((item, itemIndex) => ({ item, itemIndex }))
      .filter(({ item }) => !item.disabled);
    const position = enabled.findIndex(
      ({ itemIndex }) => itemIndex === index,
    );
    let next = null;

    if (event.key === "ArrowRight") {
      next = enabled[(position + 1) % enabled.length];
    } else if (event.key === "ArrowLeft") {
      next = enabled[(position - 1 + enabled.length) % enabled.length];
    } else if (event.key === "Home") {
      next = enabled[0];
    } else if (event.key === "End") {
      next = enabled[enabled.length - 1];
    }

    if (next) {
      event.preventDefault();
      selectAndFocus(next.item);
    }
  };

  const listClassName = [
    styles["c-tabs__list"],
    variant === "pill" ? styles["c-tabs__list--pill"] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={styles["c-tabs"]}>
      <div role="tablist" aria-label={ariaLabel} className={listClassName}>
        {items.map((item, index) => {
          const isSelected = active && item.id === active.id;
          const tabClassName = [
            styles["c-tabs__tab"],
            isSelected ? styles["is-selected"] : "",
            variant === "pill" ? styles["c-tabs__tab--pill"] : "",
            fullWidth ? styles["c-tabs__tab--full-width"] : "",
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[item.id] = node;
              }}
              id={`c-tabs-${generatedId}-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`c-tabs-${generatedId}-panel-${item.id}`}
              tabIndex={isSelected ? 0 : -1}
              disabled={item.disabled}
              onClick={() => setSelected(item.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={tabClassName}
            >
              {item.label}
              {item.badge ? (
                <span
                  className={[
                    styles["c-tabs__badge"],
                    isSelected ? styles["is-selected"] : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
      {active ? (
        <div
          key={active.id}
          id={`c-tabs-${generatedId}-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`c-tabs-${generatedId}-tab-${active.id}`}
          tabIndex={0}
          className={styles["c-tabs__panel"]}
        >
          {active.content}
        </div>
      ) : null}
    </div>
  );
};

export default Tabs;
