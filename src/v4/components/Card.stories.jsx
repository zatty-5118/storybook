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
import { ArrowRight, Check } from "lucide-react";

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-card {
  background: var(--cl-white-50);
  border: 1px solid transparent;
  border-radius: var(--rd-card);
  box-sizing: border-box;
  color: var(--cl-text-primary);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  text-decoration: none;
  transition:
    border-color var(--mo-response) var(--mo-ease-standard),
    box-shadow var(--mo-response) var(--mo-ease-standard),
    transform var(--mo-response) var(--mo-ease-standard);
  width: 100%;
}

.c-card--elevated {
  box-shadow: var(--sh-card);
}

.c-card--outlined {
  border-color: var(--cl-border-default);
}

.c-card--filled {
  background: var(--cl-gray-50);
}

.c-card--horizontal {
  flex-direction: row;
}

.c-card--horizontal .c-card__media {
  aspect-ratio: auto;
  flex: 0 0 40%;
}

a.c-card:hover {
  box-shadow: var(--sh-hover);
  transform: translateY(-2px);
}

a.c-card:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

.c-card--selected {
  border-color: var(--cl-focus-ring);
  box-shadow: 0 0 0 1px var(--cl-focus-ring);
}

.c-card--disabled {
  color: var(--cl-text-disabled);
  opacity: 0.6;
  pointer-events: none;
}

.c-card__media {
  aspect-ratio: 16 / 9;
  background: linear-gradient(135deg, var(--cl-blue-100), var(--cl-blue-300));
  flex: none;
  object-fit: cover;
  width: 100%;
}

.c-card__body {
  display: grid;
  gap: var(--sp-8);
  padding: var(--sp-24);
}

.c-card__meta {
  color: var(--cl-text-secondary);
  font-size: 14px;
  line-height: 1.5;
  margin: 0;
}

.c-card__title {
  font-size: 20px;
  font-weight: 700;
  line-height: 1.4;
  margin: 0;
}

.c-card__description {
  color: var(--cl-text-secondary);
  font-size: 16px;
  line-height: 1.7;
  margin: 0;
}

.c-card__action {
  align-items: center;
  color: var(--cl-link-default);
  display: inline-flex;
  font-weight: 700;
  gap: var(--sp-4);
  line-height: 1.5;
  margin-top: var(--sp-8);
}

