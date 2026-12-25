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
import { ChevronRight, Home } from "lucide-react";

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-breadcrumb {
  box-sizing: border-box;
  color: var(--cl-text-secondary);
}

.c-breadcrumb__list {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-4);
  list-style: none;
  margin: 0;
  padding: 0;
}

.c-breadcrumb__item {
  align-items: center;
  display: inline-flex;
  gap: var(--sp-4);
}

.c-breadcrumb__link {
  align-items: center;
  border-radius: var(--rd-control);
  color: var(--cl-link-default);
  display: inline-flex;
  gap: var(--sp-4);
  min-height: 44px;
  padding-inline: var(--sp-8);
  text-decoration: none;
  transition:
    background-color var(--mo-response) var(--mo-ease-standard),
    color var(--mo-response) var(--mo-ease-standard);
}

.c-breadcrumb__link:hover {
  background: var(--cl-gray-100);
  color: var(--cl-link-hover);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.c-breadcrumb__link:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

.c-breadcrumb__current {
  align-items: center;
  color: var(--cl-text-primary);
  display: inline-flex;
  font-weight: 700;
  min-height: 44px;
  padding-inline: var(--sp-8);
}

.c-breadcrumb__separator {
  align-items: center;
  color: var(--cl-text-secondary);
  display: inline-flex;
}

@media (prefers-reduced-motion: reduce) {
  .c-breadcrumb__link {
    transition: none;
  }
}`;

const componentDescription = [
  "現在のページが、サイトの階層のどこにあるかを示すための部品です。",
  "上位の階層へ戻る移動先として使います。",
  "",
  "現在地はリンクにせず、太さで示します。",
  "現在地にはaria-currentを付けます。",
  "区切りは装飾として扱い、読み上げの対象にしません。",
  "押せる範囲は44px以上にします。",
  "",
  "階層が深い場合は、途中の階層を省かずに折り返します。",
  "文言は行き先が分かる短い言葉にします。",
  "",
  "階層はitemsに、ラベルと行き先の配列で渡します。",
  "最後の1つは現在地として扱い、リンクにしません。",
  "ページごとに配列だけを変えて使い回します。",
  "主要な移動先の代わりには使わず、Navigationと役割を分けます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const breadcrumbItems = [
  { label: "ホーム", href: "/" },
  { label: "記事", href: "/articles" },
  { label: "デザイン", href: "/articles/design" },
  { label: "コンポーネント", href: "/articles/design/components" },
  { label: "パンくずリスト" },
];

const sampleItems = (depth) =>
  breadcrumbItems
    .slice(0, depth)
    .map((item, index, items) =>
      index === items.length - 1 ? { label: item.label } : item,
    );

const Breadcrumb = ({
  items = sampleItems(4),
  separator = "chevron",
  ariaLabel = "パンくずリスト",
  showHomeIcon = false,
}) => {

  return (
    <nav
      aria-label={ariaLabel}
      style={{
        boxSizing: "border-box",
        color: "#666666",
        fontFamily: sansFamily,
        width: "min(720px, 92vw)",
      }}
    >
      <ol
        style={{
          alignItems: "center",
          display: "flex",
          flexWrap: "wrap",
          gap: "4px",
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          const isFirst = index === 0;
          return (
            <li
              key={`${item.label}-${index}`}
              style={{
                alignItems: "center",
                display: "inline-flex",
                gap: "4px",
              }}
            >
              {index > 0 ? (
                <span
                  aria-hidden="true"
                  style={{
                    alignItems: "center",
                    color: "#666666",
                    display: "inline-flex",
                  }}
                >
                  {separator === "slash" ? (
                    "/"
                  ) : (
                    <ChevronRight size={16} strokeWidth={2} />
                  )}
                </span>
              ) : null}
              {isCurrent ? (
                <span
                  aria-current="page"
                  style={{
                    alignItems: "center",
                    color: "#333333",
                    display: "inline-flex",
                    fontSize: "16px",
                    fontWeight: 700,
                    gap: "4px",
                    minHeight: "44px",
                    padding: "0 8px",
                  }}
                >
                  {isFirst && showHomeIcon ? (
                    <Home aria-hidden="true" size={18} strokeWidth={2} />
                  ) : null}
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href}
                  onClick={(event) => event.preventDefault()}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.background = "#eeeeee";
                    event.currentTarget.style.color = "#0842a0";
                    event.currentTarget.style.textDecoration = "underline";
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.background = "transparent";
                    event.currentTarget.style.color = "#0b57d0";
                    event.currentTarget.style.textDecoration = "none";
                  }}
                  style={{
                    alignItems: "center",
                    borderRadius: "8px",
                    boxSizing: "border-box",
                    color: "#0b57d0",
                    display: "inline-flex",
                    fontSize: "16px",
                    gap: "4px",
                    minHeight: "44px",
                    padding: "0 8px",
                    textDecoration: "none",
                    textUnderlineOffset: "0.2em",
                    transition:
                      "background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), color 150ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {isFirst && showHomeIcon ? (
                    <Home aria-hidden="true" size={18} strokeWidth={2} />
                  ) : null}
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

const breadcrumbCode = ({
  items = sampleItems(4),
  separator = "chevron",
  ariaLabel = "パンくずリスト",
  showHomeIcon = false,
} = {}) =>
  [
    "<Breadcrumb",
    "  items={[",
    ...items.map((item) =>
      item.href
        ? `    { label: ${JSON.stringify(item.label)}, href: ${JSON.stringify(item.href)} },`
        : `    { label: ${JSON.stringify(item.label)} },`,
    ),
    "  ]}",
    `  separator=${JSON.stringify(separator)}`,
    `  ariaLabel=${JSON.stringify(ariaLabel)}`,
    `  showHomeIcon={${showHomeIcon}}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
  justifyItems: "start",
};

