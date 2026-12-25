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
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-pagination {
  box-sizing: border-box;
  color: var(--cl-text-primary);
}

.c-pagination__list {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-4);
  list-style: none;
  margin: 0;
  padding: 0;
}

.c-pagination__link,
.c-pagination__current,
.c-pagination__disabled,
.c-pagination__ellipsis {
  align-items: center;
  border-radius: var(--rd-control);
  box-sizing: border-box;
  display: inline-flex;
  font-variant-numeric: tabular-nums;
  justify-content: center;
  min-height: 44px;
  min-width: 44px;
  padding-inline: var(--sp-8);
}

.c-pagination__link {
  color: var(--cl-link-default);
  text-decoration: none;
  transition:
    background-color var(--mo-response) var(--mo-ease-standard),
    color var(--mo-response) var(--mo-ease-standard);
}

.c-pagination__link:hover {
  background: var(--cl-gray-100);
  color: var(--cl-link-hover);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.c-pagination__link:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

.c-pagination__current {
  background: var(--cl-focus-ring);
  color: var(--cl-text-inverse);
  font-weight: 700;
}

.c-pagination__disabled {
  color: var(--cl-text-disabled);
}

.c-pagination__ellipsis {
  color: var(--cl-text-secondary);
}

@media (prefers-reduced-motion: reduce) {
  .c-pagination__link {
    transition: none;
  }
}`;

const componentDescription = [
  "一覧や記事を複数のページに分けたときに、ページの移動先を示すための部品です。",
  "現在のページと、移動できるページを並べて示します。",
  "",
  "現在のページはリンクにせず、面の色と太さで示します。",
  "現在のページにはaria-currentを付けます。",
  "前へと次へは、文字とアイコンを組み合わせて示します。",
  "移動できない方向は、押せない状態として示します。",
  "押せる範囲は44px以上にします。",
  "",
  "ページ数が多い場合は、最初と最後と現在の前後を残し、間を省略記号で示します。",
  "省略記号は移動先ではないため、リンクにしません。",
  "",
  "ページ数はtotalPagesに、現在のページはcurrentに渡します。",
  "itemsを渡すと、表示するページと行き先を個別に指定できます。",
  "itemsが空の場合は、totalPagesとcurrentからページの並びを作ります。",
  "一覧ごとにtotalPagesとcurrentだけを変えて使い回します。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const pageRange = (start, end) =>
  Array.from({ length: end - start + 1 }, (_, index) => start + index);

const buildItems = ({ totalPages, current, siblingCount }) => {
  const total = Math.max(1, totalPages);
  const active = Math.min(Math.max(1, current), total);
  const siblings = Math.max(0, siblingCount);
  const pages = new Set([
    1,
    total,
    ...pageRange(
      Math.max(1, active - siblings),
      Math.min(total, active + siblings),
    ),
  ]);
  const sorted = [...pages].sort((a, b) => a - b);
  const items = [];

  sorted.forEach((page, index) => {
    if (index > 0 && page - sorted[index - 1] > 1) {
      items.push({ label: "…", ellipsis: true });
    }
    items.push({ label: String(page), page, href: `?page=${page}` });
  });

  return items;
};

const Pagination = ({
  totalPages = 12,
  current = 4,
  items = [],
  ariaLabel = "ページ送り",
  showFirstLast = false,
  showPrevNext = true,
  siblingCount = 1,
}) => {
  const total = Math.max(1, totalPages);
  const active = Math.min(Math.max(1, current), total);
  const pageItems =
    items.length > 0
      ? items
      : buildItems({ totalPages: total, current: active, siblingCount });

  const itemStyle = {
    alignItems: "center",
    borderRadius: "8px",
    boxSizing: "border-box",
    display: "inline-flex",
    fontSize: "16px",
    fontVariantNumeric: "tabular-nums",
    gap: "4px",
    justifyContent: "center",
    minHeight: "44px",
    minWidth: "44px",
    padding: "0 8px",
  };

  const renderControl = ({ label, page, icon, disabled }) => {
    if (disabled) {
      return (
        <span
          aria-disabled="true"
          style={{ ...itemStyle, color: "#999999" }}
        >
          {icon}
          {label}
        </span>
      );
    }

    return (
      <a
        href={`?page=${page}`}
        aria-label={`${label}のページへ`}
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
          ...itemStyle,
          color: "#0b57d0",
          textDecoration: "none",
          textUnderlineOffset: "0.2em",
          transition:
            "background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), color 150ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {icon}
        {label}
      </a>
    );
  };

  return (
    <nav
      aria-label={ariaLabel}
      style={{
        boxSizing: "border-box",
        color: "#333333",
        fontFamily: sansFamily,
        maxWidth: "92vw",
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
        {showFirstLast ? (
          <li>
            {renderControl({
              label: "最初",
              page: 1,
              icon: (
                <ChevronsLeft aria-hidden="true" size={18} strokeWidth={2} />
              ),
              disabled: active === 1,
            })}
          </li>
        ) : null}
        {showPrevNext ? (
          <li>
            {renderControl({
              label: "前へ",
              page: active - 1,
              icon: (
                <ChevronLeft aria-hidden="true" size={18} strokeWidth={2} />
              ),
              disabled: active === 1,
            })}
          </li>
        ) : null}
        {pageItems.map((item, index) => {
          const isCurrent = item.page === active;
          return (
            <li key={`${item.label}-${index}`}>
              {item.ellipsis ? (
                <span
                  aria-hidden="true"
                  style={{ ...itemStyle, color: "#666666" }}
                >
                  …
                </span>
              ) : isCurrent ? (
                <span
                  aria-current="page"
                  style={{
                    ...itemStyle,
                    background: "#227fb4",
                    color: "#ffffff",
                    fontWeight: 700,
                  }}
                >
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href || `?page=${item.page}`}
                  aria-label={`${item.label}ページへ`}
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
                    ...itemStyle,
                    color: "#0b57d0",
                    textDecoration: "none",
                    textUnderlineOffset: "0.2em",
                    transition:
                      "background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), color 150ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
        {showPrevNext ? (
          <li>
            {renderControl({
              label: "次へ",
              page: active + 1,
              icon: (
                <ChevronRight aria-hidden="true" size={18} strokeWidth={2} />
              ),
              disabled: active === total,
            })}
          </li>
        ) : null}
        {showFirstLast ? (
          <li>
            {renderControl({
              label: "最後",
              page: total,
              icon: (
                <ChevronsRight aria-hidden="true" size={18} strokeWidth={2} />
              ),
              disabled: active === total,
            })}
          </li>
        ) : null}
      </ol>
    </nav>
  );
};

const paginationCode = ({
  totalPages = 12,
  current = 4,
  items = [],
  ariaLabel = "ページ送り",
  showFirstLast = false,
  showPrevNext = true,
  siblingCount = 1,
} = {}) =>
  [
    "<Pagination",
    `  totalPages={${totalPages}}`,
    `  current={${current}}`,
    ...(items.length > 0
      ? [
          "  items={[",
          ...items.map((item) =>
            item.ellipsis
              ? '    { label: "…", ellipsis: true },'
              : `    { label: ${JSON.stringify(item.label)}, page: ${item.page}, href: ${JSON.stringify(item.href || `?page=${item.page}`)} },`,
          ),
          "  ]}",
        ]
      : ["  items={[]}"]),
    `  ariaLabel=${JSON.stringify(ariaLabel)}`,
    `  showFirstLast={${showFirstLast}}`,
    `  showPrevNext={${showPrevNext}}`,
    `  siblingCount={${siblingCount}}`,
    "/>",
  ].join("\n");

const customItems = [
  { label: "1", page: 1, href: "/articles?page=1" },
  { label: "…", ellipsis: true },
  { label: "4", page: 4, href: "/articles?page=4" },
  { label: "5", page: 5, href: "/articles?page=5" },
  { label: "6", page: 6, href: "/articles?page=6" },
  { label: "…", ellipsis: true },
  { label: "12", page: 12, href: "/articles?page=12" },
];

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
  justifyItems: "start",
};

const meta = {
  title: "Components/Pagination",
  component: Pagination,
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
    totalPages: {
      control: { type: "number", min: 1 },
      description: "ページの総数です。",
    },
    current: {
      control: { type: "number", min: 1 },
      description: "現在のページです。",
    },
    items: {
      control: "object",
      description:
        "表示するページと行き先の配列です。空の場合はtotalPagesとcurrentから作ります。",
    },
    ariaLabel: {
      control: "text",
      description: "ページ送りのまとまりの名前です。",
    },
    showFirstLast: {
      control: "boolean",
      description: "最初と最後への移動先を表示します。",
    },
    showPrevNext: {
      control: "boolean",
      description: "前へと次への移動先を表示します。",
    },
    siblingCount: {
      control: { type: "number", min: 0, max: 3 },
      description: "現在のページの前後に表示するページ数です。",
    },
  },
  args: {
    totalPages: 12,
    current: 4,
    items: [],
    ariaLabel: "ページ送り",
    showFirstLast: false,
    showPrevNext: true,
    siblingCount: 1,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsでページ数と現在のページと表示方法を切り替えて確認します。\nitemsが空の場合は、totalPagesとcurrentからページの並びを作ります。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => paginationCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Pagination />
      <Pagination showFirstLast />
      <Pagination siblingCount={0} />
      <Pagination items={customItems} current={5} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "基本の形は、前へと次へとページ番号を示します。\nページ数が多い画面では、最初と最後への移動先を加えます。\n狭い画面では、現在の前後の表示を減らします。\n行き先を個別に決める場合は、itemsにページと行き先を渡します。",
      },
      source: {
        code: [
          paginationCode(),
          paginationCode({ showFirstLast: true }),
          paginationCode({ siblingCount: 0 }),
          paginationCode({ items: customItems, current: 5 }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <Pagination current={1} />
      <Pagination current={12} />
      <Pagination totalPages={5} current={3} />
      <Pagination totalPages={1} current={1} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "現在のページはリンクにせず、面の色と太さで示します。\n現在のページにはaria-currentを付けます。\n移動できない方向は、押せない状態として示します。\nページ数が少ない場合は、省略せずに全てのページを示します。",
      },
      source: {
        code: [
          paginationCode({ current: 1 }),
          paginationCode({ current: 12 }),
          paginationCode({ totalPages: 5, current: 3 }),
          paginationCode({ totalPages: 1, current: 1 }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div style={sectionStyle}>
      <Pagination totalPages={8} current={2} ariaLabel="記事のページ送り" />
      <Pagination
        totalPages={30}
        current={15}
        showFirstLast
        siblingCount={2}
        ariaLabel="検索結果のページ送り"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "一覧の下に置き、一覧の内容と対応させます。\n同じ画面に複数のページ送りがある場合は、ariaLabelで役割を分けます。\nページ数が多い場合は、最初と最後への移動先を加えます。",
      },
      source: {
        code: [
          paginationCode({
            totalPages: 8,
            current: 2,
            ariaLabel: "記事のページ送り",
          }),
          paginationCode({
            totalPages: 30,
            current: 15,
            showFirstLast: true,
            siblingCount: 2,
            ariaLabel: "検索結果のページ送り",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
