import { useId, useState } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Accordion.module.css";

const defaultItems = [
  {
    id: "shipping",
    title: "配送について",
    content:
      "注文の確認後、2営業日以内に発送します。配送の状況は、発送後に送るお知らせから確認できます。",
    disabled: false,
  },
  {
    id: "returns",
    title: "返品と交換について",
    content:
      "商品の到着後14日以内であれば、返品と交換を受け付けます。手続きの前に、注文番号を用意してください。",
    disabled: false,
  },
  {
    id: "payment",
    title: "支払いについて",
    content:
      "クレジットカードと銀行振込を利用できます。支払いの確認後に、注文の手続きを進めます。",
    disabled: false,
  },
  {
    id: "warranty",
    title: "保証について",
    content: "保証の内容は、商品ごとに異なります。",
    disabled: true,
  },
];

export const Accordion = ({
  items = defaultItems,
  defaultOpen = ["shipping"],
  allowMultiple = false,
  variant = "divided",
  ariaLabel = "よくある質問",
}) => {
  const generatedId = useId().replaceAll(":", "");
  const [openIds, setOpenIds] = useState(() =>
    (Array.isArray(defaultOpen) ? defaultOpen : [defaultOpen]).filter((id) =>
      items.some((item) => item.id === id && !item.disabled),
    ),
  );

  const toggle = (item) => {
    setOpenIds((current) => {
      if (current.includes(item.id)) {
        return current.filter((id) => id !== item.id);
      }
      return allowMultiple ? [...current, item.id] : [item.id];
    });
  };

  const rootClassName = [
    styles["c-accordion"],
    variant === "card" ? styles["c-accordion--card"] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div aria-label={ariaLabel} className={rootClassName}>
      {items.map((item, index) => {
        const isOpen = openIds.includes(item.id);
        const buttonId = `c-accordion-${generatedId}-button-${item.id}`;
        const panelId = `c-accordion-${generatedId}-panel-${item.id}`;
        const itemClassName = [
          styles["c-accordion__item"],
          variant === "card" ? styles["c-accordion__item--card"] : "",
          variant === "divided" && index === 0
            ? styles["c-accordion__item--first"]
            : "",
          isOpen ? styles["is-open"] : "",
        ]
          .filter(Boolean)
          .join(" ");
        return (
          <div key={item.id} className={itemClassName}>
            <h3 className={styles["c-accordion__heading"]}>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                disabled={item.disabled}
                onClick={() => toggle(item)}
                className={styles["c-accordion__button"]}
              >
                {item.title}
                <span
                  aria-hidden="true"
                  className={styles["c-accordion__chevron"]}
                >
                  <Icon name="chevron-down" size={20} stroke={2} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={styles["c-accordion__panel"]}
            >
              <div className={styles["c-accordion__panel-inner"]}>
                <div className={styles["c-accordion__panel-content"]}>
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
