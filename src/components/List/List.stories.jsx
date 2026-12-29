import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Avatar } from "../Avatar/Avatar.jsx";
import { Badge } from "../Badge/Badge.jsx";
import { List, ListItem, NoteList, NoteItem } from "./List.jsx";
import cssSource from "./List.module.css?raw";

const componentDescription = [
  "項目を1件ずつ並べる一覧です。",
  "",
  "お知らせや設定項目のように、1件ずつ読んで進むときに使います。",
  "",
  "行は下線で区切り、左に見出しと説明を置きます。注釈は小さく控えめに添えます。",
].join("\n");

const meta = {
  title: "Components/List",
  component: List,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: componentDescription,
      },
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Description />
          <Stories />
          <Heading>CSS</Heading>
          <Source code={cssSource} language="css" />
        </>
      ),
    },
  },
};

export default meta;

export const Default = {
  render: () => (
    <div className="sb-demo-section">
      <List>
        <ListItem title="お知らせ" description="新しい機能を追加しました。" />
        <ListItem title="メンテナンス" description="日曜日の深夜に実施します。" />
        <ListItem title="キャンペーン" description="今月末まで開催中です。" />
      </List>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "見出しと説明の基本形です。\n行は下線で区切ります。\n1件ずつ読む一覧に使います。",
      },
      source: {
        code: [
          "<List>",
          '  <ListItem title="お知らせ" description="新しい機能を追加しました。" />',
          '  <ListItem title="メンテナンス" description="日曜日の深夜に実施します。" />',
          '  <ListItem title="キャンペーン" description="今月末まで開催中です。" />',
          "</List>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};



export const WithIcon = {
  render: () => (
    <div className="sb-demo-section">
      <List>
        <ListItem icon="bell" title="通知" description="新しいお知らせがあります。" />
        <ListItem icon="calendar" title="予定" description="明日の10時から会議です。" />
        <ListItem icon="settings" title="設定" description="表示や通知を変更できます。" />
      </List>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "左にアイコンを置く形です。\n種類を見分けやすくします。\nアイコンは見出しに合わせます。",
      },
      source: {
        code: [
          "<List>",
          '  <ListItem icon="bell" title="通知" description="新しいお知らせがあります。" />',
          '  <ListItem icon="calendar" title="予定" description="明日の10時から会議です。" />',
          '  <ListItem icon="settings" title="設定" description="表示や通知を変更できます。" />',
          "</List>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const WithAvatar = {
  render: () => (
    <div className="sb-demo-section">
      <List>
        <ListItem
          leading={<Avatar name="山田" />}
          title="山田"
          description="資料を共有しました。"
          trailing={<Badge label="新着" variant="error" />}
        />
        <ListItem
          leading={<Avatar name="佐藤" color="green" />}
          title="佐藤"
          description="明日の予定を確認しました。"
          trailing="昨日"
        />
        <ListItem
          leading={<Avatar name="鈴木" color="amber" />}
          title="鈴木"
          description="ありがとうございました。"
          trailing="月曜日"
        />
      </List>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "左にAvatarを置く形です。\n右にBadgeや日付を置けます。\n人からの連絡の一覧に使います。",
      },
      source: {
        code: [
          "<List>",
          "  <ListItem",
          '    leading={<Avatar name="山田" />}',
          '    title="山田"',
          '    description="資料を共有しました。"',
          '    trailing={<Badge label="新着" variant="error" />}',
          "  />",
          "  <ListItem",
          '    leading={<Avatar name="佐藤" color="green" />}',
          '    title="佐藤"',
          '    description="明日の予定を確認しました。"',
          '    trailing="昨日"',
          "  />",
          "  <ListItem",
          '    leading={<Avatar name="鈴木" color="amber" />}',
          '    title="鈴木"',
          '    description="ありがとうございました。"',
          '    trailing="月曜日"',
          "  />",
          "</List>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Clickable = {
  render: () => (
    <div className="sb-demo-section">
      <List>
        <ListItem href="#" title="アカウント" description="名前やメールアドレスを変更します。" />
        <ListItem href="#" title="通知設定" description="受け取る通知を選びます。" />
        <ListItem href="#" title="プライバシー" description="公開範囲を変更します。" />
      </List>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "行全体が押せる形です。\n右に矢印が出ます。\n設定画面の一覧に使います。",
      },
      source: {
        code: [
          "<List>",
          '  <ListItem href="#" title="アカウント" description="名前やメールアドレスを変更します。" />',
          '  <ListItem href="#" title="通知設定" description="受け取る通知を選びます。" />',
          '  <ListItem href="#" title="プライバシー" description="公開範囲を変更します。" />',
          "</List>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-section">
      <List>
        <ListItem href="#" state="hover" title="ホバー" description="指やマウスが乗った状態です。" />
        <ListItem href="#" selected title="選択中" description="今開いている項目です。" />
        <ListItem href="#" disabled title="無効" description="今は選べない項目です。" />
      </List>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "ホバー、選択中、無効の見え方です。\n選択中は左に線と淡い背景で示します。\n無効は薄くして押せなくします。",
      },
      source: {
        code: [
          "<List>",
          '  <ListItem href="#" state="hover" title="ホバー" description="指やマウスが乗った状態です。" />',
          '  <ListItem href="#" selected title="選択中" description="今開いている項目です。" />',
          '  <ListItem href="#" disabled title="無効" description="今は選べない項目です。" />',
          "</List>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Bulleted = {
  render: () => (
    <div className="sb-demo-section">
      <List variant="bulleted">
        <ListItem title="申し込みは、毎月末で締め切ります。" />
        <ListItem title="参加費は、当日にお支払いください。" />
        <ListItem title="持ち物は、案内メールでお知らせします。" />
      </List>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "黒丸で並べる形です。\n短い項目を箇条書きにします。\n文章の中の列挙に使います。",
      },
      source: {
        code: [
          '<List variant="bulleted">',
          '  <ListItem title="申し込みは、毎月末で締め切ります。" />',
          '  <ListItem title="参加費は、当日にお支払いください。" />',
          '  <ListItem title="持ち物は、案内メールでお知らせします。" />',
          "</List>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Numbered = {
  render: () => (
    <div className="sb-demo-section">
      <List variant="numbered">
        <ListItem title="申し込みフォームに入力します。" />
        <ListItem title="確認メールを開いて、リンクを押します。" />
        <ListItem title="パスワードを設定して、完了です。" />
      </List>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "数字で並べる形です。\n順番がある手順に使います。\n数字は自動で振られます。",
      },
      source: {
        code: [
          '<List variant="numbered">',
          '  <ListItem title="申し込みフォームに入力します。" />',
          '  <ListItem title="確認メールを開いて、リンクを押します。" />',
          '  <ListItem title="パスワードを設定して、完了です。" />',
          "</List>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Notes = {
  render: () => (
    <div className="sb-demo-section">
      <NoteList>
        <NoteItem marker="※1">
          料金は税込みです。詳しくは料金ページをご覧ください。
        </NoteItem>
        <NoteItem marker="※2">
          表示される内容は、契約プランによって異なります。
        </NoteItem>
        <NoteItem marker="※3" variant="caution">
          解約すると、保存したデータは元に戻せません。
        </NoteItem>
      </NoteList>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "注釈の形です。文字は12px固定です。\n補足はグレー、注意は赤で示します。\n本文の下に小さく添えます。",
      },
      source: {
        code: [
          "<NoteList>",
          '  <NoteItem marker="※1">料金は税込みです。詳しくは料金ページをご覧ください。</NoteItem>',
          '  <NoteItem marker="※2">表示される内容は、契約プランによって異なります。</NoteItem>',
          '  <NoteItem marker="※3" variant="caution">解約すると、保存したデータは元に戻せません。</NoteItem>',
          "</NoteList>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-section">
      <List>
        <ListItem
          href="#"
          icon="bell"
          title="新しい機能を追加しました"
          description="一覧から直接開けるようになりました。"
          trailing="今日"
        />
        <ListItem
          href="#"
          icon="info"
          title="メンテナンスのお知らせ"
          description="日曜日の深夜2時から4時まで実施します。"
          trailing="昨日"
        />
      </List>
      <NoteList>
        <NoteItem marker="※">
          メンテナンス中は、一部の機能が使えません。
        </NoteItem>
      </NoteList>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "お知らせ一覧の形です。\n行を押すと詳しく読めます。\n下に注釈を添えられます。",
      },
      source: {
        code: [
          "<List>",
          "  <ListItem",
          '    href="#"',
          '    icon="bell"',
          '    title="新しい機能を追加しました"',
          '    description="一覧から直接開けるようになりました。"',
          '    trailing="今日"',
          "  />",
          "  <ListItem",
          '    href="#"',
          '    icon="info"',
          '    title="メンテナンスのお知らせ"',
          '    description="日曜日の深夜2時から4時まで実施します。"',
          '    trailing="昨日"',
          "  />",
          "</List>",
          "<NoteList>",
          '  <NoteItem marker="※">メンテナンス中は、一部の機能が使えません。</NoteItem>',
          "</NoteList>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
