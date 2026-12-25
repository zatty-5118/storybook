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
import { Globe, Mail, Rss } from "lucide-react";

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-footer {
  background: var(--cl-white-50);
  border-top: 1px solid var(--cl-border-default);
  box-sizing: border-box;
  color: var(--cl-text-primary);
  width: 100%;
}

.c-footer--dark {
  background: var(--cl-gray-900);
  border-top-color: var(--cl-gray-700);
  color: var(--cl-text-inverse);
}

.c-footer__inner {
  box-sizing: border-box;
  display: grid;
  gap: var(--sp-32);
  margin-inline: auto;
  max-width: var(--gr-content);
  padding: var(--sp-48) var(--sp-24) var(--sp-24);
}

.c-footer__main {
  align-items: start;
  display: grid;
  gap: var(--sp-32);
  grid-template-columns: minmax(0, 1fr) auto;
}

.c-footer__logo {
  color: inherit;
  display: inline-flex;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.5;
  min-height: 44px;
  text-decoration: none;
}

.c-footer__description {
  color: var(--cl-text-secondary);
  line-height: 1.7;
  margin: var(--sp-8) 0 0;
  max-width: 36em;
}

.c-footer--dark .c-footer__description,
.c-footer--dark .c-footer__copyright {
  color: var(--cl-gray-300);
}

.c-footer__nav {
  display: grid;
  gap: var(--sp-24);
  grid-template-columns: repeat(2, minmax(128px, auto));
}

.c-footer__heading {
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
  margin: 0 0 var(--sp-8);
}

.c-footer__list {
  display: grid;
  gap: var(--sp-4);
  list-style: none;
  margin: 0;
  padding: 0;
}

.c-footer__link {
  align-items: center;
  border-radius: var(--rd-control);
  color: inherit;
  display: inline-flex;
  min-height: 44px;
  padding-inline: var(--sp-8);
  text-decoration: none;
}

