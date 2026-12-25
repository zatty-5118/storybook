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
import {
  Home,
  Search,
  Menu,
  X,
  Check,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  User,
  Settings,
  Mail,
  Calendar,
  Clock,
  Heart,
  Star,
  Trash2,
  Pencil,
  Download,
  Upload,
  Info,
} from "lucide-react";

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-icon {
  color: currentColor;
  flex: none;
  height: var(--ic-24);
  width: var(--ic-24);
}

.c-icon--16 {
  height: var(--ic-16);
  width: var(--ic-16);
}

.c-icon--20 {
  height: var(--ic-20);
  width: var(--ic-20);
}

.c-icon--32 {
  height: var(--ic-32);
  width: var(--ic-32);
}

.c-icon-button {
  align-items: center;
  background: transparent;
  border: 0;
  border-radius: var(--rd-control);
  color: var(--cl-text-primary);
  cursor: pointer;
  display: inline-flex;
  height: 44px;
  justify-content: center;
  padding: 0;
  width: 44px;
}

.c-icon-button:hover {
  background: var(--cl-gray-50);
}

.c-icon-button:focus-visible {
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 2px;
}`;

const componentDescription = [
  "意味や操作を、絵柄で補助するための部品です。",
  "絵柄はLucide（lucide-react）を使います。",
  "アイコンだけでは意味を伝えず、文言や読み上げ用の名前を必ず添えます。",
  "",
  "大きさは16、20、24、32pxの4段階で、標準は24pxです。",
  "線の太さは1.5と2の2段階で、標準は2です。",
  "色はcurrentColorで、周りの文字色を引き継ぎます。",
  "",
  "装飾のアイコンは読み上げの対象から外します。",
  "アイコンだけのボタンでは、ボタンに読み上げ用の名前を付けます。",
  "押せる範囲は44px四方以上にします。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "大きさはFoundationsのトークンを参照します。",
].join("\n");

const iconComponents = {
  home: Home,
  search: Search,
  menu: Menu,
  close: X,
  check: Check,
  plus: Plus,
  minus: Minus,
  "arrow-right": ArrowRight,
  "arrow-left": ArrowLeft,
  "chevron-down": ChevronDown,
  "chevron-right": ChevronRight,
  external: ExternalLink,
  user: User,
  settings: Settings,
  mail: Mail,
  calendar: Calendar,
  clock: Clock,
  heart: Heart,
  star: Star,
  trash: Trash2,
  edit: Pencil,
  download: Download,
  upload: Upload,
  info: Info,
};

const iconNames = Object.keys(iconComponents);

const Icon = ({ name = "home", size = 24, stroke = 2 }) => {
  const LucideIcon = iconComponents[name] ?? Home;
  return (
    <LucideIcon
      aria-hidden="true"
      focusable="false"
      size={size}
      strokeWidth={stroke}
      style={{ flex: "none" }}
    />
  );
};

const iconComponentNames = {
  home: "Home",
  search: "Search",
  menu: "Menu",
  close: "X",
  check: "Check",
  plus: "Plus",
  minus: "Minus",
  "arrow-right": "ArrowRight",
  "arrow-left": "ArrowLeft",
  "chevron-down": "ChevronDown",
  "chevron-right": "ChevronRight",
  external: "ExternalLink",
  user: "User",
  settings: "Settings",
  mail: "Mail",
  calendar: "Calendar",
  clock: "Clock",
  heart: "Heart",
  star: "Star",
  trash: "Trash2",
  edit: "Pencil",
  download: "Download",
  upload: "Upload",
  info: "Info",
};

const iconCode = ({ name = "home", size = 24, stroke = 2 } = {}) =>
  `<${iconComponentNames[name] ?? "Home"} size={${size}} strokeWidth={${stroke}} aria-hidden="true" />`;

const galleryStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "16px",
  gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))",
};

const cellStyle = {
  alignItems: "center",
  border: "1px solid #dddddd",
  borderRadius: "12px",
  color: "#333333",
  display: "grid",
  gap: "8px",
  justifyItems: "center",
  padding: "16px 8px",
};

const nameStyle = {
  color: "#666666",
  fontSize: "12px",
  lineHeight: 1.5,
};

const rowStyle = {
  alignItems: "center",
  color: "#333333",
  display: "flex",
  flexWrap: "wrap",
  fontFamily: sansFamily,
  gap: "24px",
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

const textStyle = {
  alignItems: "center",
  color: "#333333",
  display: "inline-flex",
  fontFamily: sansFamily,
  fontSize: "16px",
  gap: "8px",
  lineHeight: 1.7,
  margin: 0,
};

const iconButtonStyle = {
  alignItems: "center",
  background: "transparent",
  border: "1px dashed #999999",
  borderRadius: "8px",
  color: "#333333",
  cursor: "pointer",
  display: "inline-flex",
  height: "44px",
  justifyContent: "center",
  padding: 0,
  width: "44px",
};

const meta = {
  title: "Components/Icon",
  component: Icon,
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
    name: {
      control: "select",
      options: iconNames,
      description: "アイコンの名前です。",
    },
    size: {
      control: "radio",
      options: [16, 20, 24, 32],
      description: "アイコンの大きさです。標準は24pxです。",
    },
    stroke: {
      control: "radio",
      options: [1.5, 2],
      description: "線の太さです。標準は2です。",
    },
  },
  args: {
    name: "home",
    size: 24,
    stroke: 2,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで名前と大きさと線の太さを切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => iconCode(storyContext.args),
      },
    },
  },
};

export const Gallery = {
  render: () => (
    <div style={galleryStyle}>
      {iconNames.map((name) => (
        <div key={name} style={cellStyle}>
          <Icon name={name} size={24} stroke={2} />
          <span style={nameStyle}>{name}</span>
        </div>
      ))}
    </div>
  ),
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          "共通で使うアイコンの集合です。\n絵柄を増やす時は、線の太さと角の丸みを揃えます。\n名前は意味が分かる英語の単語にします。",
      },
      source: {
        code: iconNames.map((name) => iconCode({ name })).join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Sizes = {
  render: () => (
    <div style={rowStyle}>
      {[16, 20, 24, 32].map((size) => (
        <span
          key={size}
          style={{ alignItems: "center", display: "grid", gap: "8px", justifyItems: "center" }}
        >
          <Icon name="search" size={size} stroke={2} />
          <span style={nameStyle}>{size}px</span>
        </span>
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "標準は24pxです。\n文字に添える場合は、文字の大きさに近い段階を選びます。\n段階にない大きさは作りません。",
      },
      source: {
        code: [16, 20, 24, 32]
          .map((size) => iconCode({ name: "search", size }))
          .join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Stroke = {
  render: () => (
    <div style={rowStyle}>
      {[1.5, 2].map((stroke) => (
        <span
          key={stroke}
          style={{ alignItems: "center", display: "grid", gap: "8px", justifyItems: "center" }}
        >
          <Icon name="settings" size={32} stroke={stroke} />
          <span style={nameStyle}>{stroke}</span>
        </span>
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "標準は2です。\n大きいアイコンや、主張を弱めたい場合に1.5を使います。\n同じ画面の中で太さを混ぜません。",
      },
      source: {
        code: [1.5, 2]
          .map((stroke) => iconCode({ name: "settings", size: 32, stroke }))
          .join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div style={sectionStyle}>
      <div>
        <p style={captionStyle}>文字に添える場合は、文字の中央に合わせます。</p>
        <p style={{ ...textStyle, marginTop: "8px" }}>
          <Icon name="calendar" size={20} stroke={2} />
          2026年12月25日
        </p>
      </div>
      <div>
        <p style={captionStyle}>
          アイコンだけのボタンは、押せる範囲を44px四方以上にします。
        </p>
        <div style={{ ...rowStyle, marginTop: "8px" }}>
          <button type="button" aria-label="検索" style={iconButtonStyle}>
            <Icon name="search" size={24} stroke={2} />
          </button>
          <button type="button" aria-label="設定" style={iconButtonStyle}>
            <Icon name="settings" size={24} stroke={2} />
          </button>
          <button type="button" aria-label="閉じる" style={iconButtonStyle}>
            <Icon name="close" size={24} stroke={2} />
          </button>
        </div>
      </div>
      <div>
        <p style={captionStyle}>色は周りの文字色を引き継ぎます。</p>
        <div style={{ ...rowStyle, marginTop: "8px" }}>
          <span style={{ ...textStyle, color: "#197a4b" }}>
            <Icon name="check" size={20} stroke={2} />
            完了しました
          </span>
          <span style={{ ...textStyle, color: "#ce0000" }}>
            <Icon name="info" size={20} stroke={2} />
            確認してください
          </span>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "アイコンだけでは意味を伝えず、文言や読み上げ用の名前を添えます。\n装飾のアイコンは読み上げの対象から外します。\n意味を持つアイコンは、背景に対して3:1以上のコントラストを保ちます。",
      },
      source: {
        code: [
          iconCode({ name: "calendar", size: 20 }),
          "",
          '<button type="button" aria-label="検索" className="c-icon-button">',
          `  ${iconCode({ name: "search" })}`,
          "</button>",
          "",
          iconCode({ name: "check", size: 20 }),
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
