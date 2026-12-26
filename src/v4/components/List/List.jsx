import { Icon } from "../Icon/Icon.jsx";
import styles from "./List.module.css";

const defaultItems = [
  {
    id: "item-1",
    title: "お知らせ",
    description: "新しい案内を確認できます。",
    meta: "12月26日",
    href: "#news",
    selected: false,
    disabled: false,
  },
  {
    id: "item-2",
    title: "アカウント設定",
    description: "名前と連絡先を変更できます。",
    meta: "",
    href: "#account",
    selected: false,
    disabled: false,
  },
  {
    id: "item-3",
    title: "通知設定",
    description: "受け取る通知の種類を選べます。",
    meta: "オン",
    href: "#notifications",
    selected: false,
    disabled: false,
  },
];

export const List = ({
  items = defaultItems,
  variant = "divided",
  density = "comfortable",
  ordered = false,
  showChevron = true,
  ariaLabel = "項目",
  emptyMessage = "表示できる項目がありません。",
}) => {
  const ListTag = ordered ? "ol" : "ul";
  const rootClass = [
    styles["c-list"],
    variant === "card" ? styles["c-list--card"] : "",
    variant === "plain" ? styles["c-list--plain"] : "",
    density === "compact" ? styles["c-list--compact"] : "",
    ordered ? styles["c-list--ordered"] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <ListTag aria-label={ariaLabel} className={rootClass}>
      {items.length > 0 ? (
        items.map((item, index) => {
          const content = (
            <>
              <span className={styles["c-list__body"]}>
                <span className={styles["c-list__title"]}>{item.title}</span>
                {item.description ? (
                  <span className={styles["c-list__description"]}>
                    {item.description}
                  </span>
                ) : null}
              </span>
              {item.meta ? (
                <span className={styles["c-list__meta"]}>
                  {item.meta}
                </span>
              ) : null}
              {item.selected ? (
                <span
                  role="img"
                  aria-label="選択中"
                  className={styles["c-list__selected-icon"]}
                >
                  <Icon name="check" size={20} stroke={2} />
                </span>
              ) : item.href && showChevron ? (
                <span className={styles["c-list__chevron"]} aria-hidden="true">
                  <Icon name="chevron-right" size={20} stroke={2} />
                </span>
              ) : null}
            </>
          );
          const contentClass = styles["c-list__content"];
          return (
            <li
              key={item.id || index}
              aria-current={item.selected ? "true" : undefined}
              className={[
                styles["c-list__item"],
                item.selected ? styles["is-selected"] : "",
                item.disabled ? styles["is-disabled"] : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {item.href && !item.disabled ? (
                <a
                  href={item.href}
                  onClick={(event) => event.preventDefault()}
                  className={contentClass}
                >
                  {content}
                </a>
              ) : (
                <span
                  aria-disabled={item.disabled || undefined}
                  className={contentClass}
                >
                  {content}
                </span>
              )}
            </li>
          );
        })
      ) : (
        <li className={styles["c-list__empty"]}>{emptyMessage}</li>
      )}
    </ListTag>
  );
};

export default List;
