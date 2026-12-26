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
import { Accordion } from "./Accordion.jsx";
import cssText from "./Accordion.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "見出しを押すと、その内容を開いたり閉じたりできる部品です。",
  "長い内容を、見出しごとに分けて示す場合に使います。",
  "",
  "開いている状態は、矢印の向きとaria-expandedで示します。",
  "見出しと内容は、aria-controlsとaria-labelledbyで結び付けます。",
  "押せる範囲は44px以上にします。",
  "",
  "項目はitemsに配列で渡します。",
  "itemsの各項目には、識別子と見出しと内容を指定します。",
  "開けない項目は、disabledで示します。",
  "同時に複数を開けるかどうかは、allowMultipleで決めます。",
  "画面ごとにitemsだけを変えて使い回します。",
  "",
  "短い内容は、閉じずにそのまま示します。",
  "同じ場所で内容を切り替える場合は、Tabsを使います。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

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

const accordionCode = ({
  items = defaultItems,
  defaultOpen = ["shipping"],
  allowMultiple = false,
  variant = "divided",
  ariaLabel = "よくある質問",
} = {}) =>
  [
    "<Accordion",
    "  items={[",
    ...items.map(
      (item) =>
        `    { id: ${JSON.stringify(item.id)}, title: ${JSON.stringify(item.title)}, content: ${JSON.stringify(item.content)}, disabled: ${Boolean(item.disabled)} },`,
    ),
    "  ]}",
    `  defaultOpen={${JSON.stringify(defaultOpen)}}`,
    `  allowMultiple={${allowMultiple}}`,
    `  variant=${JSON.stringify(variant)}`,
    `  ariaLabel=${JSON.stringify(ariaLabel)}`,
    "/>",
  ].join("\n");

const guideItems = [
  {
    id: "start",
    title: "使い始める前に",
    content:
      "アカウントを作成し、最初の設定を行います。設定は後から変更できます。",
    disabled: false,
  },
  {
    id: "settings",
    title: "設定を変更する",
    content:
      "設定画面から、通知や表示の方法を変更できます。変更はすぐに反映されます。",
    disabled: false,
  },
  {
    id: "trouble",
    title: "困ったときは",
    content:
      "問題が続く場合は、状況を添えて問い合わせてください。確認のうえで案内します。",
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
  title: "Components/Accordion",
  component: Accordion,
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
    items: {
      control: "object",
      description:
        "項目の配列です。各項目にidとtitleとcontentを指定します。disabledも指定できます。",
    },
    defaultOpen: {
      control: "object",
      description: "最初に開いている項目のidの配列です。",
    },
    allowMultiple: {
      control: "boolean",
      description: "同時に複数の項目を開けるようにします。",
    },
    variant: {
      control: "select",
      options: ["divided", "card"],
      description: "項目の見た目です。",
    },
    ariaLabel: {
      control: "text",
      description: "まとまりの名前です。",
    },
  },
  args: {
    items: defaultItems,
    defaultOpen: ["shipping"],
    allowMultiple: false,
    variant: "divided",
    ariaLabel: "よくある質問",
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで項目と見た目を切り替えて確認します。\n見出しを押すと、対応する内容が開いたり閉じたりします。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => accordionCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Accordion />
      <Accordion variant="card" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "基本の形は、線で項目を分けます。\n項目ごとにまとまりを示す場合は、枠で囲みます。",
      },
      source: {
        code: [accordionCode(), accordionCode({ variant: "card" })].join(
          "\n\n",
        ),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <Accordion defaultOpen={["returns"]} />
      <Accordion
        defaultOpen={["shipping", "payment"]}
        allowMultiple
        ariaLabel="複数を開ける質問"
      />
      <Accordion defaultOpen={[]} ariaLabel="閉じた状態の質問" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "開いている項目は、矢印の向きとaria-expandedで示します。\n同時に複数を開ける場合は、allowMultipleで示します。\n開けない項目は、押せない状態として示します。",
      },
      source: {
        code: [
          accordionCode({ defaultOpen: ["returns"] }),
          accordionCode({
            defaultOpen: ["shipping", "payment"],
            allowMultiple: true,
            ariaLabel: "複数を開ける質問",
          }),
          accordionCode({ defaultOpen: [], ariaLabel: "閉じた状態の質問" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div style={sectionStyle}>
      <Accordion
        items={guideItems}
        defaultOpen={["start"]}
        allowMultiple
        variant="card"
        ariaLabel="使い方の案内"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "長い内容を見出しごとに分けて示す場合に使います。\n見出しは、内容が分かる短い言葉にします。\n短い内容は、閉じずにそのまま示します。",
      },
      source: {
        code: accordionCode({
          items: guideItems,
          defaultOpen: ["start"],
          allowMultiple: true,
          variant: "card",
          ariaLabel: "使い方の案内",
        }),
        language: "jsx",
      },
    },
  },
};
