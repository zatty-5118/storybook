import { useState } from "react";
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
import { Menu, Search, X } from "lucide-react";

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-header {
  background: var(--cl-white-50);
  border-bottom: 1px solid var(--cl-border-default);
  box-sizing: border-box;
  color: var(--cl-text-primary);
  width: 100%;
}

.c-header--sticky {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
}

.c-header--dark {
  background: var(--cl-gray-900);
  border-bottom-color: var(--cl-gray-700);
  color: var(--cl-text-inverse);
}

.c-header__inner {
  align-items: center;
  box-sizing: border-box;
  display: flex;
  gap: var(--sp-24);
  margin-inline: auto;
  max-width: var(--gr-content);
  min-height: 64px;
  padding-inline: var(--sp-24);
}

.c-header__logo {
  color: inherit;
  flex: none;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.5;
  text-decoration: none;
}

.c-header__nav {
  margin-inline-start: auto;
}

.c-header__list {
  align-items: center;
  display: flex;
  gap: var(--sp-8);
  list-style: none;
  margin: 0;
  padding: 0;
}

.c-header__link {
  align-items: center;
  border-radius: var(--rd-control);
  color: inherit;
  display: inline-flex;
  min-height: 44px;
  padding-inline: var(--sp-12);
  text-decoration: none;
}

.c-header__link:hover {
  background: var(--cl-gray-100);
}

.c-header--dark .c-header__link:hover {
  background: var(--cl-gray-800);
}

.c-header__link[aria-current="page"] {
  box-shadow: inset 0 -3px 0 var(--cl-focus-ring);
  font-weight: 700;
}

.c-header__link:focus-visible,
.c-header__logo:focus-visible,
.c-header__icon-button:focus-visible,
.c-header__action:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

.c-header__actions {
  align-items: center;
  display: flex;
  flex: none;
  gap: var(--sp-8);
  margin-inline-start: auto;
}

.c-header__nav + .c-header__actions {
  margin-inline-start: 0;
}

.c-header__icon-button {
  align-items: center;
  background: transparent;
  border: 0;
  border-radius: var(--rd-control);
  color: inherit;
  cursor: pointer;
  display: inline-flex;
  height: 44px;
  justify-content: center;
  width: 44px;
}

.c-header__action {
  align-items: center;
  background: var(--cl-focus-ring);
  border-radius: var(--rd-control);
  color: var(--cl-text-inverse);
  display: inline-flex;
  font-weight: 700;
  min-height: 44px;
  padding-inline: var(--sp-16);
  text-decoration: none;
}

.c-header__menu-button {
  display: none;
}

