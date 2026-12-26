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
import { Button } from "./Button.jsx";
import cssText from "./Button.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "操作を実行するための部品です。",
  "移動だけが目的の場合は、リンクを使います。",
  "",
  "種類と大きさと状態の表し方は共通で固定します。",
  "押せる範囲は44px四方以上にし、Primaryは一番左に置きます。",
  "文言は「保存する」のように、動作が分かる形にします。",
  "",
  "Primaryの色はサイトごとに決めます。",
  "見本の青は一例で、色を替える時はホバーと押下も同じ色相の段階で揃えます。",
  "角丸を0にする方向も、Foundationsの段階として選べます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const escapeChildren = (value) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const buttonCode = ({
  variant = "primary",
  size = "md",
  label = "保存する",
  disabled = false,
  loading = false,
  showIcon = false,
} = {}) =>
  [
    "<Button",
    `  variant=${JSON.stringify(variant)}`,
    `  size=${JSON.stringify(size)}`,
    `  disabled={${disabled}}`,
    `  loading={${loading}}`,
    `  showIcon={${showIcon}}`,
    ">",
    `  ${escapeChildren(label)}`,
    "</Button>",
  ].join("\n");

const rowStyle = {
  alignItems: "center",
  display: "flex",
  flexWrap: "wrap",
  fontFamily: sansFamily,
  gap: "16px",
};

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
};

const captionStyle = {
  color: "#666666",
  fontSize: "14px",
  lineHeight: 1.7,
  margin: 0,
};

const meta = {
  title: "Components/Button",
  component: Button,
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
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost", "danger", "inverse"],
      description: "ボタンの種類です。",
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
      description: "ボタンの大きさです。標準はmdです。",
    },
    label: {
      control: "text",
      description: "動作が分かる文言です。",
    },
    disabled: {
      control: "boolean",
      description: "押せない状態です。",
    },
    loading: {
      control: "boolean",
      description: "送信中など、処理が進んでいる状態です。",
    },
    showIcon: {
      control: "boolean",
      description: "文言の前に装飾アイコンを添えます。",
    },
    state: {
      control: false,
      table: { disable: true },
    },
    type: {
      control: false,
      table: { disable: true },
    },
    onClick: {
      control: false,
      table: { disable: true },
    },
    icon: {
      control: false,
      table: { disable: true },
    },
    iconOnly: {
      control: false,
      table: { disable: true },
    },
    ariaLabel: {
      control: false,
      table: { disable: true },
    },
    className: {
      control: false,
      table: { disable: true },
    },
  },
  args: {
    variant: "primary",
    size: "md",
    label: "保存する",
    disabled: false,
    loading: false,
    showIcon: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで種類と大きさと状態を切り替えて確認します。\n文言もその場で変えられます。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => buttonCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={rowStyle}>
      <Button variant="primary" label="保存する" />
      <Button variant="secondary" label="下書き保存" />
      <Button variant="outline" label="キャンセル" />
      <Button variant="ghost" label="詳しく見る" />
      <Button variant="danger" label="削除する" />
      <span style={{ background: "#1c2733", borderRadius: "8px", display: "inline-flex", padding: "8px" }}>
        <Button variant="inverse" label="濃い面で使う" />
      </span>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "主役はPrimaryを1つだけ置きます。\nDangerは削除など、結果が重い操作だけに使います。\nInverseは濃い面・primary面の上でPrimaryが沈む場合に使う反転primaryです。",
      },
      source: {
        code: [
          buttonCode({ variant: "primary", label: "保存する" }),
          buttonCode({ variant: "secondary", label: "下書き保存" }),
          buttonCode({ variant: "outline", label: "キャンセル" }),
          buttonCode({ variant: "ghost", label: "詳しく見る" }),
          buttonCode({ variant: "danger", label: "削除する" }),
          buttonCode({ variant: "inverse", label: "濃い面で使う" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Sizes = {
  render: () => (
    <div style={rowStyle}>
      <Button size="sm" label="Small" />
      <Button size="md" label="Medium" />
      <Button size="lg" label="Large" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "標準はMediumです。\nSmallでも押せる範囲は44px四方を下回りません。",
      },
      source: {
        code: [
          buttonCode({ size: "sm", label: "Small" }),
          buttonCode({ size: "md", label: "Medium" }),
          buttonCode({ size: "lg", label: "Large" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={rowStyle}>
      <Button label="通常" />
      <Button label="ホバー" state="hover" />
      <Button label="押下" state="active" />
      <Button label="フォーカス" state="focus" />
      <Button label="無効" disabled />
      <Button label="送信中…" loading />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "状態は色だけでなく、輪郭や文言でも分かるようにします。\nフォーカスの輪郭は消しません。\n読み込み中は回転表示と進行中の文言を出し、disabledとaria-busyを付けます。",
      },
      source: {
        code: [
          buttonCode({ label: "通常" }),
          buttonCode({ label: "無効", disabled: true }),
          buttonCode({ label: "送信中…", loading: true }),
          "",
          "// ホバー、押下、フォーカスはCSSの疑似クラスで表します。",
          "// 詳細はDocs末尾のCSSを参照してください。",
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const IconAndPlacement = {
  name: "Icon and Placement",
  render: () => (
    <div style={sectionStyle}>
      <div>
        <p style={captionStyle}>アイコンは文字の補助として添えます。</p>
        <div style={{ ...rowStyle, marginTop: "12px" }}>
          <Button label="追加する" showIcon />
          <Button variant="outline" label="追加する" showIcon />
        </div>
      </div>
      <div>
        <p style={captionStyle}>
          ボタンを並べる時はPrimaryを一番左に置きます。
        </p>
        <div style={{ ...rowStyle, marginTop: "12px" }}>
          <Button label="保存する" />
          <Button variant="outline" label="キャンセル" />
        </div>
      </div>
      <div>
        <p style={captionStyle}>
          削除の確認では、Dangerを左に置き、キャンセルを右に置きます。
        </p>
        <div style={{ ...rowStyle, marginTop: "12px" }}>
          <Button variant="danger" label="削除する" />
          <Button variant="outline" label="キャンセル" />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "アイコンだけでは意味を伝えず、動作の文言を必ず添えます。\n装飾のアイコンは読み上げの対象から外します。\n並び順は画面ごとに変えません。",
      },
      source: {
        code: [
          buttonCode({ label: "追加する", showIcon: true }),
          buttonCode({ variant: "outline", label: "追加する", showIcon: true }),
          buttonCode({ variant: "primary", label: "保存する" }),
          buttonCode({ variant: "outline", label: "キャンセル" }),
          buttonCode({ variant: "danger", label: "削除する" }),
          buttonCode({ variant: "outline", label: "キャンセル" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
