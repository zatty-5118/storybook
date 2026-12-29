import { useState } from "react";
import {
  Title,
  Subtitle,
  Description,
  Stories,
  Heading,
  Source,
} from "@storybook/addon-docs/blocks";
import { Badge } from "../Badge/Badge.jsx";
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeaderCell,
  TableCell,
} from "./Table.jsx";
import cssSource from "./Table.module.css?raw";

const componentDescription = [
  "行と列で並べて見せる表です。",
  "",
  "一覧や料金のように、項目を比べて見るときに使います。",
  "",
  "見出し行で列の意味を示し、行ごとに区切って読みやすくします。",
].join("\n");

const meta = {
  title: "Components/Table",
  component: Table,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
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

const members = [
  { name: "山田", role: "管理者", updated: "2026-12-20" },
  { name: "佐藤", role: "編集者", updated: "2026-12-22" },
  { name: "鈴木", role: "閲覧者", updated: "2026-12-25" },
];

const MemberTable = ({ striped = false }) => (
  <Table striped={striped}>
    <TableHead>
      <TableRow>
        <TableHeaderCell>名前</TableHeaderCell>
        <TableHeaderCell>権限</TableHeaderCell>
        <TableHeaderCell>更新日</TableHeaderCell>
      </TableRow>
    </TableHead>
    <TableBody>
      {members.map((member) => (
        <TableRow key={member.name}>
          <TableCell>{member.name}</TableCell>
          <TableCell>{member.role}</TableCell>
          <TableCell>{member.updated}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

const memberSource = [
  "<Table>",
  "  <TableHead>",
  "    <TableRow>",
  "      <TableHeaderCell>名前</TableHeaderCell>",
  "      <TableHeaderCell>権限</TableHeaderCell>",
  "      <TableHeaderCell>更新日</TableHeaderCell>",
  "    </TableRow>",
  "  </TableHead>",
  "  <TableBody>",
  "    <TableRow>",
  "      <TableCell>山田</TableCell>",
  "      <TableCell>管理者</TableCell>",
  "      <TableCell>2026-12-20</TableCell>",
  "    </TableRow>",
  "    <TableRow>",
  "      <TableCell>佐藤</TableCell>",
  "      <TableCell>編集者</TableCell>",
  "      <TableCell>2026-12-22</TableCell>",
  "    </TableRow>",
  "    <TableRow>",
  "      <TableCell>鈴木</TableCell>",
  "      <TableCell>閲覧者</TableCell>",
  "      <TableCell>2026-12-25</TableCell>",
  "    </TableRow>",
  "  </TableBody>",
  "</Table>",
];

export const Default = {
  render: () => (
    <div className="sb-demo-section">
      <MemberTable />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "見出し行と本文行の基本形です。\n行と列はchildrenで組み立てます。\n狭い画面では横スクロールします。",
      },
      source: {
        code: memberSource.join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Striped = {
  render: () => (
    <div className="sb-demo-section">
      <MemberTable striped />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "1行おきに色を付けた形です。\n行が多いときに目で追いやすくなります。\n色は控えめにします。",
      },
      source: {
        code: memberSource
          .map((line) => (line === "<Table>" ? "<Table striped>" : line))
          .join("\n"),
        language: "jsx",
      },
    },
  },
};

export const WithStatus = {
  render: () => (
    <div className="sb-demo-section">
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>名前</TableHeaderCell>
            <TableHeaderCell>状態</TableHeaderCell>
            <TableHeaderCell>更新日</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>山田</TableCell>
            <TableCell>
              <Badge label="有効" variant="success" />
            </TableCell>
            <TableCell>2026-12-20</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>佐藤</TableCell>
            <TableCell>
              <Badge label="確認中" variant="warning" />
            </TableCell>
            <TableCell>2026-12-22</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>鈴木</TableCell>
            <TableCell>
              <Badge label="停止" variant="error" />
            </TableCell>
            <TableCell>2026-12-25</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Badgeを入れた形です。\n状態を色と文言で示します。\nセルには部品も入れられます。",
      },
      source: {
        code: [
          "<Table>",
          "  <TableHead>",
          "    <TableRow>",
          "      <TableHeaderCell>名前</TableHeaderCell>",
          "      <TableHeaderCell>状態</TableHeaderCell>",
          "      <TableHeaderCell>更新日</TableHeaderCell>",
          "    </TableRow>",
          "  </TableHead>",
          "  <TableBody>",
          "    <TableRow>",
          "      <TableCell>山田</TableCell>",
          "      <TableCell>",
          '        <Badge label="有効" variant="success" />',
          "      </TableCell>",
          "      <TableCell>2026-12-20</TableCell>",
          "    </TableRow>",
          "    <TableRow>",
          "      <TableCell>佐藤</TableCell>",
          "      <TableCell>",
          '        <Badge label="確認中" variant="warning" />',
          "      </TableCell>",
          "      <TableCell>2026-12-22</TableCell>",
          "    </TableRow>",
          "    <TableRow>",
          "      <TableCell>鈴木</TableCell>",
          "      <TableCell>",
          '        <Badge label="停止" variant="error" />',
          "      </TableCell>",
          "      <TableCell>2026-12-25</TableCell>",
          "    </TableRow>",
          "  </TableBody>",
          "</Table>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

const SortableDemo = () => {
  const [direction, setDirection] = useState("asc");
  const rows = [...members].sort((a, b) =>
    direction === "asc"
      ? a.updated.localeCompare(b.updated)
      : b.updated.localeCompare(a.updated),
  );

  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableHeaderCell>名前</TableHeaderCell>
          <TableHeaderCell>権限</TableHeaderCell>
          <TableHeaderCell
            sortable
            sortDirection={direction}
            onSort={() =>
              setDirection(direction === "asc" ? "desc" : "asc")
            }
          >
            更新日
          </TableHeaderCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map((member) => (
          <TableRow key={member.name}>
            <TableCell>{member.name}</TableCell>
            <TableCell>{member.role}</TableCell>
            <TableCell>{member.updated}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export const Sortable = {
  render: () => (
    <div className="sb-demo-section">
      <SortableDemo />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "見出しで並び替えられる形です。\n実際に押して確かめられます。\n向きは矢印で示します。",
      },
      source: {
        code: [
          "<Table>",
          "  <TableHead>",
          "    <TableRow>",
          "      <TableHeaderCell>名前</TableHeaderCell>",
          "      <TableHeaderCell>権限</TableHeaderCell>",
          "      <TableHeaderCell sortable sortDirection={direction} onSort={toggle}>",
          "        更新日",
          "      </TableHeaderCell>",
          "    </TableRow>",
          "  </TableHead>",
          "  <TableBody>{rows}</TableBody>",
          "</Table>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const States = {
  render: () => (
    <div className="sb-demo-section">
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>名前</TableHeaderCell>
            <TableHeaderCell>権限</TableHeaderCell>
            <TableHeaderCell>更新日</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow selected>
            <TableCell>山田</TableCell>
            <TableCell>管理者</TableCell>
            <TableCell>2026-12-20</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>佐藤</TableCell>
            <TableCell>編集者</TableCell>
            <TableCell>2026-12-22</TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>名前</TableHeaderCell>
            <TableHeaderCell>権限</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>まだ登録がありません</TableCell>
            <TableCell>—</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "空のとき、選択中の行の見え方です。\n選択中は色で示します。\n空のときは理由を書きます。",
      },
      source: {
        code: [
          "<TableRow selected>",
          "  <TableCell>山田</TableCell>",
          "  <TableCell>管理者</TableCell>",
          "  <TableCell>2026-12-20</TableCell>",
          "</TableRow>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};

export const Usage = {
  render: () => (
    <div className="sb-demo-section">
      <Table caption="料金表">
        <TableHead>
          <TableRow>
            <TableHeaderCell>プラン</TableHeaderCell>
            <TableHeaderCell>月額</TableHeaderCell>
            <TableHeaderCell>保存容量</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow>
            <TableCell>無料</TableCell>
            <TableCell align="right">0円</TableCell>
            <TableCell align="right">1GB</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>標準</TableCell>
            <TableCell align="right">980円</TableCell>
            <TableCell align="right">100GB</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>上位</TableCell>
            <TableCell align="right">2,980円</TableCell>
            <TableCell align="right">1TB</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "料金表の形です。\n数値は右寄せで比べやすくします。\n表の名前は見出しで示します。",
      },
      source: {
        code: [
          '<Table caption="料金表">',
          "  <TableHead>",
          "    <TableRow>",
          "      <TableHeaderCell>プラン</TableHeaderCell>",
          "      <TableHeaderCell>月額</TableHeaderCell>",
          "      <TableHeaderCell>保存容量</TableHeaderCell>",
          "    </TableRow>",
          "  </TableHead>",
          "  <TableBody>",
          "    <TableRow>",
          "      <TableCell>無料</TableCell>",
          '      <TableCell align="right">0円</TableCell>',
          '      <TableCell align="right">1GB</TableCell>',
          "    </TableRow>",
          "    <TableRow>",
          "      <TableCell>標準</TableCell>",
          '      <TableCell align="right">980円</TableCell>',
          '      <TableCell align="right">100GB</TableCell>',
          "    </TableRow>",
          "    <TableRow>",
          "      <TableCell>上位</TableCell>",
          '      <TableCell align="right">2,980円</TableCell>',
          '      <TableCell align="right">1TB</TableCell>',
          "    </TableRow>",
          "  </TableBody>",
          "</Table>",
        ].join("\n"),
        language: "jsx",
      },
    },
  },
};
