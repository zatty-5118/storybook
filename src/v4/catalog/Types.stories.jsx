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
import { Types } from "./Types.jsx";
import { CATEGORIES } from "./types.js";
import cssText from "./Types.module.css?raw";

const componentDescription = [
  "用意した型を、分類ごとにすべて示す一覧です。",
  "Composerで選ぶ前に、型の方向と用途を比べる場合に使います。",
  "",
  "各型には、方向と向いている用途と避けることを示します。",
  "Primaryの色を持つ型には、色見本と色の値を示します。",
  "色見本だけに頼らず、色の値も文字で示します。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const typesCode = ({ category = "all" } = {}) =>
  ["<Types", `  category=${JSON.stringify(category)}`, "/>"].join("\n");

const meta = {
  title: "Catalog/Types",
  component: Types,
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
    category: {
      control: "select",
      options: ["all", ...CATEGORIES.map((category) => category.id)],
      description:
        "示す分類です。allでは全ての分類を示し、それ以外ではその分類だけを示します。",
    },
  },
  args: {
    category: "all",
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "全ての分類と型を示します。\nControlsで分類を絞り込めます。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => typesCode(storyContext.args),
      },
    },
  },
};

export const ColorOnly = {
  name: "Color Only",
  args: {
    category: "color",
  },
  parameters: {
    docs: {
      description: {
        story:
          "色の分類だけを示します。\nPrimaryの色見本と色の値を比べられます。",
      },
      source: {
        code: typesCode({ category: "color" }),
        language: "jsx",
      },
    },
  },
};
