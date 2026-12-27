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
import styles from "./Drawer.module.css";
import cssSource from "./Drawer.module.css?raw";

const componentDescription = [
  "画面の端から重ねて、補助的な内容や操作を示す部品です。",
  "",
  "今の画面を離れずに、詳細や絞り込みを確認する場面に使います。判断を止めて確認する場合はモーダルを、長い内容はページ遷移を使います。",
  "",
  "右、左、下の端から滑り込む面に、見出しと本文と操作を短く分けて置きます。主役の操作は一番左に置きます。",
  "",
  "元の画面との関係を保ったまま補助情報へ進み、閉じればすぐ元の作業へ戻れるようにするためです。",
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
          <Source code={cssSource} language="css" />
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
    <div className={styles["c-drawer-demo__section"]}>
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
    <div className={styles["c-drawer-demo__section"]}>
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
    <div className={styles["c-drawer-demo__section"]}>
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
