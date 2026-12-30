import {
  Title,
  Subtitle,
  Description,
  Stories,
} from "@storybook/addon-docs/blocks";
import {
  AdminOverview,
  AdminDashboardScreen,
  AdminListScreen,
  AdminDetailScreen,
  AdminSettingsScreen,
} from "./Admin.jsx";
import styles from "./Themes.module.css";

/* Show code carries the full section markup, with the existing
 * components visible as components, so a section can be copied
 * as it is shown. Class names are written plainly here. */

const patternDescription = [
  "管理画面を、既存コンポーネントの組み合わせで組んだ作例です。全体と各画面の順に載せています。",
  "",
  "予約や顧客などを扱う業務の管理画面で使います。必要な画面だけを写して、作例の文言と数値を差し替えます。人名・数値はすべて作例です。",
  "",
  "プライマリーは落ち着いた青灰で、密度を上げてTableとBadgeと検索・絞り込みとフォームを組み合わせます。画面は灰色の地に白いパネルを置く形で、コンテンツの面は最大1200pxです。上部ツールバーのPC／SPでレイアウトを切り替えられ、SPでは列が縦に積み重なります。",
].join("\n");

const meta = {
  title: "Patterns/管理画面",
  tags: ["autodocs"],
  /* PC/SP follows the toolbar, not the window: the frame is
   * given the layout width (1248px for PC, 375px for SP) and
   * scrolls sideways inside a narrow screen, so choosing PC
   * on a phone still shows the PC layout. The sb-layout-*
   * classes mark the chosen layout, like Header and Footer;
   * the frame styles live in storybook-only.css. */
  decorators: [
    (Story, context) => {
      const isSP = context.globals.deviceType === "sp";
      return (
        <div
          className={
            isSP
              ? "sb-pattern-scroll sb-layout-sp"
              : "sb-pattern-scroll sb-layout-pc"
          }
        >
          <div className={isSP ? "sb-pattern-frame-sp" : "sb-pattern-frame-pc"}>
            <Story />
          </div>
        </div>
      );
    },
  ],
  parameters: {
    docs: {
      description: {
        component: patternDescription,
      },
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Description />
          <Stories />
        </>
      ),
    },
  },
};

export default meta;

const story = (render, description, code, language = "jsx") => ({
  render,
  parameters: {
    docs: {
      description: { story: description },
      source: { code, language },
    },
  },
});

export const Overview = story(
  () => (
    <div className="sb-pattern-overview">
      <AdminOverview />
    </div>
  ),
  "管理画面の4画面を通しで見る形です。\n高さを出した枠の中でスクロールします。ダッシュボード、一覧、詳細、設定の順に並びます。\n各画面の組み方は下の個別ストーリーに載せています。上部ツールバーのPC／SPでレイアウトを切り替えられます。",
  `export const AdminOverview = () => (
  <div className="c-theme c-theme--admin">
    <AdminDashboardScreen />
    <AdminListScreen />
    <AdminDetailScreen />
    <AdminSettingsScreen />
  </div>
);`,
);

