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
import { Pagination } from "./Pagination.jsx";
import cssText from "./Pagination.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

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
          <Source code={cssText} language="css" />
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
