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
import { Tabs } from "./Tabs.jsx";
import cssText from "./Tabs.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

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
          <Source code={cssText} language="css" />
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
