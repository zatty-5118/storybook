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
import { EmptyState } from "./EmptyState.jsx";
import cssText from "./EmptyState.module.css?raw";

const sansFamily =
  '"Inter", "Noto Sans JP", "Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';

const componentDescription = [
  "表示する内容がまだない状態や、条件に合う内容が見つからない状態を示すための部品です。",
  "空白のままにせず、何が無いのかと、次に何ができるのかを文字で示します。",
  "",
  "最初から内容が無い場合は、内容を作る操作を主役として一番左に置きます。",
  "検索や絞り込みで見つからない場合は、条件を変える操作や条件を外す操作を示します。",
  "操作が要らない場合は、操作を置かずに状態だけを示します。",
  "",
  "アイコンは状態の手がかりとして添え、意味はtitleとdescriptionの文字でも示します。",
  "アイコン自体は読み上げの対象にしません。",
  "操作の文言は、押した結果が分かる動作の言葉にします。",
  "",
  "読み込み中はLoading、誤りや失敗はAlertを使い、内容が無い状態とは分けます。",
  "内容が無い理由が利用者の操作で変わる場合は、その方法をdescriptionに書きます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白は、Foundationsのトークンを参照します。",
].join("\n");

const emptyStateCode = ({
  title = "まだ項目がありません",
  description = "最初の項目を作成すると、ここに表示されます。",
  icon = "inbox",
  variant = "plain",
  size = "md",
  align = "center",
  showIcon = true,
  primaryLabel = "項目を作成する",
  primaryHref = "#",
  secondaryLabel = "",
  secondaryHref = "#",
} = {}) =>
  [
    "<EmptyState",
    `  title=${JSON.stringify(title)}`,
    `  description=${JSON.stringify(description)}`,
    `  icon=${JSON.stringify(icon)}`,
    `  variant=${JSON.stringify(variant)}`,
    `  size=${JSON.stringify(size)}`,
    `  align=${JSON.stringify(align)}`,
    `  showIcon={${showIcon}}`,
    `  primaryLabel=${JSON.stringify(primaryLabel)}`,
    `  primaryHref=${JSON.stringify(primaryHref)}`,
    `  secondaryLabel=${JSON.stringify(secondaryLabel)}`,
    `  secondaryHref=${JSON.stringify(secondaryHref)}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  alignItems: "center",
  display: "flex",
  flexDirection: "column",
  fontFamily: sansFamily,
  gap: "40px",
};

const meta = {
  title: "Components/Empty State",
  component: EmptyState,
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
    title: {
      control: "text",
      description: "何が無いのかを示す見出しです。",
    },
    description: {
      control: "text",
      description: "次に何ができるのかを示す補足です。空文字では表示しません。",
    },
    icon: {
      control: "select",
      options: ["inbox", "search", "file", "heart", "bell"],
      description: "状態の手がかりとして添えるアイコンです。",
    },
    variant: {
      control: "select",
      options: ["plain", "card"],
      description: "枠と面で囲むかどうかです。",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "アイコンと見出しと余白の大きさです。",
    },
    align: {
      control: "select",
      options: ["center", "left"],
      description: "文言と操作の寄せ方です。",
    },
    showIcon: {
      control: "boolean",
      description: "アイコンを表示するかどうかです。",
    },
    primaryLabel: {
      control: "text",
      description: "主役の操作の文言です。空文字では表示しません。",
    },
    primaryHref: {
      control: "text",
      description: "主役の操作の移動先です。",
    },
    secondaryLabel: {
      control: "text",
      description: "補助の操作の文言です。空文字では表示しません。",
    },
    secondaryHref: {
      control: "text",
      description: "補助の操作の移動先です。",
    },
  },
  args: {
    title: "まだ項目がありません",
    description: "最初の項目を作成すると、ここに表示されます。",
    icon: "inbox",
    variant: "plain",
    size: "md",
    align: "center",
    showIcon: true,
    primaryLabel: "項目を作成する",
    primaryHref: "#",
    secondaryLabel: "",
    secondaryHref: "#",
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで見出しと補足とアイコンと大きさを切り替えて確認します。\n主役の操作は一番左に置きます。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => emptyStateCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <EmptyState />
      <EmptyState
        title="お気に入りはまだありません"
        description="気になる項目をお気に入りに追加すると、ここからすぐに開けます。"
        icon="heart"
        variant="card"
        primaryLabel="項目を探す"
      />
      <EmptyState
        title="お知らせはありません"
        description="新しいお知らせが届くと、ここに表示されます。"
        icon="bell"
        size="sm"
        primaryLabel=""
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "画面の中心に置く場合は、枠なしで余白を取って示します。\n一覧やカードの中に置く場合は、枠と面で範囲を示します。\n操作が要らない場合は、状態だけを示します。",
      },
      source: {
        code: [
          emptyStateCode(),
          emptyStateCode({
            title: "お気に入りはまだありません",
            description:
              "気になる項目をお気に入りに追加すると、ここからすぐに開けます。",
            icon: "heart",
            variant: "card",
            primaryLabel: "項目を探す",
          }),
          emptyStateCode({
            title: "お知らせはありません",
            description: "新しいお知らせが届くと、ここに表示されます。",
            icon: "bell",
            size: "sm",
            primaryLabel: "",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div style={sectionStyle}>
      <EmptyState
        title="条件に合う項目が見つかりませんでした"
        description="言葉を変えるか、絞り込みの条件を外して探し直してください。"
        icon="search"
        primaryLabel="条件を外して表示する"
        secondaryLabel="検索に戻る"
      />
      <EmptyState
        title="ファイルはまだありません"
        description="ファイルを追加すると、ここに表示されます。"
        icon="file"
        size="lg"
        variant="card"
      />
      <EmptyState
        title="表示できる内容がありません"
        description=""
        showIcon={false}
        primaryLabel=""
        align="left"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "検索や絞り込みで見つからない場合は、条件を変える操作を示します。\n画面全体が空の場合は、大きい見た目で状態と次の操作を示します。\n狭い場所では、アイコンと補足を省いて短く示します。",
      },
      source: {
        code: [
          emptyStateCode({
            title: "条件に合う項目が見つかりませんでした",
            description:
              "言葉を変えるか、絞り込みの条件を外して探し直してください。",
            icon: "search",
            primaryLabel: "条件を外して表示する",
            secondaryLabel: "検索に戻る",
          }),
          emptyStateCode({
            title: "ファイルはまだありません",
            description: "ファイルを追加すると、ここに表示されます。",
            icon: "file",
            size: "lg",
            variant: "card",
          }),
          emptyStateCode({
            title: "表示できる内容がありません",
            description: "",
            showIcon: false,
            primaryLabel: "",
            align: "left",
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
      <EmptyState
        title="保存した下書きはありません"
        description="書きかけの内容を保存すると、ここから続きを書けます。"
        icon="file"
        primaryLabel="新しい記事を書く"
        secondaryLabel="記事を見る"
      />
      <EmptyState
        title="「旅行」に合う記事が見つかりませんでした"
        description="別の言葉で探すか、すべての記事から探してください。"
        icon="search"
        variant="card"
        primaryLabel="すべての記事を見る"
        secondaryLabel="検索に戻る"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "最初から内容が無い場合は、内容を作る操作を主役として一番左に置きます。\n検索で見つからない場合は、探した言葉と、条件を外す操作を示します。",
      },
      source: {
        code: [
          emptyStateCode({
            title: "保存した下書きはありません",
            description: "書きかけの内容を保存すると、ここから続きを書けます。",
            icon: "file",
            primaryLabel: "新しい記事を書く",
            secondaryLabel: "記事を見る",
          }),
          emptyStateCode({
            title: "「旅行」に合う記事が見つかりませんでした",
            description: "別の言葉で探すか、すべての記事から探してください。",
            icon: "search",
            variant: "card",
            primaryLabel: "すべての記事を見る",
            secondaryLabel: "検索に戻る",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
