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
import { Drawer } from "./Drawer.jsx";
import cssText from "./Drawer.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "画面の端から重ねて、補助的な内容や操作を示す部品です。",
  "今の画面を離れずに、詳細や絞り込みを確認する場合に使います。",
  "",
  "見出しと本文と操作を、短く分けて示します。",
  "主役の操作は一番左に置きます。",
  "押せる範囲は44px以上にします。",
  "開く位置は、placementで右と左と下から選びます。",
  "",
  "開いたときは、ドロワーの中へフォーカスを移します。",
  "閉じたときは、開いた場所へフォーカスを戻します。",
  "Escapeキーと閉じるボタンで閉じられます。",
  "背景を押して閉じるかどうかは、closeOnBackdropで決めます。",
  "開閉は開く方向からの滑り込みで示し、動きを減らす設定では即時に切り替えます。",
  "ドロワーの外へフォーカスが移らないようにします。",
  "",
  "判断を止めて確認する場合は、Modalを使います。",
  "長い内容や複雑な入力は、ページ遷移で示します。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と影と速さは、Foundationsのトークンを参照します。",
].join("\n");

const drawerCode = ({
  title = "絞り込み",
  content = "条件を選ぶと、一覧の表示が変わります。条件はあとから変更できます。",
  triggerLabel = "ドロワーを開く",
  primaryLabel = "条件を適用する",
  secondaryLabel = "キャンセル",
  placement = "right",
  size = "md",
  defaultOpen = false,
  closeOnBackdrop = true,
  showCloseButton = true,
} = {}) =>
  [
    "<Drawer",
    `  title=${JSON.stringify(title)}`,
    `  content=${JSON.stringify(content)}`,
    `  triggerLabel=${JSON.stringify(triggerLabel)}`,
    `  primaryLabel=${JSON.stringify(primaryLabel)}`,
    `  secondaryLabel=${JSON.stringify(secondaryLabel)}`,
    `  placement=${JSON.stringify(placement)}`,
    `  size=${JSON.stringify(size)}`,
    `  defaultOpen={${defaultOpen}}`,
    `  closeOnBackdrop={${closeOnBackdrop}}`,
    `  showCloseButton={${showCloseButton}}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
  justifyItems: "start",
};

const meta = {
  title: "Components/Drawer",
  component: Drawer,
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
    title: { control: "text", description: "見出しです。" },
    content: { control: "text", description: "本文です。" },
    triggerLabel: { control: "text", description: "開くボタンの文言です。" },
    primaryLabel: {
      control: "text",
      description: "一番左に置く主役の操作の文言です。",
    },
    secondaryLabel: {
      control: "text",
      description: "主役の隣に置く操作の文言です。空にすると表示しません。",
    },
    placement: {
      control: "select",
      options: ["right", "left", "bottom"],
      description: "開く位置です。",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "横から開く場合の最大の幅です。",
    },
    defaultOpen: {
      control: "boolean",
      description: "最初から開いている状態です。",
    },
    closeOnBackdrop: {
      control: "boolean",
      description: "背景を押したときに閉じるかどうかです。",
    },
    showCloseButton: {
      control: "boolean",
      description: "右上の閉じるボタンを表示するかどうかです。",
    },
  },
  args: {
    title: "絞り込み",
    content: "条件を選ぶと、一覧の表示が変わります。条件はあとから変更できます。",
    triggerLabel: "ドロワーを開く",
    primaryLabel: "条件を適用する",
    secondaryLabel: "キャンセル",
    placement: "right",
    size: "md",
    defaultOpen: false,
    closeOnBackdrop: true,
    showCloseButton: true,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで見出しと本文と開く位置を切り替えて確認します。\nボタンを押すとドロワーが開きます。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => drawerCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Drawer />
      <Drawer
        title="メニュー"
        content="移動先を選んでください。今の画面は、閉じるとそのまま残ります。"
        triggerLabel="左から開く"
        primaryLabel="閉じる"
        secondaryLabel=""
        placement="left"
        size="sm"
      />
      <Drawer
        title="詳しい内容"
        content="狭い画面では、下から開く形も使えます。内容が多い場合は、ページ遷移で示します。"
        triggerLabel="下から開く"
        primaryLabel="閉じる"
        secondaryLabel=""
        placement="bottom"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "基本の形は、右から開きます。\n移動先を示す場合は、左から開く形も使えます。\n狭い画面では、下から開く形も使えます。",
      },
      source: {
        code: [
          drawerCode(),
          drawerCode({
            title: "メニュー",
            content: "移動先を選んでください。今の画面は、閉じるとそのまま残ります。",
            triggerLabel: "左から開く",
            primaryLabel: "閉じる",
            secondaryLabel: "",
            placement: "left",
            size: "sm",
          }),
          drawerCode({
            title: "詳しい内容",
            content:
              "狭い画面では、下から開く形も使えます。内容が多い場合は、ページ遷移で示します。",
            triggerLabel: "下から開く",
            primaryLabel: "閉じる",
            secondaryLabel: "",
            placement: "bottom",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <Drawer
        title="背景を押しても閉じません"
        content="入力の途中で誤って閉じないようにする場合は、背景を押しても閉じない形にできます。閉じるボタンとEscapeキーでは閉じられます。"
        triggerLabel="閉じない背景の例を開く"
        primaryLabel="分かりました"
        secondaryLabel=""
        closeOnBackdrop={false}
      />
      <Drawer
        title="閉じるボタンなし"
        content="操作のボタンで閉じる場合は、右上の閉じるボタンを省けます。Escapeキーでは閉じられます。"
        triggerLabel="閉じるボタンなしの例を開く"
        primaryLabel="閉じる"
        secondaryLabel=""
        showCloseButton={false}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "開いたときは、ドロワーの中へフォーカスを移します。\n閉じたときは、開いた場所へフォーカスを戻します。\nEscapeキーでは、どの形でも閉じられます。",
      },
      source: {
        code: [
          drawerCode({
            title: "背景を押しても閉じません",
            content:
              "入力の途中で誤って閉じないようにする場合は、背景を押しても閉じない形にできます。閉じるボタンとEscapeキーでは閉じられます。",
            triggerLabel: "閉じない背景の例を開く",
            primaryLabel: "分かりました",
            secondaryLabel: "",
            closeOnBackdrop: false,
          }),
          drawerCode({
            title: "閉じるボタンなし",
            content:
              "操作のボタンで閉じる場合は、右上の閉じるボタンを省けます。Escapeキーでは閉じられます。",
            triggerLabel: "閉じるボタンなしの例を開く",
            primaryLabel: "閉じる",
            secondaryLabel: "",
            showCloseButton: false,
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
      <Drawer
        title="項目の詳細"
        content="今の一覧を離れずに、選んだ項目の詳細を確認できます。閉じると、一覧の位置はそのまま残ります。"
        triggerLabel="詳細を開く"
        primaryLabel="閉じる"
        secondaryLabel=""
        size="lg"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "今の画面を離れずに、詳細や絞り込みを確認する場合に使います。\n閉じたときに、元の位置へ戻れる形にします。\n判断を止めて確認する場合は、Modalを使います。",
      },
      source: {
        code: drawerCode({
          title: "項目の詳細",
          content:
            "今の一覧を離れずに、選んだ項目の詳細を確認できます。閉じると、一覧の位置はそのまま残ります。",
          triggerLabel: "詳細を開く",
          primaryLabel: "閉じる",
          secondaryLabel: "",
          size: "lg",
        }),
        language: "jsx",
      },
    },
  },
};
