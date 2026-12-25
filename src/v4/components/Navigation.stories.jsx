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
import { FileText, Home, Info, Mail, Settings } from "lucide-react";

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-navigation {
  box-sizing: border-box;
  color: var(--cl-text-primary);
}

.c-navigation__list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-4);
  list-style: none;
  margin: 0;
  padding: 0;
}

.c-navigation--vertical .c-navigation__list {
  flex-direction: column;
  flex-wrap: nowrap;
}

.c-navigation--bottom {
  background: var(--cl-white-50);
  border-top: 1px solid var(--cl-border-default);
  padding: var(--sp-4) var(--sp-8);
}

.c-navigation--bottom .c-navigation__list {
  flex-wrap: nowrap;
  justify-content: space-around;
}

.c-navigation__link {
  align-items: center;
  border-radius: var(--rd-control);
  color: var(--cl-text-secondary);
  display: inline-flex;
  gap: var(--sp-8);
  min-height: 44px;
  padding-inline: var(--sp-12);
  text-decoration: none;
  transition:
    background-color var(--mo-response) var(--mo-ease-standard),
    color var(--mo-response) var(--mo-ease-standard);
}

.c-navigation--vertical .c-navigation__link {
  display: flex;
  width: 100%;
}

.c-navigation--bottom .c-navigation__link {
  flex-direction: column;
  font-size: 12px;
  gap: var(--sp-4);
  justify-content: center;
  min-width: 56px;
  padding: var(--sp-4);
}

.c-navigation__link:hover {
  background: var(--cl-gray-100);
  color: var(--cl-text-primary);
}

.c-navigation__link[aria-current="page"] {
  background: var(--cl-gray-100);
  box-shadow: inset 0 -2px 0 var(--cl-focus-ring);
  color: var(--cl-text-primary);
  font-weight: 700;
}

.c-navigation--vertical .c-navigation__link[aria-current="page"] {
  box-shadow: inset 2px 0 0 var(--cl-focus-ring);
}

.c-navigation--bottom .c-navigation__link[aria-current="page"] {
  background: transparent;
  box-shadow: none;
  color: var(--cl-focus-ring);
}

.c-navigation__link:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .c-navigation__link {
    transition: none;
  }
}`;

const componentDescription = [
  "主要な移動先を並べ、現在地を示すための部品です。",
  "ヘッダーやサイドバー、画面下部に置く移動先に使います。",
  "",
  "現在地は色だけでなく、太さと線でも示します。",
  "現在地にはaria-currentを付けます。",
  "押せる範囲は44px以上にします。",
  "",
  "移動先が多い場合は、横並びに詰め込まず縦並びにします。",
  "狭い画面では、画面下部に置く形も選べます。",
  "アイコンは文字の補助として使い、文字を省きません。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const navItems = [
  { label: "ホーム", href: "/", icon: Home },
  { label: "記事", href: "/articles", icon: FileText },
  { label: "私たちについて", href: "/about", icon: Info },
  { label: "お問い合わせ", href: "/contact", icon: Mail },
  { label: "設定", href: "/settings", icon: Settings },
];

const Navigation = ({
  variant = "horizontal",
  ariaLabel = "主要な移動先",
  current = "ホーム",
  showIcons = false,
}) => {
  const vertical = variant === "vertical";
  const bottom = variant === "bottom";

  return (
    <nav
      aria-label={ariaLabel}
      style={{
        background: bottom ? "#ffffff" : "transparent",
        border: bottom ? "1px solid #dddddd" : "none",
        borderRadius: bottom ? "12px" : 0,
        boxSizing: "border-box",
        color: "#333333",
        fontFamily: sansFamily,
        padding: bottom ? "4px 8px" : 0,
        width: vertical ? "240px" : bottom ? "360px" : "min(640px, 92vw)",
      }}
    >
      <ul
        style={{
          display: "flex",
          flexDirection: vertical ? "column" : "row",
          flexWrap: bottom || vertical ? "nowrap" : "wrap",
          gap: "4px",
          justifyContent: bottom ? "space-around" : "flex-start",
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        {navItems.map((item) => {
          const isCurrent = item.label === current;
          const Icon = item.icon;
          return (
            <li key={item.label} style={vertical ? { width: "100%" } : undefined}>
              <a
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                onClick={(event) => event.preventDefault()}
                onMouseEnter={(event) => {
                  event.currentTarget.style.background = bottom
                    ? "transparent"
                    : "#eeeeee";
                  event.currentTarget.style.color = "#333333";
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.background =
                    isCurrent && !bottom ? "#eeeeee" : "transparent";
                  event.currentTarget.style.color = isCurrent
                    ? bottom
                      ? "#227fb4"
                      : "#333333"
                    : "#666666";
                }}
                style={{
                  alignItems: "center",
                  borderRadius: "8px",
                  boxShadow: isCurrent
                    ? vertical
                      ? "inset 2px 0 0 #227fb4"
                      : bottom
                        ? "none"
                        : "inset 0 -2px 0 #227fb4"
                    : "none",
                  boxSizing: "border-box",
                  background: isCurrent && !bottom ? "#eeeeee" : "transparent",
                  color: isCurrent
                    ? bottom
                      ? "#227fb4"
                      : "#333333"
                    : "#666666",
                  display: "inline-flex",
                  flexDirection: bottom ? "column" : "row",
                  fontSize: bottom ? "12px" : "16px",
                  fontWeight: isCurrent ? 700 : 400,
                  gap: bottom ? "4px" : "8px",
                  justifyContent: bottom ? "center" : "flex-start",
                  minHeight: "44px",
                  minWidth: bottom ? "56px" : undefined,
                  padding: bottom ? "4px" : "0 12px",
                  textDecoration: "none",
                  transition:
                    "background-color 150ms cubic-bezier(0.22, 1, 0.36, 1), color 150ms cubic-bezier(0.22, 1, 0.36, 1)",
                  width: vertical ? "100%" : undefined,
                }}
              >
                {showIcons || bottom ? (
                  <Icon aria-hidden="true" size={20} strokeWidth={2} />
                ) : null}
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

const navigationCode = ({
  variant = "horizontal",
  ariaLabel = "主要な移動先",
  current = "ホーム",
  showIcons = false,
} = {}) =>
  [
    "<Navigation",
    `  variant=${JSON.stringify(variant)}`,
    `  ariaLabel=${JSON.stringify(ariaLabel)}`,
    `  current=${JSON.stringify(current)}`,
    `  showIcons={${showIcons}}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
  justifyItems: "start",
};

