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
import { Button } from "../Button/Button.jsx";
import { Icon } from "./Icon.jsx";
import styles from "./Icon.module.css";
import cssSource from "./Icon.module.css?raw";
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

const iconNames = [
  "home",
  "search",
  "menu",
  "close",
  "check",
  "plus",
  "minus",
  "arrow-right",
  "arrow-left",
  "chevron-down",
  "chevron-right",
  "external",
  "user",
  "settings",
  "mail",
  "calendar",
  "clock",
  "heart",
  "star",
  "trash",
  "edit",
  "download",
  "upload",
  "info",
];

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
          <Source code={cssSource} language="css" />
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
    <div className={styles["c-icon-demo__gallery"]}>
      {iconNames.map((name) => (
        <div key={name} className={styles["c-icon-demo__cell"]}>
          <Icon name={name} size={24} stroke={2} />
          <span className={styles["c-icon-demo__name"]}>{name}</span>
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
    <div className={styles["c-icon-demo__row"]}>
      {[16, 20, 24, 32].map((size) => (
        <span
          key={size}
          className={styles["c-icon-demo__extra-1"]}
        >
          <Icon name="search" size={size} stroke={2} />
          <span className={styles["c-icon-demo__name"]}>{size}px</span>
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
    <div className={styles["c-icon-demo__row"]}>
      {[1.5, 2].map((stroke) => (
        <span
          key={stroke}
          className={styles["c-icon-demo__extra-2"]}
        >
          <Icon name="settings" size={32} stroke={stroke} />
          <span className={styles["c-icon-demo__name"]}>{stroke}</span>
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
    <div className={styles["c-icon-demo__section"]}>
      <div>
        <p className={styles["c-icon-demo__caption"]}>文字に添える場合は、文字の中央に合わせます。</p>
        <p className={styles["c-icon-demo__text"] + " " + styles["c-icon-demo__extra-3"]}>
          <Icon name="calendar" size={20} stroke={2} />
          2026年12月25日
        </p>
      </div>
      <div>
        <p className={styles["c-icon-demo__caption"]}>
          アイコンだけのボタンは、押せる範囲を44px四方以上にします。
        </p>
        <div className={styles["c-icon-demo__row"] + " " + styles["c-icon-demo__extra-4"]}>
          <Button
            variant="outline"
            size="sm"
            iconOnly
            ariaLabel="検索"
            icon={<Icon name="search" size={24} stroke={2} />}
          />
          <Button
            variant="outline"
            size="sm"
            iconOnly
            ariaLabel="設定"
            icon={<Icon name="settings" size={24} stroke={2} />}
          />
          <Button
            variant="outline"
            size="sm"
            iconOnly
            ariaLabel="閉じる"
            icon={<Icon name="close" size={24} stroke={2} />}
          />
        </div>
      </div>
      <div>
        <p className={styles["c-icon-demo__caption"]}>色は周りの文字色を引き継ぎます。</p>
        <div className={styles["c-icon-demo__row"] + " " + styles["c-icon-demo__extra-5"]}>
          <span className={styles["c-icon-demo__text"] + " " + styles["c-icon-demo__extra-6"]}>
            <Icon name="check" size={20} stroke={2} />
            完了しました
          </span>
          <span className={styles["c-icon-demo__text"] + " " + styles["c-icon-demo__extra-7"]}>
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
          "<Button",
          '  variant="outline"',
          '  size="sm"',
          "  iconOnly={true}",
          '  ariaLabel="検索"',
          '  icon={<Icon name="search" size={24} stroke={2} />}',
          "/>",
          "",
          iconCode({ name: "check", size: 20 }),
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
