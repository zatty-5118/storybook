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
import { Modal } from "./Modal.jsx";
import cssText from "./Modal.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "画面の上に重ねて、確認や入力を求める部品です。",
  "今の作業を止めて判断が必要な場合にだけ使います。",
  "",
  "見出しと本文と操作を、短く分けて示します。",
  "主役の操作は一番左に置きます。",
  "削除の確認では、削除の操作を一番左に置きます。",
  "押せる範囲は44px以上にします。",
  "",
  "開いたときは、モーダルの中へフォーカスを移します。",
  "閉じたときは、開いた場所へフォーカスを戻します。",
  "Escapeキーと閉じるボタンで閉じられます。",
  "背景を押して閉じるかどうかは、closeOnBackdropで決めます。",
  "開閉は短いフェードと浮き上がりの動きで示し、動きを減らす設定では即時に切り替えます。",
  "モーダルの外へフォーカスが移らないようにします。",
  "",
  "長い内容や複雑な入力は、ページ遷移で示します。",
  "結果の知らせだけなら、通知を使います。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と影と速さは、Foundationsのトークンを参照します。",
].join("\n");

const modalCode = ({
  title = "変更を保存しますか",
  content = "入力した内容を保存します。保存した内容は、あとから変更できます。",
  triggerLabel = "モーダルを開く",
  primaryLabel = "保存する",
  secondaryLabel = "キャンセル",
  variant = "default",
  size = "md",
  defaultOpen = false,
  closeOnBackdrop = true,
  showCloseButton = true,
} = {}) =>
  [
    "<Modal",
    `  title=${JSON.stringify(title)}`,
    `  content=${JSON.stringify(content)}`,
    `  triggerLabel=${JSON.stringify(triggerLabel)}`,
    `  primaryLabel=${JSON.stringify(primaryLabel)}`,
    `  secondaryLabel=${JSON.stringify(secondaryLabel)}`,
    `  variant=${JSON.stringify(variant)}`,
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
  title: "Components/Modal",
  component: Modal,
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
    variant: {
      control: "select",
      options: ["default", "danger"],
      description: "操作の種類です。削除の確認ではdangerを使います。",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "モーダルの最大の幅です。",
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
    title: "変更を保存しますか",
    content: "入力した内容を保存します。保存した内容は、あとから変更できます。",
    triggerLabel: "モーダルを開く",
    primaryLabel: "保存する",
    secondaryLabel: "キャンセル",
    variant: "default",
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
          "Controlsで見出しと本文と操作を切り替えて確認します。\nボタンを押すとモーダルが開きます。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => modalCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Modal />
      <Modal
        title="この項目を削除しますか"
        content="削除すると、元に戻せません。必要な内容が残っていないか確認してください。"
        triggerLabel="削除の確認を開く"
        primaryLabel="削除する"
        variant="danger"
        size="sm"
      />
      <Modal
        title="詳しい内容"
        content="内容が多い場合は、幅を広げます。ただし、長くなりすぎる内容はページ遷移で示します。"
        triggerLabel="大きいモーダルを開く"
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
          "基本の形は、確認とキャンセルを示します。\n削除の確認では、削除の操作を一番左に置きます。\n内容の量に合わせて、幅を選びます。",
      },
      source: {
        code: [
          modalCode(),
          modalCode({
            title: "この項目を削除しますか",
            content:
              "削除すると、元に戻せません。必要な内容が残っていないか確認してください。",
            triggerLabel: "削除の確認を開く",
            primaryLabel: "削除する",
            variant: "danger",
            size: "sm",
          }),
          modalCode({
            title: "詳しい内容",
            content:
              "内容が多い場合は、幅を広げます。ただし、長くなりすぎる内容はページ遷移で示します。",
            triggerLabel: "大きいモーダルを開く",
            primaryLabel: "閉じる",
            secondaryLabel: "",
            size: "lg",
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
      <Modal
        title="背景を押しても閉じません"
        content="判断が必要な確認では、背景を押しても閉じない形にできます。閉じるボタンとEscapeキーでは閉じられます。"
        triggerLabel="閉じない背景の例を開く"
        primaryLabel="分かりました"
        secondaryLabel=""
        closeOnBackdrop={false}
      />
      <Modal
        title="閉じるボタンなし"
        content="操作のボタンで判断する場合は、右上の閉じるボタンを省けます。Escapeキーでは閉じられます。"
        triggerLabel="閉じるボタンなしの例を開く"
        showCloseButton={false}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "開いたときは、モーダルの中へフォーカスを移します。\n閉じたときは、開いた場所へフォーカスを戻します。\nEscapeキーでは、どの形でも閉じられます。",
      },
      source: {
        code: [
          modalCode({
            title: "背景を押しても閉じません",
            content:
              "判断が必要な確認では、背景を押しても閉じない形にできます。閉じるボタンとEscapeキーでは閉じられます。",
            triggerLabel: "閉じない背景の例を開く",
            primaryLabel: "分かりました",
            secondaryLabel: "",
            closeOnBackdrop: false,
          }),
          modalCode({
            title: "閉じるボタンなし",
            content:
              "操作のボタンで判断する場合は、右上の閉じるボタンを省けます。Escapeキーでは閉じられます。",
            triggerLabel: "閉じるボタンなしの例を開く",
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
      <Modal
        title="送信しますか"
        content="入力した内容を送信します。送信後は、内容を変更できません。"
        triggerLabel="送信の確認を開く"
        primaryLabel="送信する"
        size="sm"
        closeOnBackdrop={false}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "元に戻せない操作の前に、結果を示して確認する場合に使います。\n見出しと本文で、起きることを短く示します。\n操作の文言は、結果が分かる言葉にします。",
      },
      source: {
        code: modalCode({
          title: "送信しますか",
          content: "入力した内容を送信します。送信後は、内容を変更できません。",
          triggerLabel: "送信の確認を開く",
          primaryLabel: "送信する",
          size: "sm",
          closeOnBackdrop: false,
        }),
        language: "jsx",
      },
    },
  },
};