@media (max-width: 767px) {
  .c-header__inner {
    gap: var(--sp-12);
    min-height: 56px;
    padding-inline: var(--sp-16);
  }

  .c-header__nav {
    display: none;
  }

  .c-header__nav--open {
    border-top: 1px solid var(--cl-border-default);
    display: block;
    padding: var(--sp-8) var(--sp-16) var(--sp-16);
  }

  .c-header__list {
    align-items: stretch;
    flex-direction: column;
  }

  .c-header__menu-button {
    display: inline-flex;
  }
}`;

const componentDescription = [
  "サイト名と主要な移動先を、画面の上部に示すための部品です。",
  "どのページでも同じ位置に置き、現在地が分かる形にします。",
  "",
  "サイト名は左に置き、移動先と操作は右にまとめます。",
  "現在地は色だけでなく、太さと下線でも示します。",
  "押せる範囲は44px以上にします。",
  "",
  "狭い画面では移動先をメニューボタンの下にまとめます。",
  "開閉の状態はaria-expandedで示します。",
  "追従させる場合は、本文を隠さない高さにします。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白は、Foundationsのトークンを参照します。",
].join("\n");

const navItems = [
  { label: "ホーム", href: "/", current: true },
  { label: "サービス", href: "/services", current: false },
  { label: "料金", href: "/pricing", current: false },
  { label: "お問い合わせ", href: "/contact", current: false },
];

const Header = ({
  variant = "light",
  siteName = "zatty",
  showNav = true,
  showSearch = true,
  showAction = true,
  sticky = false,
  mobile = false,
}) => {
  const [open, setOpen] = useState(false);
  const dark = variant === "dark";
  const foreground = dark ? "#ffffff" : "#333333";
  const mutedHover = dark ? "#333333" : "#eeeeee";

  const linkStyle = (current) => ({
    alignItems: "center",
    borderRadius: "8px",
    boxShadow: current ? "inset 0 -3px 0 #227fb4" : "none",
    color: foreground,
    display: "flex",
    fontWeight: current ? 700 : 400,
    minHeight: "44px",
    padding: "0 12px",
    textDecoration: "none",
  });

  const nav = showNav ? (
    <nav
      aria-label="主要な移動先"
      style={{
        borderTop: mobile && open ? `1px solid ${dark ? "#444444" : "#dddddd"}` : "none",
        display: mobile && !open ? "none" : "block",
        marginLeft: mobile ? 0 : "auto",
        padding: mobile && open ? "8px 16px 16px" : 0,
      }}
    >
      <ul
        style={{
          alignItems: mobile ? "stretch" : "center",
          display: "flex",
          flexDirection: mobile ? "column" : "row",
          gap: "8px",
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        {navItems.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              aria-current={item.current ? "page" : undefined}
              onClick={(event) => event.preventDefault()}
              onMouseEnter={(event) => {
                event.currentTarget.style.background = mutedHover;
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.background = "transparent";
              }}
              style={linkStyle(item.current)}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  ) : null;

  return (
    <header
      style={{
        background: dark ? "#111111" : "#ffffff",
        borderBottom: `1px solid ${dark ? "#444444" : "#dddddd"}`,
        boxSizing: "border-box",
        color: foreground,
        fontFamily: sansFamily,
        position: sticky ? "sticky" : "static",
        top: sticky ? 0 : undefined,
        width: mobile ? "360px" : "min(960px, 92vw)",
        zIndex: sticky ? 200 : undefined,
      }}
    >
      <div
        style={{
          alignItems: "center",
          boxSizing: "border-box",
          display: "flex",
          gap: mobile ? "12px" : "24px",
          minHeight: mobile ? "56px" : "64px",
          padding: mobile ? "0 16px" : "0 24px",
        }}
      >
        <a
          href="/"
          onClick={(event) => event.preventDefault()}
          style={{
            color: foreground,
            flex: "none",
            fontSize: "20px",
            fontWeight: 700,
            lineHeight: 1.5,
            textDecoration: "none",
          }}
        >
          {siteName}
        </a>
        {!mobile ? nav : null}
        <div
          style={{
            alignItems: "center",
            display: "flex",
            flex: "none",
            gap: "8px",
            marginLeft: "auto",
          }}
        >
          {showSearch ? (
            <button
              type="button"
              aria-label="検索"
              style={{
                alignItems: "center",
                background: "transparent",
                border: 0,
                borderRadius: "8px",
                color: foreground,
                cursor: "pointer",
                display: "inline-flex",
                height: "44px",
                justifyContent: "center",
                width: "44px",
              }}
            >
              <Search aria-hidden="true" size={20} strokeWidth={2} />
            </button>
          ) : null}
          {showAction && !mobile ? (
            <a
              href="/signup"
              onClick={(event) => event.preventDefault()}
              style={{
                alignItems: "center",
                background: "#227fb4",
                borderRadius: "8px",
                color: "#ffffff",
                display: "inline-flex",
                fontWeight: 700,
                minHeight: "44px",
                padding: "0 16px",
                textDecoration: "none",
              }}
            >
              始める
            </a>
          ) : null}
          {mobile && showNav ? (
            <button
              type="button"
              aria-label={open ? "メニューを閉じる" : "メニューを開く"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              style={{
                alignItems: "center",
                background: "transparent",
                border: 0,
                borderRadius: "8px",
                color: foreground,
                cursor: "pointer",
                display: "inline-flex",
                height: "44px",
                justifyContent: "center",
                width: "44px",
              }}
            >
              {open ? (
                <X aria-hidden="true" size={24} strokeWidth={2} />
              ) : (
                <Menu aria-hidden="true" size={24} strokeWidth={2} />
              )}
            </button>
          ) : null}
        </div>
      </div>
      {mobile ? nav : null}
    </header>
  );
};

const headerCode = ({
  variant = "light",
  siteName = "zatty",
  showNav = true,
  showSearch = true,
  showAction = true,
  sticky = false,
  mobile = false,
} = {}) =>
  [
    "<Header",
    `  variant=${JSON.stringify(variant)}`,
    `  siteName=${JSON.stringify(siteName)}`,
    `  showNav={${showNav}}`,
    `  showSearch={${showSearch}}`,
    `  showAction={${showAction}}`,
    `  sticky={${sticky}}`,
    `  mobile={${mobile}}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
  justifyItems: "start",
};

const meta = {
  title: "Components/Header",
  component: Header,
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
      options: ["light", "dark"],
      description: "明るい面か暗い面かです。",
    },
    siteName: {
      control: "text",
      description: "左に置くサイト名です。",
    },
    showNav: {
      control: "boolean",
      description: "主要な移動先を表示します。",
    },
    showSearch: {
      control: "boolean",
      description: "検索ボタンを表示します。",
    },
    showAction: {
      control: "boolean",
      description: "右端の主要な操作を表示します。",
    },
    sticky: {
      control: "boolean",
      description: "スクロールしても上部に残します。",
    },
    mobile: {
      control: "boolean",
      description: "狭い画面の形で表示します。",
    },
  },
  args: {
    variant: "light",
    siteName: "zatty",
    showNav: true,
    showSearch: true,
    showAction: true,
    sticky: false,
    mobile: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで色とサイト名と表示する要素を切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => headerCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Header />
      <Header variant="dark" />
      <Header showNav={false} showSearch={false} showAction={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "基本は明るい面に置きます。\n暗い面では文字と境界線を明るくします。\n移動先が少ない画面では、サイト名だけでも使えます。",
      },
      source: {
        code: [
          headerCode(),
          headerCode({ variant: "dark" }),
          headerCode({ showNav: false, showSearch: false, showAction: false }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Mobile = {
  render: () => (
    <div style={sectionStyle}>
      <Header mobile />
      <Header mobile variant="dark" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "狭い画面では移動先をメニューボタンの下にまとめます。\nボタンを押すと移動先が開きます。\n開閉の状態はaria-expandedで示します。",
      },
      source: {
        code: [headerCode({ mobile: true }), headerCode({ mobile: true, variant: "dark" })].join(
          "\n\n",
        ),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div style={sectionStyle}>
      <Header sticky />
      <Header siteName="デザイン室" showSearch={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "長いページでは上部に追従させると、移動先へ戻りやすくなります。\n追従させる場合は、本文の見出しを隠さない高さにします。\n検索が不要なサイトでは、検索ボタンを置きません。",
      },
      source: {
        code: [
          headerCode({ sticky: true }),
          headerCode({ siteName: "デザイン室", showSearch: false }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
