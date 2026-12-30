import { Badge } from "../../components/Badge/Badge.jsx";
import { Button } from "../../components/Button/Button.jsx";
import { Card } from "../../components/Card/Card.jsx";
import { Select } from "../../components/Select/Select.jsx";
import { Switch } from "../../components/Switch/Switch.jsx";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
} from "../../components/Table/Table.jsx";
import { Text } from "../../components/Text/Text.jsx";
import styles from "./Themes.module.css";

/* Admin theme: a calm blue-grey primary and denser screens
 * built from Table, Badge, search and form components.
 * Screens, not marketing sections: dashboard, list, detail,
 * settings. Names and figures are samples. Styles live only
 * in Themes.module.css. */

const ScreenHead = ({ title, lead, action }) => (
  <div className={styles["c-theme-screen__head"]}>
    <div>
      <h2 className={styles["c-theme-screen__title"]}>{title}</h2>
      <p className={styles["c-theme-screen__lead"]}>{lead}</p>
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
        <TableRow key={`${row.time}-${row.name}`}>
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

const dashboardStats = [
  { value: "24件", label: "本日の予約（作例）" },
  { value: "3件", label: "未確定の予約（作例）" },
  { value: "¥86,400", label: "本日の売上見込み（作例）" },
  { value: "92%", label: "稼働率（作例）" },
];

export const AdminDashboardScreen = () => (
  <section className={styles["c-theme-screen"]}>
    <div className={styles["c-theme-screen__inner"]}>
      <ScreenHead
        title="ダッシュボード"
        lead="今日の状態を、数字と一覧でひと目で確認します。数値は作例です。"
        action={<Button icon="arrow-right">予約を追加</Button>}
      />
      <div className={styles["c-theme-cards"]}>
        {dashboardStats.map((stat) => (
          <Card key={stat.label} variant="outline">
            <div className={styles["c-theme-card-stat"]}>
              <p className={styles["c-theme-card-stat__value"]}>{stat.value}</p>
              <p className={styles["c-theme-card-stat__label"]}>{stat.label}</p>
            </div>
          </Card>
        ))}
      </div>
      <div className={styles["c-theme-panel"]}>
        <h3 className={styles["c-theme-panel__title"]}>本日の予約</h3>
        <ReservationTable />
      </div>
    </div>
  </section>
);

export const AdminListScreen = () => (
  <section className={styles["c-theme-screen"]}>
    <div className={styles["c-theme-screen__inner"]}>
      <ScreenHead
        title="予約一覧"
        lead="検索と絞り込みで、目的の予約へすぐ進みます。人名は作例です。"
        action={<Button icon="arrow-right">予約を追加</Button>}
      />
      <div className={styles["c-theme-toolbar"]}>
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
        <div className={styles["c-theme-toolbar__actions"]}>
          <Button>絞り込む</Button>
          <Button variant="outline">条件をクリア</Button>
        </div>
      </div>
      <div className={styles["c-theme-panel"]}>
        <ReservationTable />
      </div>
    </div>
  </section>
);

const detailRows = [
  { term: "お客様", value: "山田さん（作例）" },
  { term: "日時", value: "2026年12月31日 10:00（作例）" },
  { term: "メニュー", value: "カット（作例）" },
  { term: "担当", value: "佐藤さん（作例）" },
];

export const AdminDetailScreen = () => (
  <section className={styles["c-theme-screen"]}>
    <div className={styles["c-theme-screen__inner"]}>
      <ScreenHead
        title="予約詳細"
        lead="1件の内容を確認し、状態の変更や編集へ進みます。"
        action={<Button variant="outline">一覧へ戻る</Button>}
      />
      <div className={styles["c-theme-panel"]}>
        <dl className={styles["c-theme-rows"]}>
          {detailRows.map((row) => (
            <div key={row.term} className={styles["c-theme-rows__item"]}>
              <dt className={styles["c-theme-rows__term"]}>{row.term}</dt>
              <dd className={styles["c-theme-rows__value"]}>{row.value}</dd>
            </div>
          ))}
          <div className={styles["c-theme-rows__item"]}>
            <dt className={styles["c-theme-rows__term"]}>状態</dt>
            <dd className={styles["c-theme-rows__value"]}>
              <Badge label="確定" variant="success" />
            </dd>
          </div>
        </dl>
        <div className={styles["c-theme-form__actions"]}>
          <Button>編集する</Button>
          <Button variant="outline">キャンセルする</Button>
        </div>
      </div>
    </div>
  </section>
);

export const AdminSettingsScreen = () => (
  <section className={styles["c-theme-screen"]}>
    <div className={styles["c-theme-screen__inner"]}>
      <ScreenHead
        title="設定"
        lead="店舗の基本情報と通知の受け取り方を設定します。"
      />
      <div className={styles["c-theme-panel"]}>
        <div className={styles["c-theme-form"]}>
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
          <div className={styles["c-theme-form__actions"]}>
            <Button>保存する</Button>
            <Button variant="outline">キャンセル</Button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export const AdminOverview = () => (
  <div className={`${styles["c-theme"]} ${styles["c-theme--admin"]}`}>
    <AdminDashboardScreen />
    <AdminListScreen />
    <AdminDetailScreen />
    <AdminSettingsScreen />
  </div>
);
