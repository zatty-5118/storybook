import { Check, ChevronRight } from "lucide-react";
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

const cssSnippet = `.c-list {
  color: var(--cl-text-primary);
  list-style: none;
  margin: 0;
  padding: 0;
}

.c-list__item {
  border-bottom: 1px solid var(--cl-border-default);
}

.c-list__item:last-child {
  border-bottom: 0;
}

.c-list__content {
  align-items: center;
  color: inherit;
  display: flex;
  gap: var(--sp-12);
  min-height: 44px;
  padding: var(--sp-12) var(--sp-16);
  text-decoration: none;
}

a.c-list__content:hover {
  background: var(--cl-gray-50);
}

a.c-list__content:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

.c-list__body {
  flex: 1;
  min-width: 0;
}

.c-list__title {
  font-weight: 700;
  line-height: 1.5;
}

.c-list__description {
  color: var(--cl-text-secondary);
  line-height: 1.7;
  margin-top: var(--sp-4);
}

.c-list__meta {
  color: var(--cl-text-secondary);
  flex-shrink: 0;
  line-height: 1.5;
}

.c-list__icon {
  color: var(--cl-text-secondary);
  flex-shrink: 0;
}

.c-list--plain .c-list__item {
  border-bottom: 0;
}

.c-list--card {
  border: 1px solid var(--cl-border-default);
  border-radius: var(--rd-card);
  overflow: hidden;
}

.c-list--compact .c-list__content {
  padding: var(--sp-8) var(--sp-12);
}

.c-list__item--selected .c-list__content {
  background: var(--cl-gray-100);
}

.c-list__item--disabled .c-list__content {
  color: var(--cl-text-disabled);
  pointer-events: none;
}

.c-list__empty {
  color: var(--cl-text-secondary);
  line-height: 1.7;
  padding: var(--sp-24) var(--sp-16);
  text-align: center;
}`;

const componentDescription = [
  "同じ種類の項目を縦に並べるためのリストです。",
  "お知らせや設定項目や、詳細へ進む項目の並びに使います。",
  "",
  "項目はitemsの配列で渡します。",
  "項目にはidとtitleとdescriptionとmetaとhrefとselectedとdisabledを指定します。",
  "画面ごとにitemsだけを変えて使い回します。",
  "",
  "hrefがある項目は、行全体をリンクにします。",
  "押せる範囲は44px以上にします。",
  "選択中は色とチェック印で示し、無効は文字で分かる形にします。",
  "順序に意味がある場合は、番号付きの形を使います。",
  "",
  "行と列の対応を読み取る内容には、表を使います。",
  "項目が無い場合は、空であることと次の行動を示します。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白は、Foundationsのトークンを参照します。",
].join("\n");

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

