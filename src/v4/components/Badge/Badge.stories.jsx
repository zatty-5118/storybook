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
import { Badge } from "./Badge.jsx";
import cssText from "./Badge.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "状態や分類を、短い文言で示すための部品です。",
  "見出しや一覧の項目に添えて、違いをひと目で分かるようにします。",
  "",
  "文言だけで意味が伝わる形にし、色だけに頼りません。",
  "状態を示す場合は、色と文言と印を組み合わせます。",
  "押せる要素にはせず、操作が必要な場合はボタンやリンクを使います。",
  "",
  "強調したいものだけに濃い面を使い、並べる時は薄い面を基本にします。",
  "同じ画面では、同じ意味に同じ色を使います。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白は、Foundationsのトークンを参照します。",
].join("\n");

const badgeCode = ({
  variant = "neutral",
  appearance = "soft",
  size = "md",
  label = "新着",
  showDot = false,
  showIcon = false,
} = {}) =>
  [
    "<Badge",
    `  variant=${JSON.stringify(variant)}`,
    `  appearance=${JSON.stringify(appearance)}`,
    `  size=${JSON.stringify(size)}`,
    `  label=${JSON.stringify(label)}`,
    `  showDot={${showDot}}`,
    `  showIcon={${showIcon}}`,
    "/>",
  ].join("\n");

const rowStyle = {
  alignItems: "center",
  display: "flex",
  flexWrap: "wrap",
  fontFamily: sansFamily,
  gap: "12px",
};

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "16px",
  justifyItems: "start",
};

const usageRowStyle = {
  alignItems: "center",
  color: "#333333",
  display: "flex",
  flexWrap: "wrap",
  fontSize: "16px",
  gap: "8px",
  lineHeight: 1.7,
};

const meta = {
  title: "Components/Badge",
  component: Badge,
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
      options: ["neutral", "primary", "success", "warning", "error", "info"],
      description: "意味に合わせた色の種類です。",
    },
    appearance: {
      control: "radio",
      options: ["solid", "soft", "outline"],
      description: "濃い面、薄い面、枠線の見せ方です。",
    },
    size: {
      control: "radio",
      options: ["sm", "md"],
      description: "文字と余白の大きさです。",
    },
    label: {
      control: "text",
      description: "状態や分類を示す短い文言です。",
    },
    showDot: {
      control: "boolean",
      description: "文言の前に丸い印を表示します。",
    },
    showIcon: {
      control: "boolean",
      description: "意味に合わせたアイコンを表示します。",
    },
  },
  args: {
    variant: "primary",
    appearance: "soft",
    size: "md",
    label: "新着",
    showDot: false,
    showIcon: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで種類と見せ方と文言を切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => badgeCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={rowStyle}>
      <Badge variant="neutral" label="分類" />
      <Badge variant="primary" label="新着" />
      <Badge variant="success" label="完了" showIcon />
      <Badge variant="warning" label="確認中" showIcon />
      <Badge variant="error" label="エラー" showIcon />
      <Badge variant="info" label="お知らせ" showIcon />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "分類には落ち着いた色を使います。\n完了やエラーなどの状態は、意味に合う色と文言で示します。\n色だけでは伝わらないため、文言を必ず添えます。",
      },
      source: {
        code: [
          badgeCode({ variant: "neutral", label: "分類" }),
          badgeCode({ variant: "primary", label: "新着" }),
          badgeCode({ variant: "success", label: "完了", showIcon: true }),
          badgeCode({ variant: "warning", label: "確認中", showIcon: true }),
          badgeCode({ variant: "error", label: "エラー", showIcon: true }),
          badgeCode({ variant: "info", label: "お知らせ", showIcon: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Appearance = {
  render: () => (
    <div style={sectionStyle}>
      <div style={rowStyle}>
        <Badge variant="primary" appearance="solid" label="濃い面" />
        <Badge variant="success" appearance="solid" label="完了" showIcon />
        <Badge variant="error" appearance="solid" label="エラー" showIcon />
      </div>
      <div style={rowStyle}>
        <Badge variant="primary" appearance="soft" label="薄い面" />
        <Badge variant="success" appearance="soft" label="完了" showIcon />
        <Badge variant="error" appearance="soft" label="エラー" showIcon />
      </div>
      <div style={rowStyle}>
        <Badge variant="primary" appearance="outline" label="枠線" />
        <Badge variant="success" appearance="outline" label="完了" showIcon />
        <Badge variant="error" appearance="outline" label="エラー" showIcon />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "濃い面は、特に目立たせたいものだけに使います。\n薄い面は、並べる時の基本にします。\n枠線は、面の色を増やしたくない時に使います。",
      },
      source: {
        code: [
          badgeCode({ variant: "primary", appearance: "solid", label: "濃い面" }),
          badgeCode({ variant: "primary", appearance: "soft", label: "薄い面" }),
          badgeCode({ variant: "primary", appearance: "outline", label: "枠線" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Sizes = {
  render: () => (
    <div style={rowStyle}>
      <Badge size="sm" label="小さい" />
      <Badge size="md" label="標準" />
      <Badge size="sm" variant="success" label="完了" showDot />
      <Badge size="md" variant="success" label="完了" showDot />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "標準は14pxの文字にします。\n小さい方は、表や一覧の中で添える時に使います。\n最小の文字は12pxを下回りません。",
      },
      source: {
        code: [
          badgeCode({ size: "sm", label: "小さい" }),
          badgeCode({ size: "md", label: "標準" }),
          badgeCode({ size: "sm", variant: "success", label: "完了", showDot: true }),
          badgeCode({ size: "md", variant: "success", label: "完了", showDot: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div style={sectionStyle}>
      <div style={usageRowStyle}>
        <span>デザインガイドライン</span>
        <Badge variant="primary" label="更新" />
      </div>
      <div style={usageRowStyle}>
        <span>申請の状態</span>
        <Badge variant="warning" label="確認中" showDot />
      </div>
      <div style={usageRowStyle}>
        <span>未読のお知らせ</span>
        <Badge variant="error" appearance="solid" size="sm" label="3件" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "見出しや項目名の横に置き、主役の文字より目立たせすぎません。\n件数を示す場合は、数字だけでなく単位も添えます。\n状態は色と文言の両方で伝えます。",
      },
      source: {
        code: [
          badgeCode({ variant: "primary", label: "更新" }),
          badgeCode({ variant: "warning", label: "確認中", showDot: true }),
          badgeCode({
            variant: "error",
            appearance: "solid",
            size: "sm",
            label: "3件",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