@media (prefers-reduced-motion: reduce) {
  .c-card {
    transition: none;
  }

  a.c-card:hover {
    transform: none;
  }
}`;

const componentDescription = [
  "ひとまとまりの情報を、面として分けて示すための部品です。",
  "一覧で並べる時は、同じ役割のカードの見た目を揃えます。",
  "",
  "見出しを主役にし、補足と行動はその下に置きます。",
  "カード全体を押せる場合は、行き先が分かる見出しにします。",
  "押せる範囲の中に、別の押せる要素を入れ子にしません。",
  "",
  "種類は影、枠線、面の色で分けます。",
  "選択中の状態は、色だけでなく印の形でも示します。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と影と速さは、Foundationsのトークンを参照します。",
].join("\n");

const variantStyles = {
  elevated: { boxShadow: "0 1px 3px rgb(0 0 0 / 0.12), 0 4px 12px rgb(0 0 0 / 0.08)" },
  outlined: { borderColor: "#dddddd" },
  filled: { background: "#f7f7f7" },
};

const stateStyles = {
  default: {},
  hover: {
    boxShadow: "0 2px 6px rgb(0 0 0 / 0.14), 0 8px 20px rgb(0 0 0 / 0.1)",
    transform: "translateY(-2px)",
  },
  focus: { outline: "2px solid #227fb4", outlineOffset: "2px" },
  selected: { borderColor: "#227fb4", boxShadow: "0 0 0 1px #227fb4" },
  disabled: { color: "#999999", opacity: 0.6, pointerEvents: "none" },
};

const Card = ({
  variant = "elevated",
  layout = "vertical",
  title = "デザインの土台を整える",
  description = "色と余白と文字の決めを先に揃えると、画面ごとのばらつきが減ります。",
  meta = "ガイドライン",
  showImage = true,
  actionLabel = "詳しく見る",
  href = "",
  selected = false,
  disabled = false,
  state = "default",
}) => {
  const effectiveState = disabled ? "disabled" : selected ? "selected" : state;
  const isLink = Boolean(href) && !disabled;
  const Tag = isLink ? "a" : "article";
  const horizontal = layout === "horizontal";
  return (
    <Tag
      {...(isLink ? { href, onClick: (event) => event.preventDefault() } : {})}
      aria-disabled={disabled ? "true" : undefined}
      style={{
        background: "#ffffff",
        border: "1px solid transparent",
        borderRadius: "12px",
        boxSizing: "border-box",
        color: "#333333",
        display: "flex",
        flexDirection: horizontal ? "row" : "column",
        fontFamily: sansFamily,
        maxWidth: horizontal ? "560px" : "360px",
        overflow: "hidden",
        position: "relative",
        textDecoration: "none",
        transition:
          "border-color 150ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 150ms cubic-bezier(0.22, 1, 0.36, 1), transform 150ms cubic-bezier(0.22, 1, 0.36, 1)",
        width: "100%",
        ...variantStyles[variant],
        ...stateStyles[effectiveState],
      }}
    >
      {showImage ? (
        <div
          aria-hidden="true"
          style={{
            aspectRatio: horizontal ? "auto" : "16 / 9",
            background: "linear-gradient(135deg, #d7e7f0, #7fb8d4)",
            flex: horizontal ? "0 0 40%" : "none",
            minHeight: horizontal ? "160px" : undefined,
            width: horizontal ? undefined : "100%",
          }}
        />
      ) : null}
      <div style={{ display: "grid", gap: "8px", padding: "24px" }}>
        {meta ? (
          <p style={{ color: "#666666", fontSize: "14px", lineHeight: 1.5, margin: 0 }}>
            {meta}
          </p>
        ) : null}
        <h3 style={{ fontSize: "20px", fontWeight: 700, lineHeight: 1.4, margin: 0 }}>
          {title}
        </h3>
        {description ? (
          <p style={{ color: "#666666", fontSize: "16px", lineHeight: 1.7, margin: 0 }}>
            {description}
          </p>
        ) : null}
        {actionLabel ? (
          <span
            style={{
              alignItems: "center",
              color: "#0b57d0",
              display: "inline-flex",
              fontWeight: 700,
              gap: "4px",
              lineHeight: 1.5,
              marginTop: "8px",
            }}
          >
            {actionLabel}
            <ArrowRight aria-hidden="true" size={18} strokeWidth={2} />
          </span>
        ) : null}
      </div>
      {effectiveState === "selected" ? (
        <span
          aria-hidden="true"
          style={{
            alignItems: "center",
            background: "#227fb4",
            borderRadius: "9999px",
            color: "#ffffff",
            display: "flex",
            height: "24px",
            justifyContent: "center",
            position: "absolute",
            right: "12px",
            top: "12px",
            width: "24px",
          }}
        >
          <Check size={16} strokeWidth={3} />
        </span>
      ) : null}
    </Tag>
  );
};

const cardCode = ({
  variant = "elevated",
  layout = "vertical",
  title = "デザインの土台を整える",
  description = "色と余白と文字の決めを先に揃えると、画面ごとのばらつきが減ります。",
  meta = "ガイドライン",
  showImage = true,
  actionLabel = "詳しく見る",
  href = "",
  selected = false,
  disabled = false,
} = {}) =>
  [
    "<Card",
    `  variant=${JSON.stringify(variant)}`,
    `  layout=${JSON.stringify(layout)}`,
    `  title=${JSON.stringify(title)}`,
    `  description=${JSON.stringify(description)}`,
    `  meta=${JSON.stringify(meta)}`,
    `  showImage={${showImage}}`,
    `  actionLabel=${JSON.stringify(actionLabel)}`,
    `  href=${JSON.stringify(href)}`,
    `  selected={${selected}}`,
    `  disabled={${disabled}}`,
    "/>",
  ].join("\n");

const rowStyle = {
  alignItems: "start",
  display: "flex",
  flexWrap: "wrap",
  fontFamily: sansFamily,
  gap: "24px",
};

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
  justifyItems: "start",
  width: "100%",
};

const meta = {
  title: "Components/Card",
  component: Card,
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
          <Source code={cssSnippet} language="css" />
        </>
      ),
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["elevated", "outlined", "filled"],
      description: "カードの種類です。影、枠線、面の色で分けます。",
    },
    layout: {
      control: "radio",
      options: ["vertical", "horizontal"],
      description: "画像と本文の並びです。",
    },
    title: {
      control: "text",
      description: "カードの見出しです。",
    },
    description: {
      control: "text",
      description: "見出しの下に置く説明です。",
    },
    meta: {
      control: "text",
      description: "分類や日付など、見出しの上に置く補足です。",
    },
    showImage: {
      control: "boolean",
      description: "画像の面を表示します。",
    },
    actionLabel: {
      control: "text",
      description: "行き先や行動を示す文言です。",
    },
    href: {
      control: "text",
      description: "カード全体の行き先です。空の場合はリンクにしません。",
    },
    selected: {
      control: "boolean",
      description: "選択中の状態です。",
    },
    disabled: {
      control: "boolean",
      description: "選べない状態です。",
    },
    state: {
      control: false,
      table: { disable: true },
    },
  },
  args: {
    variant: "elevated",
    layout: "vertical",
    title: "デザインの土台を整える",
    description: "色と余白と文字の決めを先に揃えると、画面ごとのばらつきが減ります。",
    meta: "ガイドライン",
    showImage: true,
    actionLabel: "詳しく見る",
    href: "/guidelines",
    selected: false,
    disabled: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで種類と並びと文言を切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => cardCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={rowStyle}>
      <Card variant="elevated" title="影で分ける" href="/guidelines" />
      <Card variant="outlined" title="枠線で分ける" href="/guidelines" />
      <Card variant="filled" title="面の色で分ける" href="/guidelines" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "影は重なりを示す時に使います。\n枠線は面の色が近い時に使います。\n面の色は背景と分けたい時に使います。\n同じ一覧の中では種類を混ぜません。",
      },
      source: {
        code: [
          cardCode({ variant: "elevated", title: "影で分ける", href: "/guidelines" }),
          cardCode({ variant: "outlined", title: "枠線で分ける", href: "/guidelines" }),
          cardCode({ variant: "filled", title: "面の色で分ける", href: "/guidelines" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Layout = {
  render: () => (
    <div style={sectionStyle}>
      <Card layout="vertical" title="画像を上に置く" href="/guidelines" />
      <Card layout="horizontal" title="画像を左に置く" href="/guidelines" />
      <Card
        layout="vertical"
        title="画像なしで文字だけ"
        showImage={false}
        href="/guidelines"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "並べる一覧では画像を上に置く形を基本にします。\n横に長い一覧では画像を左に置きます。\n画像が無い場合は、無理に面を作らず文字だけにします。",
      },
      source: {
        code: [
          cardCode({ layout: "vertical", title: "画像を上に置く", href: "/guidelines" }),
          cardCode({ layout: "horizontal", title: "画像を左に置く", href: "/guidelines" }),
          cardCode({
            layout: "vertical",
            title: "画像なしで文字だけ",
            showImage: false,
            href: "/guidelines",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={rowStyle}>
      <Card title="通常" href="/guidelines" />
      <Card title="ホバー" href="/guidelines" state="hover" />
      <Card title="フォーカス" href="/guidelines" state="focus" />
      <Card title="選択中" href="/guidelines" selected />
      <Card title="無効" href="/guidelines" disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "押せるカードは、ホバーとフォーカスで分かるようにします。\nフォーカスの輪郭は消しません。\n選択中は色だけでなく印の形でも示します。\n無効は押せないことを色と薄さで示します。",
      },
      source: {
        code: [
          cardCode({ title: "通常", href: "/guidelines" }),
          cardCode({ title: "選択中", href: "/guidelines", selected: true }),
          cardCode({ title: "無効", href: "/guidelines", disabled: true }),
          "",
          "// ホバーとフォーカスはCSSの疑似クラスで表します。",
          "// 詳細はDocs末尾のCSSを参照してください。",
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