const List = ({
  items = defaultItems,
  variant = "divided",
  density = "comfortable",
  ordered = false,
  showChevron = true,
  ariaLabel = "項目",
  emptyMessage = "表示できる項目がありません。",
}) => {
  const ListTag = ordered ? "ol" : "ul";
  const itemPadding = density === "compact" ? "8px 12px" : "12px 16px";

  return (
    <ListTag
      aria-label={ariaLabel}
      style={{
        background: "#ffffff",
        border: variant === "card" ? "1px solid #dddddd" : undefined,
        borderRadius: variant === "card" ? "12px" : undefined,
        boxSizing: "border-box",
        color: "#333333",
        fontFamily: sansFamily,
        fontSize: "16px",
        listStyle: ordered ? undefined : "none",
        margin: 0,
        overflow: variant === "card" ? "hidden" : undefined,
        padding: ordered ? "0 0 0 24px" : 0,
        width: "min(640px, 90vw)",
      }}
    >
      {items.length > 0 ? (
        items.map((item, index) => {
          const content = (
            <>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span
                  style={{
                    display: "block",
                    fontWeight: 700,
                    lineHeight: 1.5,
                  }}
                >
                  {item.title}
                </span>
                {item.description ? (
                  <span
                    style={{
                      color: item.disabled ? "#999999" : "#666666",
                      display: "block",
                      lineHeight: 1.7,
                      marginTop: "4px",
                    }}
                  >
                    {item.description}
                  </span>
                ) : null}
              </span>
              {item.meta ? (
                <span
                  style={{
                    color: item.disabled ? "#999999" : "#666666",
                    flexShrink: 0,
                    lineHeight: 1.5,
                  }}
                >
                  {item.meta}
                </span>
              ) : null}
              {item.selected ? (
                <Check
                  aria-label="選択中"
                  size={20}
                  strokeWidth={2}
                  style={{ flexShrink: 0 }}
                />
              ) : item.href && showChevron ? (
                <ChevronRight
                  aria-hidden="true"
                  size={20}
                  strokeWidth={2}
                  style={{ color: "#666666", flexShrink: 0 }}
                />
              ) : null}
            </>
          );
          const contentStyle = {
            alignItems: "center",
            background: item.selected ? "#f2f2f2" : "transparent",
            boxSizing: "border-box",
            color: item.disabled ? "#999999" : "inherit",
            display: "flex",
            gap: "12px",
            minHeight: "44px",
            padding: itemPadding,
            pointerEvents: item.disabled ? "none" : undefined,
            textDecoration: "none",
          };
          return (
            <li
              key={item.id || index}
              aria-current={item.selected ? "true" : undefined}
              style={{
                borderBottom:
                  variant === "plain" || index === items.length - 1
                    ? undefined
                    : "1px solid #dddddd",
              }}
            >
              {item.href && !item.disabled ? (
                <a
                  href={item.href}
                  onClick={(event) => event.preventDefault()}
                  style={contentStyle}
                >
                  {content}
                </a>
              ) : (
                <span
                  aria-disabled={item.disabled || undefined}
                  style={contentStyle}
                >
                  {content}
                </span>
              )}
            </li>
          );
        })
      ) : (
        <li
          style={{
            color: "#666666",
            lineHeight: 1.7,
            padding: "24px 16px",
            textAlign: "center",
          }}
        >
          {emptyMessage}
        </li>
      )}
    </ListTag>
  );
};

