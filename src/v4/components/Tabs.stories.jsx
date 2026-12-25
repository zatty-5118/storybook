import { useId, useRef, useState } from "react";
import {
  Title,
  Subtitle,
  Description,
  Primary,
  Controls,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-tabs {
  box-sizing: border-box;
  color: var(--cl-text-primary);
}

.c-tabs__list {
  border-bottom: 1px solid var(--cl-border-default);
  display: flex;
  gap: var(--sp-4);
  overflow-x: auto;
}

.c-tabs__tab {
  align-items: center;
  background: transparent;
  border: 0;
  border-bottom: 3px solid transparent;
  box-sizing: border-box;
  color: var(--cl-text-secondary);
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  font-size: 16px;
  gap: var(--sp-8);
  justify-content: center;
  line-height: 1.5;
  margin-bottom: -1px;
  min-height: 44px;
  padding: var(--sp-8) var(--sp-16);
  transition:
    border-color var(--mo-response) var(--mo-ease-standard),
    color var(--mo-response) var(--mo-ease-standard);
  white-space: nowrap;
}

.c-tabs__tab:hover:not(:disabled) {
  color: var(--cl-text-primary);
}

.c-tabs__tab[aria-selected="true"] {
  border-bottom-color: var(--cl-focus-ring);
  color: var(--cl-text-primary);
  font-weight: 700;
}

.c-tabs__tab:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

.c-tabs__tab:disabled {
  color: var(--cl-text-disabled);
  cursor: not-allowed;
}

.c-tabs__badge {
  background: var(--cl-gray-100);
  border-radius: var(--rd-pill);
  color: var(--cl-text-secondary);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  line-height: 1.5;
  padding: 0 var(--sp-8);
}

.c-tabs__tab[aria-selected="true"] .c-tabs__badge {
  background: var(--cl-focus-ring);
  color: var(--cl-text-inverse);
}

.c-tabs__panel {
  line-height: 1.7;
  padding: var(--sp-24) 0;
}

.c-tabs--pill .c-tabs__list {
  background: var(--cl-gray-50);
  border: 1px solid var(--cl-border-default);
  border-radius: var(--rd-pill);
  padding: var(--sp-4);
}

.c-tabs--pill .c-tabs__tab {
  border-bottom: 0;
  border-radius: var(--rd-pill);
  margin-bottom: 0;
}

.c-tabs--pill .c-tabs__tab[aria-selected="true"] {
  background: var(--cl-white-50);
  box-shadow: var(--sh-card);
}

.c-tabs--full-width .c-tabs__tab {
  flex: 1;
}

@media (prefers-reduced-motion: reduce) {
  .c-tabs__tab {
    transition: none;
  }
}`;

const componentDescription = [
  "同じ場所で、内容のまとまりを切り替えて表示するための部品です。",
  "選ばれているタブと、その内容を対応させて示します。",
  "",
  "選ばれているタブは、色だけでなく線と太さでも示します。",
  "タブにはaria-selectedを付け、内容とはaria-controlsとaria-labelledbyで結び付けます。",
  "左右の矢印キーでタブの間を移動できます。",
  "押せる範囲は44px以上にします。",
  "",
  "タブはitemsに配列で渡します。",
  "itemsの各項目には、識別子と名前と内容を指定します。",
  "選べないタブは、disabledで示します。",
  "件数は、名前の横に小さく示します。",
  "画面ごとにitemsだけを変えて使い回します。",
  "",
  "ページの移動には使いません。",
  "移動先を示す場合は、NavigationやLinkを使います。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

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

const Tabs = ({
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

  return (
    <div
      style={{
        boxSizing: "border-box",
        color: "#333333",
        fontFamily: sansFamily,
        maxWidth: "640px",
        width: "92vw",
      }}
    >
      <div
        role="tablist"
        aria-label={ariaLabel}
        style={{
          borderBottom:
            variant === "pill" ? "1px solid #dddddd" : "1px solid #dddddd",
          border:
            variant === "pill" ? "1px solid #dddddd" : undefined,
          borderRadius: variant === "pill" ? "9999px" : undefined,
          background: variant === "pill" ? "#f7f7f7" : "transparent",
          display: "flex",
          gap: "4px",
          overflowX: "auto",
          padding: variant === "pill" ? "4px" : 0,
        }}
      >
        {items.map((item, index) => {
          const isSelected = active && item.id === active.id;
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
              style={{
                alignItems: "center",
                background:
                  variant === "pill" && isSelected ? "#ffffff" : "transparent",
                border: 0,
                borderBottom:
                  variant === "pill"
                    ? "0"
                    : `3px solid ${isSelected ? "#227fb4" : "transparent"}`,
                borderRadius: variant === "pill" ? "9999px" : 0,
                boxShadow:
                  variant === "pill" && isSelected
                    ? "0 1px 2px rgb(0 0 0 / 0.08)"
                    : "none",
                boxSizing: "border-box",
                color: item.disabled
                  ? "#999999"
                  : isSelected
                    ? "#333333"
                    : "#666666",
                cursor: item.disabled ? "not-allowed" : "pointer",
                display: "inline-flex",
                flex: fullWidth ? 1 : undefined,
                fontFamily: sansFamily,
                fontSize: "16px",
                fontWeight: isSelected ? 700 : 400,
                gap: "8px",
                justifyContent: "center",
                lineHeight: 1.5,
                marginBottom: variant === "pill" ? 0 : "-1px",
                minHeight: "44px",
                padding: "8px 16px",
                transition:
                  "border-color 150ms cubic-bezier(0.22, 1, 0.36, 1), color 150ms cubic-bezier(0.22, 1, 0.36, 1), background-color 150ms cubic-bezier(0.22, 1, 0.36, 1)",
                whiteSpace: "nowrap",
              }}
            >
              {item.label}
              {item.badge ? (
                <span
                  style={{
                    background: isSelected ? "#227fb4" : "#eeeeee",
                    borderRadius: "9999px",
                    color: isSelected ? "#ffffff" : "#666666",
                    fontSize: "12px",
                    fontVariantNumeric: "tabular-nums",
                    lineHeight: 1.5,
                    padding: "0 8px",
                  }}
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
          id={`c-tabs-${generatedId}-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`c-tabs-${generatedId}-tab-${active.id}`}
          tabIndex={0}
          style={{
            fontSize: "16px",
            lineHeight: 1.7,
            padding: "24px 0",
          }}
        >
          {active.content}
        </div>
      ) : null}
    </div>
  );
};

