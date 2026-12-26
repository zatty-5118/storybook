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
import { Avatar } from "./Avatar.jsx";
import cssText from "./Avatar.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const sampleImage =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="#cfe3ef"/><circle cx="48" cy="38" r="17" fill="#8a5a3b"/><path d="M14 96c4-22 18-32 34-32s30 10 34 32z" fill="#1c6692"/><path d="M31 36c2-14 32-14 34 0-8-7-26-7-34 0z" fill="#333333"/></svg>',
  );

const componentDescription = [
  "人やアカウントを、小さな画像や頭文字で示すための部品です。",
  "名前の横や一覧の項目に添えて、誰のものかを分かりやすくします。",
  "",
  "画像がない場合は、名前の頭文字か人のアイコンで示します。",
  "画像の比率は保ち、中央を基準に切り取ります。",
  "状態は色の点で示し、読み上げでも状態が分かる形にします。",
  "",
  "基本は円形にし、組織やサービスの印には角丸や四角も使えます。",
  "同じ画面では、同じ役割に同じ大きさと形を使います。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白は、Foundationsのトークンを参照します。",
].join("\n");

const avatarCode = ({
  size = "md",
  shape = "circle",
  name = "山田 花子",
  src = "",
  status = "none",
  showIcon = false,
} = {}) =>
  [
    "<Avatar",
    `  size=${JSON.stringify(size)}`,
    `  shape=${JSON.stringify(shape)}`,
    `  name=${JSON.stringify(name)}`,
    `  src=${JSON.stringify(src)}`,
    `  status=${JSON.stringify(status)}`,
    `  showIcon={${showIcon}}`,
    "/>",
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
  gap: "16px",
  justifyItems: "start",
};

const profileStyle = {
  alignItems: "center",
  color: "#333333",
  display: "flex",
  fontSize: "16px",
  gap: "12px",
  lineHeight: 1.5,
};

const metaTextStyle = {
  color: "#666666",
  display: "block",
  fontSize: "14px",
};

const groupStyle = {
  display: "inline-flex",
  fontFamily: sansFamily,
};

const meta = {
  title: "Components/Avatar",
  component: Avatar,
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
    size: {
      control: "radio",
      options: ["sm", "md", "lg", "xl"],
      description: "一辺の大きさです。標準は40pxです。",
    },
    shape: {
      control: "radio",
      options: ["circle", "rounded", "square"],
      description: "外形です。基本は円形です。",
    },
    name: {
      control: "text",
      description: "人やアカウントの名前です。頭文字と読み上げに使います。",
    },
    src: {
      control: "text",
      description: "画像の場所です。空の場合は頭文字かアイコンで示します。",
    },
    status: {
      control: "select",
      options: ["none", "online", "away", "busy", "offline"],
      description: "右下の点で示す状態です。",
    },
    showIcon: {
      control: "boolean",
      description: "画像がない時に、頭文字ではなく人のアイコンを表示します。",
    },
  },
  args: {
    size: "md",
    shape: "circle",
    name: "山田 花子",
    src: "",
    status: "none",
    showIcon: false,
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで大きさと形と名前と状態を切り替えて確認します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => avatarCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={rowStyle}>
      <Avatar name="山田 花子" src={sampleImage} size="lg" />
      <Avatar name="山田 花子" size="lg" />
      <Avatar name="Hanako Yamada" size="lg" />
      <Avatar name="ゲスト" size="lg" showIcon />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "画像がある場合は画像を示します。\n画像がない場合は名前の頭文字を示します。\n名前も分からない場合は、人のアイコンで示します。",
      },
      source: {
        code: [
          avatarCode({ name: "山田 花子", src: "/images/hanako.jpg", size: "lg" }),
          avatarCode({ name: "山田 花子", size: "lg" }),
          avatarCode({ name: "Hanako Yamada", size: "lg" }),
          avatarCode({ name: "ゲスト", size: "lg", showIcon: true }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Sizes = {
  render: () => (
    <div style={sectionStyle}>
      <div style={rowStyle}>
        <Avatar size="sm" name="山田 花子" />
        <Avatar size="md" name="山田 花子" />
        <Avatar size="lg" name="山田 花子" />
        <Avatar size="xl" name="山田 花子" />
      </div>
      <div style={rowStyle}>
        <Avatar shape="circle" name="山田 花子" size="lg" />
        <Avatar shape="rounded" name="デザイン室" size="lg" />
        <Avatar shape="square" name="デザイン室" size="lg" />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "標準は40pxです。\n一覧の中では32px、見出しの横では48pxや64pxを使います。\n人は円形、組織やサービスの印は角丸や四角も使えます。",
      },
      source: {
        code: [
          avatarCode({ size: "sm", name: "山田 花子" }),
          avatarCode({ size: "md", name: "山田 花子" }),
          avatarCode({ size: "lg", name: "山田 花子" }),
          avatarCode({ size: "xl", name: "山田 花子" }),
          avatarCode({ shape: "rounded", name: "デザイン室", size: "lg" }),
          avatarCode({ shape: "square", name: "デザイン室", size: "lg" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Status = {
  render: () => (
    <div style={rowStyle}>
      <Avatar name="山田 花子" size="lg" status="online" />
      <Avatar name="佐藤 健" size="lg" status="away" />
      <Avatar name="鈴木 葵" size="lg" status="busy" />
      <Avatar name="高橋 蓮" size="lg" status="offline" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "状態は右下の点の色で示します。\nオンラインは緑、離席中は黄、取り込み中は赤、オフラインは灰色です。\n色だけに頼らず、読み上げでも状態が分かる形にします。",
      },
      source: {
        code: [
          avatarCode({ name: "山田 花子", size: "lg", status: "online" }),
          avatarCode({ name: "佐藤 健", size: "lg", status: "away" }),
          avatarCode({ name: "鈴木 葵", size: "lg", status: "busy" }),
          avatarCode({ name: "高橋 蓮", size: "lg", status: "offline" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div style={sectionStyle}>
      <div style={profileStyle}>
        <Avatar name="山田 花子" src={sampleImage} size="lg" status="online" />
        <span>
          山田 花子
          <span style={metaTextStyle}>フロントエンドエンジニア</span>
        </span>
      </div>
      <div style={profileStyle}>
        <span style={groupStyle}>
          {["山田 花子", "佐藤 健", "鈴木 葵", "高橋 蓮"].map((name, index) => (
            <span
              key={name}
              style={{
                border: "2px solid #ffffff",
                borderRadius: "9999px",
                display: "inline-flex",
                marginLeft: index === 0 ? 0 : "-8px",
              }}
            >
              <Avatar name={name} />
            </span>
          ))}
        </span>
        <span>4人が参加しています</span>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "名前の横に添える場合は、名前と役割を文字でも示します。\n複数人を並べる場合は少し重ね、白い縁で一人ずつを区別します。\n人数は文字でも示します。",
      },
      source: {
        code: [
          avatarCode({
            name: "山田 花子",
            src: "/images/hanako.jpg",
            size: "lg",
            status: "online",
          }),
          avatarCode({ name: "山田 花子" }),
          avatarCode({ name: "佐藤 健" }),
          avatarCode({ name: "鈴木 葵" }),
          avatarCode({ name: "高橋 蓮" }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
