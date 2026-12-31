import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Accordion, AccordionItem } from "./Accordion.jsx";
import cssSource from "./Accordion.module.css?raw";

const componentDescription = [
  "見出しを押して中身を開閉する並びです。",
  "",
  "よくある質問や詳細の説明など、全部を一度に見せなくてよいときに使います。",
  "",
  "開閉は滑らかに動き、矢印の向きで開いているかを示します。",
].join("\n");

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
          <Stories />
          <Heading>CSS</Heading>
          <Source code={cssSource} language="css" />
        </>
      ),
    },
  },
};

export default meta;

export const Default = {
  render: () => (
    <div className="sb-demo-form">
      <Accordion>
        <AccordionItem value="shipping" title="配送について">注文から3日以内に発送します。</AccordionItem>
        <AccordionItem value="payment" title="支払いについて">クレジットカードと銀行振込が使えます。</AccordionItem>
        <AccordionItem value="returns" title="返品について">到着から14日以内なら返品できます。</AccordionItem>
      </Accordion>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "見出しを押すと開閉する基本形です。実際に押して確かめられます。\n中身はchildrenで受けます。\n開いている見出しは色で示します。",
      },
      source: {
        code: [
          "<Accordion>",
          '  <AccordionItem value="shipping" title="配送について">注文から3日以内に発送します。</AccordionItem>',
          '  <AccordionItem value="payment" title="支払いについて">クレジットカードと銀行振込が使えます。</AccordionItem>',
          '  <AccordionItem value="returns" title="返品について">到着から14日以内なら返品できます。</AccordionItem>',
          "</Accordion>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Multiple = {
  render: () => (
    <div className="sb-demo-form">
      <Accordion multiple>
        <AccordionItem value="a" title="項目A">Aの内容です。</AccordionItem>
        <AccordionItem value="b" title="項目B">Bの内容です。</AccordionItem>
        <AccordionItem value="c" title="項目C">Cの内容です。</AccordionItem>
      </Accordion>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "複数同時に開ける形です。\n見比べるときに使います。\n閉じるのも一つずつできます。",
      },
      source: {
        code: [
          "<Accordion multiple>",
          '  <AccordionItem value="a" title="項目A">Aの内容です。</AccordionItem>',
          '  <AccordionItem value="b" title="項目B">Bの内容です。</AccordionItem>',
          '  <AccordionItem value="c" title="項目C">Cの内容です。</AccordionItem>',
          "</Accordion>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Single = {
  render: () => (
    <div className="sb-demo-form">
      <Accordion>
        <AccordionItem value="a" title="項目A">Aの内容です。</AccordionItem>
        <AccordionItem value="b" title="項目B">Bの内容です。</AccordionItem>
        <AccordionItem value="c" title="項目C">Cの内容です。</AccordionItem>
      </Accordion>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "開くのは一つだけの形です。\n別の見出しを開くと、前のものは閉じます。\n長くならないようにするときに使います。",
      },
      source: {
        code: [
          "<Accordion>",
          '  <AccordionItem value="a" title="項目A">Aの内容です。</AccordionItem>',
          '  <AccordionItem value="b" title="項目B">Bの内容です。</AccordionItem>',
          '  <AccordionItem value="c" title="項目C">Cの内容です。</AccordionItem>',
          "</Accordion>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const WithIcon = {
  render: () => (
    <div className="sb-demo-form">
      <Accordion>
        <AccordionItem value="shipping" title="配送について" icon="download">注文から3日以内に発送します。</AccordionItem>
        <AccordionItem value="payment" title="支払いについて" icon="check">クレジットカードと銀行振込が使えます。</AccordionItem>
      </Accordion>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "見出しにアイコン付きの形です。\n文字と一緒に置きます。\nアイコンだけにはしません。",
      },
      source: {
        code: [
          "<Accordion>",
          '  <AccordionItem value="shipping" title="配送について" icon="download">注文から3日以内に発送します。</AccordionItem>',
          '  <AccordionItem value="payment" title="支払いについて" icon="check">クレジットカードと銀行振込が使えます。</AccordionItem>',
          "</Accordion>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-form">
      <Accordion defaultOpen={["open"]}>
        <AccordionItem value="closed" title="閉じている">閉じている内容です。</AccordionItem>
        <AccordionItem value="open" title="開いている">開いている内容です。</AccordionItem>
        <AccordionItem value="hover" title="ホバー" state="hover">ホバーの内容です。</AccordionItem>
        <AccordionItem value="focus" title="フォーカス" state="focus">フォーカスの内容です。</AccordionItem>
        <AccordionItem value="disabled" title="無効" disabled>無効の内容です。</AccordionItem>
      </Accordion>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "閉じている、開いている、ホバー、フォーカス、無効の見え方です。\n無効は薄くして押せなくします。\nフォーカスの輪は消しません。",
      },
      source: {
        code: [
          '<Accordion defaultOpen={["open"]}>',
          '  <AccordionItem value="closed" title="閉じている">閉じている内容です。</AccordionItem>',
          '  <AccordionItem value="open" title="開いている">開いている内容です。</AccordionItem>',
          '  <AccordionItem value="disabled" title="無効" disabled>無効の内容です。</AccordionItem>',
          "</Accordion>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-form">
      <Accordion>
        <AccordionItem value="q1" title="送料はいくらですか">全国一律550円です。5,000円以上の注文で無料になります。</AccordionItem>
        <AccordionItem value="q2" title="配送日は指定できますか">注文から3日後以降で指定できます。</AccordionItem>
        <AccordionItem value="q3" title="返品はできますか">到着から14日以内なら返品できます。</AccordionItem>
      </Accordion>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "よくある質問の形です。\n質問を見出しにします。\n答えは短くまとめます。",
      },
      source: {
        code: [
          "<Accordion>",
          '  <AccordionItem value="q1" title="送料はいくらですか">全国一律550円です。5,000円以上の注文で無料になります。</AccordionItem>',
          '  <AccordionItem value="q2" title="配送日は指定できますか">注文から3日後以降で指定できます。</AccordionItem>',
          '  <AccordionItem value="q3" title="返品はできますか">到着から14日以内なら返品できます。</AccordionItem>',
          "</Accordion>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