export const Dashboard = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--admin"]}`}>
      <AdminDashboardScreen />
    </div>
  ),
  "今日の状態を数字と一覧で確認する画面です。\n数値はCardの箱に大きく置き、下にTableの一覧を置きます。状態はBadgeで示します。数値は作例です。",
  `import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Select } from "../../components/Select/Select.jsx";
import { Switch } from "../../components/Switch/Switch.jsx";
import {
import { Text } from "../../components/Text/Text.jsx";

const dashboardStats = [
  { value: "24件", label: "本日の予約（作例）" },
  { value: "3件", label: "未確定の予約（作例）" },
  { value: "¥86,400", label: "本日の売上見込み（作例）" },
  { value: "92%", label: "稼働率（作例）" },
];

const ScreenHead = ({ title, lead, action }) => (
  <div className={"c-theme-screen__head"}>
    <div>
      <h2 className={"c-theme-screen__title"}>{title}</h2>
      <p className={"c-theme-screen__lead"}>{lead}</p>
    </div>
    {action}
  </div>
);

const reservations = [
  { name: "山田さん", time: "10:00", menu: "カット（作例）", status: "確定", variant: "success" },
  { name: "佐藤さん", time: "11:30", menu: "カラー（作例）", status: "来店済み", variant: "info" },
  { name: "鈴木さん", time: "13:00", menu: "パーマ（作例）", status: "未確定", variant: "warning" },
  { name: "高橋さん", time: "15:00", menu: "カット（作例）", status: "キャンセル", variant: "error" },
];

const ReservationTable = () => (
  <Table caption="本日の予約（作例）" striped>
    <TableHead>
      <TableRow>
        <TableHeaderCell>時刻</TableHeaderCell>
        <TableHeaderCell>お客様</TableHeaderCell>
        <TableHeaderCell>メニュー</TableHeaderCell>
        <TableHeaderCell>状態</TableHeaderCell>
      </TableRow>
    </TableHead>
    <TableBody>
      {reservations.map((row) => (
        <TableRow key={\`\${row.time}-\${row.name}\`}>
          <TableCell>{row.time}</TableCell>
          <TableCell>{row.name}</TableCell>
          <TableCell>{row.menu}</TableCell>
          <TableCell>
            <Badge label={row.status} variant={row.variant} />
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

export const AdminDashboardScreen = () => (
  <section className={"c-theme-screen"}>
    <div className={"c-theme-screen__inner"}>
      <ScreenHead
        title="ダッシュボード"
        lead="今日の状態を、数字と一覧でひと目で確認します。数値は作例です。"
        action={<Button icon="arrow-right">予約を追加</Button>}
      />
      <div className={"c-theme-cards"}>
        {dashboardStats.map((stat) => (
          <Card key={stat.label} variant="outline">
            <div className={"c-theme-card-stat"}>
              <p className={"c-theme-card-stat__value"}>{stat.value}</p>
              <p className={"c-theme-card-stat__label"}>{stat.label}</p>
            </div>
          </Card>
        ))}
      </div>
      <div className={"c-theme-panel"}>
        <h3 className={"c-theme-panel__title"}>本日の予約</h3>
        <ReservationTable />
      </div>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--admin"><AdminDashboardScreen /></div> */`,
);

export const List = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--admin"]}`}>
      <AdminListScreen />
    </div>
  ),
  "検索と絞り込みで目的の行へ進む一覧画面です。\nキーワードはText、状態の絞り込みはSelect、一覧はTable、状態表示はBadgeを使います。人名は作例です。",
  `import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Select } from "../../components/Select/Select.jsx";
import { Switch } from "../../components/Switch/Switch.jsx";
import {
import { Text } from "../../components/Text/Text.jsx";

const ScreenHead = ({ title, lead, action }) => (
  <div className={"c-theme-screen__head"}>
    <div>
      <h2 className={"c-theme-screen__title"}>{title}</h2>
      <p className={"c-theme-screen__lead"}>{lead}</p>
    </div>
    {action}
  </div>
);

const reservations = [
  { name: "山田さん", time: "10:00", menu: "カット（作例）", status: "確定", variant: "success" },
  { name: "佐藤さん", time: "11:30", menu: "カラー（作例）", status: "来店済み", variant: "info" },
  { name: "鈴木さん", time: "13:00", menu: "パーマ（作例）", status: "未確定", variant: "warning" },
  { name: "高橋さん", time: "15:00", menu: "カット（作例）", status: "キャンセル", variant: "error" },
];

const ReservationTable = () => (
  <Table caption="本日の予約（作例）" striped>
    <TableHead>
      <TableRow>
        <TableHeaderCell>時刻</TableHeaderCell>
        <TableHeaderCell>お客様</TableHeaderCell>
        <TableHeaderCell>メニュー</TableHeaderCell>
        <TableHeaderCell>状態</TableHeaderCell>
      </TableRow>
    </TableHead>
    <TableBody>
      {reservations.map((row) => (
        <TableRow key={\`\${row.time}-\${row.name}\`}>
          <TableCell>{row.time}</TableCell>
          <TableCell>{row.name}</TableCell>
          <TableCell>{row.menu}</TableCell>
          <TableCell>
            <Badge label={row.status} variant={row.variant} />
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

export const AdminListScreen = () => (
  <section className={"c-theme-screen"}>
    <div className={"c-theme-screen__inner"}>
      <ScreenHead
        title="予約一覧"
        lead="検索と絞り込みで、目的の予約へすぐ進みます。人名は作例です。"
        action={<Button icon="arrow-right">予約を追加</Button>}
      />
      <div className={"c-theme-toolbar"}>
        <Text
          label="キーワード"
          placeholder="名前・電話番号で検索"
          icon="search"
        />
        <Select
          label="状態"
          placeholder="すべて"
          options={[
            { value: "confirmed", label: "確定" },
            { value: "visited", label: "来店済み" },
            { value: "pending", label: "未確定" },
            { value: "cancelled", label: "キャンセル" },
          ]}
        />
        <div className={"c-theme-toolbar__actions"}>
          <Button>絞り込む</Button>
          <Button variant="outline">条件をクリア</Button>
        </div>
      </div>
      <div className={"c-theme-panel"}>
        <ReservationTable />
      </div>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--admin"><AdminListScreen /></div> */`,
);