.c-footer__link:hover {
  background: var(--cl-gray-100);
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.c-footer--dark .c-footer__link:hover {
  background: var(--cl-gray-800);
}

.c-footer__bottom {
  align-items: center;
  border-top: 1px solid var(--cl-border-default);
  display: flex;
  gap: var(--sp-16);
  justify-content: space-between;
  padding-top: var(--sp-16);
}

.c-footer--dark .c-footer__bottom {
  border-top-color: var(--cl-gray-700);
}

.c-footer__copyright {
  color: var(--cl-text-secondary);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.c-footer__legal {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: var(--sp-4);
  list-style: none;
  margin: 0;
  padding: 0;
}

.c-footer__social {
  align-items: center;
  display: flex;
  gap: var(--sp-8);
  list-style: none;
  margin: var(--sp-16) 0 0;
  padding: 0;
}

.c-footer__icon-link {
  align-items: center;
  border: 1px solid var(--cl-border-default);
  border-radius: var(--rd-pill);
  color: inherit;
  display: inline-flex;
  height: 44px;
  justify-content: center;
  width: 44px;
}

.c-footer--dark .c-footer__icon-link {
  border-color: var(--cl-gray-700);
}

.c-footer__logo:focus-visible,
.c-footer__link:focus-visible,
.c-footer__icon-link:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}

@media (max-width: 767px) {
  .c-footer__inner {
    gap: var(--sp-24);
    padding: var(--sp-32) var(--sp-16) var(--sp-16);
  }

  .c-footer__main {
    grid-template-columns: 1fr;
  }

  .c-footer__nav {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .c-footer__bottom {
    align-items: start;
    flex-direction: column;
  }
}`;

const componentDescription = [
  "サイト名と補助的な移動先を、画面の下部に示すための部品です。",
  "本文を読み終えた後に、次の移動先や連絡先へ進める形にします。",
  "",
  "サイト名と説明は左に置き、移動先はまとまりごとに並べます。",
  "規約や著作権表示は、最下部に分けて置きます。",
  "押せる範囲は44px以上にします。",
  "",
  "狭い画面では、説明と移動先を縦に並べます。",
  "外部へのリンクは、行き先が分かる名前を付けます。",
  "本文の主役を邪魔しないよう、色と余白は抑えます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白は、Foundationsのトークンを参照します。",
].join("\n");

const navGroups = [
  {
    heading: "サイト",
    items: [
      { label: "ホーム", href: "/" },
      { label: "サービス", href: "/services" },
      { label: "料金", href: "/pricing" },
    ],
  },
  {
    heading: "サポート",
    items: [
      { label: "よくある質問", href: "/faq" },
      { label: "お問い合わせ", href: "/contact" },
      { label: "運営会社", href: "/company" },
    ],
  },
];

const legalItems = [
  { label: "プライバシーポリシー", href: "/privacy" },
  { label: "利用規約", href: "/terms" },
];

const socialItems = [
  { label: "公式サイト", href: "https://example.com", icon: <Globe aria-hidden="true" size={20} strokeWidth={2} /> },
  { label: "メール", href: "mailto:hello@example.com", icon: <Mail aria-hidden="true" size={20} strokeWidth={2} /> },
  { label: "更新情報", href: "/feed", icon: <Rss aria-hidden="true" size={20} strokeWidth={2} /> },
];

const Footer = ({
  variant = "light",
  siteName = "zatty",
  description = "デザインと実装の基準をまとめた、zatty Design Systemです。",
  copyright = "© 2026 zatty",
  showNav = true,
  showSocial = true,
  showLegal = true,
  mobile = false,
}) => {
  const dark = variant === "dark";
  const foreground = dark ? "#ffffff" : "#333333";
  const secondary = dark ? "#cccccc" : "#666666";
  const border = dark ? "#444444" : "#dddddd";
  const mutedHover = dark ? "#333333" : "#eeeeee";

  const linkStyle = {
    alignItems: "center",
    borderRadius: "8px",
    color: foreground,
    display: "inline-flex",
    minHeight: "44px",
    padding: "0 8px",
    textDecoration: "none",
  };

  const handleHover = (event) => {
    event.currentTarget.style.background = mutedHover;
    event.currentTarget.style.textDecoration = "underline";
  };

  const clearHover = (event) => {
    event.currentTarget.style.background = "transparent";
    event.currentTarget.style.textDecoration = "none";
  };

  return (
    <footer
      style={{
        background: dark ? "#111111" : "#ffffff",
        borderTop: `1px solid ${border}`,
        boxSizing: "border-box",
        color: foreground,
        fontFamily: sansFamily,
        width: mobile ? "360px" : "min(960px, 92vw)",
      }}
    >
      <div
        style={{
          boxSizing: "border-box",
          display: "grid",
          gap: mobile ? "24px" : "32px",
          padding: mobile ? "32px 16px 16px" : "48px 24px 24px",
        }}
      >
        <div
          style={{
            alignItems: "start",
            display: "grid",
            gap: "32px",
            gridTemplateColumns: mobile || !showNav ? "1fr" : "minmax(0, 1fr) auto",
          }}
        >
          <div>
            <a
              href="/"
              onClick={(event) => event.preventDefault()}
              style={{
                alignItems: "center",
                color: foreground,
                display: "inline-flex",
                fontSize: "20px",
                fontWeight: 700,
                lineHeight: 1.5,
                minHeight: "44px",
                textDecoration: "none",
              }}
            >
              {siteName}
            </a>
            {description ? (
              <p
                style={{
                  color: secondary,
                  lineHeight: 1.7,
                  margin: "8px 0 0",
                  maxWidth: "36em",
                }}
              >
                {description}
              </p>
            ) : null}
            {showSocial ? (
              <ul
                aria-label="外部リンク"
                style={{
                  alignItems: "center",
                  display: "flex",
                  gap: "8px",
                  listStyle: "none",
                  margin: "16px 0 0",
                  padding: 0,
                }}
              >
                {socialItems.map(({ label, href, icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      onClick={(event) => event.preventDefault()}
                      style={{
                        alignItems: "center",
                        border: `1px solid ${border}`,
                        borderRadius: "9999px",
                        boxSizing: "border-box",
                        color: foreground,
                        display: "inline-flex",
                        height: "44px",
                        justifyContent: "center",
                        width: "44px",
                      }}
                    >
                      {icon}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {showNav ? (
            <nav
              aria-label="補助的な移動先"
              style={{
                display: "grid",
                gap: "24px",
                gridTemplateColumns: mobile
                  ? "repeat(2, minmax(0, 1fr))"
                  : "repeat(2, minmax(128px, auto))",
              }}
            >
              {navGroups.map((group) => (
                <div key={group.heading}>
                  <h2
                    style={{
                      fontSize: "14px",
                      fontWeight: 700,
                      lineHeight: 1.5,
                      margin: "0 0 8px",
                    }}
                  >
                    {group.heading}
                  </h2>
                  <ul
                    style={{
                      display: "grid",
                      gap: "4px",
                      listStyle: "none",
                      margin: 0,
                      padding: 0,
                    }}
                  >
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          onClick={(event) => event.preventDefault()}
                          onMouseEnter={handleHover}
                          onMouseLeave={clearHover}
                          style={linkStyle}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          ) : null}
        </div>

        <div
          style={{
            alignItems: mobile ? "start" : "center",
            borderTop: `1px solid ${border}`,
            display: "flex",
            flexDirection: mobile ? "column" : "row",
            gap: "16px",
            justifyContent: "space-between",
            paddingTop: "16px",
          }}
        >
          <p
            style={{
              color: secondary,
              fontSize: "14px",
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            {copyright}
          </p>
          {showLegal ? (
            <ul
              aria-label="規約"
              style={{
                alignItems: "center",
                display: "flex",
                flexWrap: "wrap",
                gap: "4px",
                listStyle: "none",
                margin: 0,
                padding: 0,
              }}
            >
              {legalItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(event) => event.preventDefault()}
                    onMouseEnter={handleHover}
                    onMouseLeave={clearHover}
                    style={{ ...linkStyle, fontSize: "14px" }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </footer>
  );
};

const footerCode = ({
  variant = "light",
  siteName = "zatty",
  description = "デザインと実装の基準をまとめた、zatty Design Systemです。",
  copyright = "© 2026 zatty",
  showNav = true,
  showSocial = true,
  showLegal = true,
  mobile = false,
} = {}) =>
  [
    "<Footer",
    `  variant=${JSON.stringify(variant)}`,
    `  siteName=${JSON.stringify(siteName)}`,
    `  description=${JSON.stringify(description)}`,
    `  copyright=${JSON.stringify(copyright)}`,
    `  showNav={${showNav}}`,
    `  showSocial={${showSocial}}`,
    `  showLegal={${showLegal}}`,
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
  title: "Components/Footer",
  component: Footer,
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
    description: {
      control: "text",
      description: "サイト名の下に置く短い説明です。",
    },
    copyright: {
      control: "text",
      description: "最下部に置く著作権表示です。",
    },
    showNav: {
      control: "boolean",
      description: "補助的な移動先を表示します。",
    },
    showSocial: {
      control: "boolean",
      description: "外部リンクを表示します。",
    },
    showLegal: {
      control: "boolean",
      description: "規約へのリンクを表示します。",
    },
    mobile: {
      control: "boolean",
      description: "狭い画面の形で表示します。",
    },
  },
  args: {
    variant: "light",
    siteName: "zatty",
    description: "デザインと実装の基準をまとめた、zatty Design Systemです。",
    copyright: "© 2026 zatty",
    showNav: true,
    showSocial: true,
    showLegal: true,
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
        transform: (_code, storyContext) => footerCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Footer />
      <Footer variant="dark" />
      <Footer showNav={false} showSocial={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "基本は明るい面に置きます。\n暗い面では文字と境界線を明るくします。\n移動先が少ない画面では、サイト名と規約だけでも使えます。",
      },
      source: {
        code: [
          footerCode(),
          footerCode({ variant: "dark" }),
          footerCode({ showNav: false, showSocial: false }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Mobile = {
  render: () => (
    <div style={sectionStyle}>
      <Footer mobile />
      <Footer mobile variant="dark" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "狭い画面では、説明と移動先を縦に並べます。\n移動先のまとまりは2列にし、文字が窮屈にならない幅を保ちます。\n規約は著作権表示の下に置きます。",
      },
      source: {
        code: [footerCode({ mobile: true }), footerCode({ mobile: true, variant: "dark" })].join(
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
      <Footer
        siteName="デザイン室"
        description="小さなチームのための、デザインと実装の記録です。"
        copyright="© 2026 デザイン室"
        showSocial={false}
      />
      <Footer description="" showNav={false} showLegal={false} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "外部リンクが不要なサイトでは、アイコンを置きません。\n短いページでは、説明や移動先を省いて小さくできます。\n著作権表示は、サイト名と年を分かる形にします。",
      },
      source: {
        code: [
          footerCode({
            siteName: "デザイン室",
            description: "小さなチームのための、デザインと実装の記録です。",
            copyright: "© 2026 デザイン室",
            showSocial: false,
          }),
          footerCode({ description: "", showNav: false, showLegal: false }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