const meta = {
  title: "Components/Breadcrumb",
  component: Breadcrumb,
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
    separator: {
      control: "radio",
      options: ["chevron", "slash"],
      description: "階層の区切りです。",
    },
    ariaLabel: {
      control: "text",
      description: "階層のまとまりの名前です。",
    },
    items: {
      control: "object",
      description:
        "階層の配列です。最後の1つは現在地として扱い、リンクにしません。",
    },
    showHomeIcon: {
      control: "boolean",
      description: "最初の階層にホームのアイコンを表示します。",
    },
  },
  args: {
    items: sampleItems(4),
    separator: "chevron",
    ariaLabel: "パンくずリスト",
    showHomeIcon: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで階層の配列と区切りとアイコンを切り替えて確認します。\n最後の1つは現在地として表示します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => breadcrumbCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Breadcrumb />
      <Breadcrumb separator="slash" />
      <Breadcrumb showHomeIcon />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "矢印の区切りは、階層を進む向きが分かりやすい基本の形です。\n斜線の区切りは、文字の並びとして静かに見せたい画面に使います。\nホームのアイコンは文字の補助として使い、文字を省きません。",
      },
      source: {
        code: [
          breadcrumbCode(),
          breadcrumbCode({ separator: "slash" }),
          breadcrumbCode({ showHomeIcon: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <Breadcrumb items={sampleItems(3)} />
      <Breadcrumb items={sampleItems(5)} showHomeIcon />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "現在地はリンクにせず、太さで示します。\n現在地にはaria-currentを付けます。\n触れたときは面の色と下線で、押せる場所であることを示します。\nキーボードで移動したときは、輪郭で位置を示します。",
      },
      source: {
        code: [
          breadcrumbCode({ items: sampleItems(3) }),
          breadcrumbCode({ items: sampleItems(5), showHomeIcon: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div style={sectionStyle}>
      <Breadcrumb items={sampleItems(2)} />
      <Breadcrumb items={sampleItems(5)} separator="slash" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "階層が浅い画面では、無理に階層を増やしません。\n階層が深い場合は、途中の階層を省かずに折り返します。\n主要な移動先はNavigationに置き、パンくずリストは現在地と上位階層だけを示します。",
      },
      source: {
        code: [
          breadcrumbCode({ items: sampleItems(2) }),
          breadcrumbCode({ items: sampleItems(5), separator: "slash" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