export const Detail = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--admin"]}`}>
      <AdminDetailScreen />
    </div>
  ),
  "1件の内容を確認する詳細画面です。\n項目名と値を罫線の行で並べ、状態はBadgeで示し、編集とキャンセルの操作を下に置きます。",
  `import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Select } from "../../components/Select/Select.jsx";
import { Switch } from "../../components/Switch/Switch.jsx";
import {
import { Text } from "../../components/Text/Text.jsx";

const detailRows = [
  { term: "お客様", value: "山田さん（作例）" },
  { term: "日時", value: "2026年12月31日 10:00（作例）" },
  { term: "メニュー", value: "カット（作例）" },
  { term: "担当", value: "佐藤さん（作例）" },
];

const ScreenHead = ({ title, lead, action }) => (
  <div className={"c-theme-screen__head"}>
    <div>
      <h2 className={"c-theme-screen__title"}>{title}</h2>
      <p className={"c-theme-screen__lead"}>{lead}</p>
    </div>
    {action}
  </div>
);

export const AdminDetailScreen = () => (
  <section className={"c-theme-screen"}>
    <div className={"c-theme-screen__inner"}>
      <ScreenHead
        title="予約詳細"
        lead="1件の内容を確認し、状態の変更や編集へ進みます。"
        action={<Button variant="outline">一覧へ戻る</Button>}
      />
      <div className={"c-theme-panel"}>
        <dl className={"c-theme-rows"}>
          {detailRows.map((row) => (
            <div key={row.term} className={"c-theme-rows__item"}>
              <dt className={"c-theme-rows__term"}>{row.term}</dt>
              <dd className={"c-theme-rows__value"}>{row.value}</dd>
            </div>
          ))}
          <div className={"c-theme-rows__item"}>
            <dt className={"c-theme-rows__term"}>状態</dt>
            <dd className={"c-theme-rows__value"}>
              <Badge label="確定" variant="success" />
            </dd>
          </div>
        </dl>
        <div className={"c-theme-form__actions"}>
          <Button>編集する</Button>
          <Button variant="outline">キャンセルする</Button>
        </div>
      </div>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--admin"><AdminDetailScreen /></div> */`,
);

export const Settings = story(
  () => (
    <div className={`${styles["c-theme"]} ${styles["c-theme--admin"]}`}>
      <AdminSettingsScreen />
    </div>
  ),
  "基本情報と通知を設定する画面です。\n入力はTextとSelect、オン・オフはSwitchを使い、保存とキャンセルを下に置きます。必須マークはラベルの左に付きます。",
  `import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Select } from "../../components/Select/Select.jsx";
import { Switch } from "../../components/Switch/Switch.jsx";
import {
import { Text } from "../../components/Text/Text.jsx";

const ScreenHead = ({ title, lead, action }) => (
  <div className={"c-theme-screen__head"}>
    <div>
      <h2 className={"c-theme-screen__title"}>{title}</h2>
      <p className={"c-theme-screen__lead"}>{lead}</p>
    </div>
    {action}
  </div>
);

export const AdminSettingsScreen = () => (
  <section className={"c-theme-screen"}>
    <div className={"c-theme-screen__inner"}>
      <ScreenHead
        title="設定"
        lead="店舗の基本情報と通知の受け取り方を設定します。"
      />
      <div className={"c-theme-panel"}>
        <div className={"c-theme-form"}>
          <Text
            label="店舗名"
            required
            defaultValue="サンプル店舗（作例）"
          />
          <Select
            label="営業時間の区切り"
            defaultValue="30"
            options={[
              { value: "15", label: "15分" },
              { value: "30", label: "30分" },
              { value: "60", label: "60分" },
            ]}
          />
          <Switch
            label="予約確定の通知を受け取る"
            description="新しい予約が入ったときに知らせます。"
            defaultChecked
            align="end"
          />
          <Switch
            label="キャンセルの通知を受け取る"
            description="キャンセルがあったときに知らせます。"
            align="end"
          />
          <div className={"c-theme-form__actions"}>
            <Button>保存する</Button>
            <Button variant="outline">キャンセル</Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* Rendered inside the theme root so the theme primary applies:
   <div className="c-theme c-theme--admin"><AdminSettingsScreen /></div> */`,
);