const listCode = ({
  items = defaultItems,
  variant = "divided",
  density = "comfortable",
  ordered = false,
  showChevron = true,
  ariaLabel = "項目",
  emptyMessage = "表示できる項目がありません。",
} = {}) =>
  [
    "<List",
    "  items={[",
    ...items.map(
      (item) =>
        `    { id: ${JSON.stringify(item.id || "")}, title: ${JSON.stringify(item.title || "")}, description: ${JSON.stringify(item.description || "")}, meta: ${JSON.stringify(item.meta || "")}, href: ${JSON.stringify(item.href || "")}, selected: ${Boolean(item.selected)}, disabled: ${Boolean(item.disabled)} },`,
    ),
    "  ]}",
    `  variant=${JSON.stringify(variant)}`,
    `  density=${JSON.stringify(density)}`,
    `  ordered={${ordered}}`,
    `  showChevron={${showChevron}}`,
    `  ariaLabel=${JSON.stringify(ariaLabel)}`,
    `  emptyMessage=${JSON.stringify(emptyMessage)}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "flex",
  flexDirection: "column",
  fontFamily: sansFamily,
  gap: "32px",
};

const meta = {
  title: "Components/List",
  component: List,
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
        "項目の配列です。idとtitleとdescriptionとmetaとhrefとselectedとdisabledを指定します。",
    },
    variant: {
      control: "select",
      options: ["plain", "divided", "card"],
      description: "区切り線と枠の見た目です。",
    },
    density: {
      control: "select",
      options: ["comfortable", "compact"],
      description: "項目の余白の広さです。",
    },
    ordered: {
      control: "boolean",
      description: "順序に意味がある番号付きの形にするかどうかです。",
    },
    showChevron: {
      control: "boolean",
      description: "リンク項目に進む印を表示するかどうかです。",
    },
    ariaLabel: {
      control: "text",
      description: "リストの内容を示す名前です。",
    },
    emptyMessage: {
      control: "text",
      description: "項目が無い時に表示する文言です。",
    },
  },
  args: {
    items: defaultItems,
    variant: "divided",
    density: "comfortable",
    ordered: false,
    showChevron: true,
    ariaLabel: "項目",
    emptyMessage: "表示できる項目がありません。",
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで項目と見た目を切り替えて確認します。\nhrefがある項目は、行全体がリンクになります。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => listCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <List ariaLabel="線で分けた項目" variant="divided" />
      <List ariaLabel="線のない項目" variant="plain" />
      <List ariaLabel="枠で囲んだ項目" variant="card" />
      <List ariaLabel="余白を詰めた項目" density="compact" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "項目の境目が分かる形を基本にします。\n枠は、まとまりを強く示したい時だけ使います。\n余白を詰める場合も、押せる範囲は44px以上に保ちます。",
      },
      source: {
        code: [
          listCode({ ariaLabel: "線で分けた項目", variant: "divided" }),
          listCode({ ariaLabel: "線のない項目", variant: "plain" }),
          listCode({ ariaLabel: "枠で囲んだ項目", variant: "card" }),
          listCode({ ariaLabel: "余白を詰めた項目", density: "compact" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

const stateItems = [
  {
    id: "state-1",
    title: "選択中の項目",
    description: "色とチェック印で示します。",
    meta: "",
    href: "#selected",
    selected: true,
    disabled: false,
  },
  {
    id: "state-2",
    title: "通常の項目",
    description: "行全体を押して進めます。",
    meta: "",
    href: "#normal",
    selected: false,
    disabled: false,
  },
  {
    id: "state-3",
    title: "使えない項目",
    description: "理由が分かる文言を添えます。",
    meta: "準備中",
    href: "#disabled",
    selected: false,
    disabled: true,
  },
];

const stepItems = [
  {
    id: "step-1",
    title: "内容を確認する",
    description: "",
    meta: "",
    href: "",
    selected: false,
    disabled: false,
  },
  {
    id: "step-2",
    title: "送信する",
    description: "",
    meta: "",
    href: "",
    selected: false,
    disabled: false,
  },
  {
    id: "step-3",
    title: "完了画面で結果を見る",
    description: "",
    meta: "",
    href: "",
    selected: false,
    disabled: false,
  },
];

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <List ariaLabel="項目の状態" items={stateItems} variant="card" />
      <List
        ariaLabel="申し込みの手順"
        items={stepItems}
        ordered
        showChevron={false}
      />
      <List
        ariaLabel="検索結果"
        items={[]}
        variant="card"
        emptyMessage="条件に合う項目がありません。検索条件を変えてください。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "選択中は色だけでなく、チェック印でも示します。\n順序に意味がある場合は、番号付きの形を使います。\n項目が無い場合は、空であることと次の行動を示します。",
      },
      source: {
        code: [
          listCode({
            ariaLabel: "項目の状態",
            items: stateItems,
            variant: "card",
          }),
          listCode({
            ariaLabel: "申し込みの手順",
            items: stepItems,
            ordered: true,
            showChevron: false,
          }),
          listCode({
            ariaLabel: "検索結果",
            items: [],
            variant: "card",
            emptyMessage:
              "条件に合う項目がありません。検索条件を変えてください。",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

const newsItems = [
  {
    id: "news-1",
    title: "年末年始の営業について",
    description: "営業時間の変更をお知らせします。",
    meta: "12月26日",
    href: "#news-1",
    selected: false,
    disabled: false,
  },
  {
    id: "news-2",
    title: "新しい機能を追加しました",
    description: "保存した内容をまとめて確認できます。",
    meta: "12月24日",
    href: "#news-2",
    selected: false,
    disabled: false,
  },
  {
    id: "news-3",
    title: "メンテナンスのお知らせ",
    description: "作業中は一部機能を利用できません。",
    meta: "12月20日",
    href: "#news-3",
    selected: false,
    disabled: false,
  },
];

export const Usage = {
  render: () => (
    <div style={sectionStyle}>
      <List ariaLabel="お知らせ" items={newsItems} variant="card" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "お知らせの見出しと日付を並べる内容に使います。\n行全体をリンクにして、押しやすくします。\n日付は右側に置き、見出しの読み取りを妨げません。",
      },
      source: {
        code: listCode({
          ariaLabel: "お知らせ",
          items: newsItems,
          variant: "card",
        }),
        language: "jsx",
      },
    },
  },
};
