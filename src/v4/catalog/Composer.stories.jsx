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
import { Composer } from "./Composer.jsx";
import { CATEGORIES, TYPES } from "./types.js";
import cssText from "./Composer.module.css?raw";

const componentDescription = [
  "まずモード（見せ場／プロダクト）を選び、コンセプトを書き、分類ごとに型を1つずつ選んでDESIGN.mdを組み立てるための画面です。",
  "選んだ内容は、その場でプレビューへ反映されます。",
  "",
  "型の選択は本物のradioで表し、キーボードでも選べます。",
  "選択中の型は、色とチェック印と太字で示します。",
  "指定しない分類は「なし」を選びます。",
  "",
  "組み立てたDESIGN.mdは、コピーとダウンロードのどちらでも取り出せます。",
  "コピーとダウンロードはPrimaryを一番左に置きます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const firstSelection = Object.fromEntries(
  CATEGORIES.map((category) => [
    category.id,
    TYPES.find((type) => type.category === category.id)?.id ?? "",
  ]),
);

const noneSelection = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, ""]),
);

const selectionCode = (selection = {}) => [
  "  defaultSelection={{",
  ...CATEGORIES.map(
    (category) =>
      `    ${category.id}: ${JSON.stringify(selection[category.id] ?? "")},`,
  ),
  "  }}",
];

const composerCode = ({
  defaultName = "サンプルサイト",
  defaultDescription = "読みやすく、落ち着いた印象のサイトです。",
  defaultMode = "showcase",
  defaultSelection = firstSelection,
} = {}) =>
  [
    "<Composer",
    `  defaultName=${JSON.stringify(defaultName)}`,
    `  defaultDescription=${JSON.stringify(defaultDescription)}`,
    `  defaultMode=${JSON.stringify(defaultMode)}`,
    ...selectionCode(defaultSelection),
    "/>",
  ].join("\n");

const meta = {
  title: "Catalog/Composer",
  component: Composer,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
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
    defaultName: {
      control: "text",
      description: "サイト名の初期値です。",
    },
    defaultDescription: {
      control: "text",
      description: "サイトの説明の初期値です。",
    },
    defaultMode: {
      control: "select",
      options: ["showcase", "product"],
      description:
        "モードの初期値です。showcaseは見せ場（Storybookは下限だけ）、productはプロダクト（全面的に使う）です。",
    },
    defaultSelection: {
      control: "object",
      description:
        "分類ごとの型のidです。direction、layout、color、typography、motionに、それぞれ型のidを指定します。空文字は「なし」です。",
    },
  },
  args: {
    defaultName: "サンプルサイト",
    defaultDescription: "読みやすく、落ち着いた印象のサイトです。",
    defaultMode: "showcase",
    defaultSelection: firstSelection,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "各分類の先頭の型を選んだ状態から始めます。\n型を選び直すと、プレビューがその場で変わります。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => composerCode(storyContext.args),
      },
    },
  },
};

export const NoSelection = {
  name: "No Selection",
  args: {
    defaultName: "サンプルサイト",
    defaultDescription: "読みやすく、落ち着いた印象のサイトです。",
    defaultSelection: noneSelection,
  },
  parameters: {
    docs: {
      description: {
        story:
          "全ての分類で「なし」を選んだ状態です。\n必要な分類だけを後から選べます。",
      },
      source: {
        code: composerCode({
          defaultMode: "showcase",
          defaultSelection: noneSelection,
        }),
        language: "jsx",
      },
    },
  },
};