const meta = {
  title: "Components/Navigation",
  component: Navigation,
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
      control: "radio",
      options: ["horizontal", "vertical", "bottom"],
      description: "横並び、縦並び、画面下部のどれかです。",
    },
    ariaLabel: {
      control: "text",
      description: "移動先のまとまりの名前です。",
    },
    current: {
      control: "select",
      options: navItems.map((item) => item.label),
      description: "現在地として示す移動先です。",
    },
    showIcons: {
      control: "boolean",
      description: "文字の横にアイコンを表示します。",
    },
  },
  args: {
    variant: "horizontal",
    ariaLabel: "主要な移動先",
    current: "ホーム",
    showIcons: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで並び方と現在地とアイコンを切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => navigationCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Navigation />
      <Navigation variant="vertical" current="記事" />
      <Navigation variant="bottom" current="お問い合わせ" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "横並びはヘッダーに置く基本の形です。\n縦並びはサイドバーや、移動先が多い画面に使います。\n画面下部は狭い画面で、親指で押しやすい位置に置きます。",
      },
      source: {
        code: [
          navigationCode(),
          navigationCode({ variant: "vertical", current: "記事" }),
          navigationCode({ variant: "bottom", current: "お問い合わせ" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <Navigation current="記事" />
      <Navigation variant="vertical" current="設定" showIcons />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "現在地は太さと線で示し、色だけに頼りません。\n現在地にはaria-currentを付けます。\n触れたときは面の色を変え、押せる場所であることを示します。\nキーボードで移動したときは、輪郭で位置を示します。",
      },
      source: {
        code: [
          navigationCode({ current: "記事" }),
          navigationCode({
            variant: "vertical",
            current: "設定",
            showIcons: true,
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
      <Navigation showIcons current="私たちについて" />
      <Navigation
        ariaLabel="補助的な移動先"
        current="お問い合わせ"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "アイコンは文字の補助として使い、文字を省きません。\n同じ画面に複数のまとまりがある場合は、名前で区別します。\n移動先の文言は、行き先が分かる短い言葉にします。",
      },
      source: {
        code: [
          navigationCode({ showIcons: true, current: "私たちについて" }),
          navigationCode({
            ariaLabel: "補助的な移動先",
            current: "お問い合わせ",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