const tabsCode = ({
  items = defaultItems,
  defaultSelected = "overview",
  variant = "underline",
  ariaLabel = "内容の切り替え",
  fullWidth = false,
} = {}) =>
  [
    "<Tabs",
    "  items={[",
    ...items.map(
      (item) =>
        `    { id: ${JSON.stringify(item.id)}, label: ${JSON.stringify(item.label)}, content: ${JSON.stringify(item.content)}, badge: ${JSON.stringify(item.badge || "")}, disabled: ${Boolean(item.disabled)} },`,
    ),
    "  ]}",
    `  defaultSelected=${JSON.stringify(defaultSelected)}`,
    `  variant=${JSON.stringify(variant)}`,
    `  ariaLabel=${JSON.stringify(ariaLabel)}`,
    `  fullWidth={${fullWidth}}`,
    "/>",
  ].join("\n");

const accountItems = [
  {
    id: "profile",
    label: "プロフィール",
    content: "名前や自己紹介など、公開される情報をここで変更します。",
    badge: "",
    disabled: false,
  },
  {
    id: "notifications",
    label: "通知",
    content: "通知を受け取る種類と、受け取る方法をここで変更します。",
    badge: "3",
    disabled: false,
  },
  {
    id: "security",
    label: "セキュリティ",
    content: "パスワードや確認方法など、安全に関する設定をここで変更します。",
    badge: "",
    disabled: false,
  },
];

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "32px",
  justifyItems: "start",
};

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: componentDescription,
      },
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Description />
          <Primary />
          <Controls />
          <Stories />
          <Heading>CSS</Heading>
          <Source code={cssSnippet} language="css" />
        </>
      ),
    },
  },
  argTypes: {
    items: {
      control: "object",
      description:
        "タブの配列です。各項目にidとlabelとcontentを指定します。badgeとdisabledも指定できます。",
    },
    defaultSelected: {
      control: "text",
      description: "最初に選ばれているタブのidです。",
    },
    variant: {
      control: "select",
      options: ["underline", "pill"],
      description: "タブの見た目です。",
    },
    ariaLabel: {
      control: "text",
      description: "タブのまとまりの名前です。",
    },
    fullWidth: {
      control: "boolean",
      description: "タブを横幅いっぱいに均等に広げます。",
    },
  },
  args: {
    items: defaultItems,
    defaultSelected: "overview",
    variant: "underline",
    ariaLabel: "内容の切り替え",
    fullWidth: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsでタブの内容と見た目を切り替えて確認します。\nタブを押すと、対応する内容が切り替わります。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => tabsCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Tabs />
      <Tabs variant="pill" />
      <Tabs fullWidth />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "基本の形は、選ばれているタブの下に線を示します。\n短い切り替えでは、丸い形の中にタブを並べます。\nタブの数が少ない場合は、横幅いっぱいに均等に広げます。",
      },
      source: {
        code: [
          tabsCode(),
          tabsCode({ variant: "pill" }),
          tabsCode({ fullWidth: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <Tabs defaultSelected="features" />
      <Tabs
        items={accountItems}
        defaultSelected="notifications"
        ariaLabel="アカウント設定の切り替え"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選ばれているタブは、線と太さで示します。\n選ばれているタブにはaria-selectedを付けます。\n選べないタブは、押せない状態として示します。\n件数は、名前の横に小さく示します。\n左右の矢印キーでタブの間を移動できます。",
      },
      source: {
        code: [
          tabsCode({ defaultSelected: "features" }),
          tabsCode({
            items: accountItems,
            defaultSelected: "notifications",
            ariaLabel: "アカウント設定の切り替え",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div style={sectionStyle}>
      <Tabs
        items={accountItems}
        ariaLabel="アカウント設定の切り替え"
        variant="pill"
        fullWidth
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "同じ場所で内容を切り替える場合に使います。\nタブの名前は、内容が分かる短い言葉にします。\nページの移動には使わず、移動先はNavigationやLinkで示します。",
      },
      source: {
        code: tabsCode({
          items: accountItems,
          ariaLabel: "アカウント設定の切り替え",
          variant: "pill",
          fullWidth: true,
        }),
        language: "jsx",
      },
    },
  },
};
