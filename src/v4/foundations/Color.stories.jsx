const palettes = [
  ["Neutral", "neutral", ["#fafafa", "#f5f5f5", "#e5e5e5", "#d4d4d4", "#a3a3a3", "#737373", "#525252", "#404040", "#262626", "#171717"]],
  ["Primary（一例）", "primary", ["#eef4f1", "#dbe8e0", "#b9d2c4", "#8fb8a2", "#5f9278", "#3a7057", "#2b5c46", "#1f4d3a", "#173c2d", "#0f2b20"]],
  ["Red", "red", ["#fdf2f2", "#fde8e8", "#fbd5d5", "#f8b4b4", "#f98080", "#d64545", "#c0352b", "#b3261e", "#8f1d17", "#6b140f"]],
  ["Green", "green", ["#f2fbf4", "#e3f5e8", "#c3e9cf", "#93d6a8", "#5cb87a", "#339653", "#1f7a3d", "#146c2e", "#0f5524", "#0a3d1a"]],
  ["Amber", "amber", ["#fffaf0", "#fef3c7", "#fde68a", "#fcd34d", "#f5b921", "#d97706", "#b45309", "#8a5a00", "#6b4500", "#451a03"]],
  ["Blue", "blue", ["#eff6ff", "#dbeafe", "#bfdbfe", "#93c5fd", "#60a5fa", "#3b82f6", "#2563eb", "#1a56db", "#1e40af", "#1e3a8a"]],
];

const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];

const semantic = [
  ["--color-primary", "primary-700", "#1f4d3a", "主要な操作・強調"],
  ["--color-on-primary", "white", "#ffffff", "primary上の文字"],
  ["--color-primary-container", "primary-100", "#dbe8e0", "primaryの薄い面"],
  ["--color-on-primary-container", "primary-800", "#173c2d", "primary-container上の文字"],
  ["--color-secondary", "primary-500", "#3a7057", "補助的な強調"],
  ["--color-on-secondary", "white", "#ffffff", "secondary上の文字"],
  ["--color-background", "white", "#ffffff", "ページの地"],
  ["--color-surface", "neutral-50", "#fafafa", "カード・パネルの面"],
  ["--color-on-surface", "neutral-900", "#171717", "本文の文字"],
  ["--color-on-surface-variant", "neutral-600", "#525252", "補足・注釈の文字"],
  ["--color-outline", "neutral-500", "#737373", "入力欄・部品の輪郭"],
  ["--color-outline-variant", "neutral-300", "#d4d4d4", "区切り線・弱い枠線"],
];

const fixed = [
  ["--color-error", "#b3261e", "エラー・危険な操作"],
  ["--color-on-error", "#ffffff", "error上の文字"],
  ["--color-success", "#146c2e", "成功・完了"],
  ["--color-on-success", "#ffffff", "success上の文字"],
  ["--color-warning", "#8a5a00", "警告・注意"],
  ["--color-on-warning", "#ffffff", "warning上の文字"],
  ["--color-info", "#1a56db", "情報・お知らせ"],
  ["--color-on-info", "#ffffff", "info上の文字"],
  ["--color-text", "#171717", "黒のテキスト"],
  ["--color-text-variant", "#525252", "グレーのテキスト"],
  ["--color-text-inverse", "#ffffff", "白のテキスト"],
  ["--color-border", "#d4d4d4", "グレーの枠線"],
  ["--color-border-strong", "#737373", "濃いグレーの枠線"],
];

const cssCode = `:root {
  /* Primitive（一例） */
  --color-neutral-50: #fafafa;
  --color-neutral-100: #f5f5f5;
  --color-neutral-300: #d4d4d4;
  --color-neutral-500: #737373;
  --color-neutral-600: #525252;
  --color-neutral-900: #171717;
  --color-primary-100: #dbe8e0;
  --color-primary-500: #3a7057;
  --color-primary-700: #1f4d3a;
  --color-primary-800: #173c2d;

  /* Semantic */
  --color-primary: var(--color-primary-700);
  --color-on-primary: #ffffff;
  --color-primary-container: var(--color-primary-100);
  --color-on-primary-container: var(--color-primary-800);
  --color-secondary: var(--color-primary-500);
  --color-on-secondary: #ffffff;
  --color-background: #ffffff;
  --color-surface: var(--color-neutral-50);
  --color-on-surface: var(--color-neutral-900);
  --color-on-surface-variant: var(--color-neutral-600);
  --color-outline: var(--color-neutral-500);
  --color-outline-variant: var(--color-neutral-300);

  /* 共通で固定 */
  --color-error: #b3261e;
  --color-on-error: #ffffff;
  --color-success: #146c2e;
  --color-on-success: #ffffff;
  --color-warning: #8a5a00;
  --color-on-warning: #ffffff;
  --color-info: #1a56db;
  --color-on-info: #ffffff;
  --color-text: #171717;
  --color-text-variant: #525252;
  --color-text-inverse: #ffffff;
  --color-border: #d4d4d4;
  --color-border-strong: #737373;
}`;

const sectionStyle = {
  background: "#ffffff",
  color: "#222222",
  fontFamily: "sans-serif",
  lineHeight: 1.7,
  padding: "24px",
};

const headingStyle = {
  fontSize: "20px",
  fontWeight: 700,
  margin: "0 0 8px",
};

const tableStyle = {
  borderCollapse: "collapse",
  fontSize: "13px",
  width: "100%",
};

const cellStyle = {
  borderBottom: "1px solid #e5e5e5",
  padding: "8px 12px 8px 0",
  textAlign: "left",
  verticalAlign: "middle",
};

const codeStyle = {
  background: "#f6f6f6",
  border: "1px solid #e5e5e5",
  borderRadius: "8px",
  color: "#222222",
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  fontSize: "12px",
  lineHeight: 1.6,
  margin: 0,
  overflowX: "auto",
  padding: "12px 16px",
  tabSize: 2,
  whiteSpace: "pre",
};

const Swatch = ({ value }) => (
  <span
    style={{
      background: value,
      border: "1px solid #d8d8d8",
      borderRadius: "4px",
      display: "inline-block",
      height: "18px",
      verticalAlign: "middle",
      width: "28px",
    }}
  />
);

const PrimitiveSection = () => (
  <section style={sectionStyle}>
    <h2 style={headingStyle}>Primitive</h2>
    <p style={{ margin: "0 0 16px" }}>
      色相ごとに50〜900の階段を持ちます。
      <br />
      以下は見本の1セットです。
    </p>
    {palettes.map(([name, prefix, values]) => (
      <div key={prefix} style={{ margin: "16px 0" }}>
        <p style={{ fontSize: "14px", fontWeight: 700, margin: "0 0 6px" }}>
          {name}{" "}
          <span style={{ color: "#555555", fontWeight: 400 }}>
            --color-{prefix}-*
          </span>
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
          {values.map((value, index) => (
            <span
              key={value}
              style={{
                background: value,
                border: "1px solid #d8d8d8",
                borderRadius: "4px",
                color: index < 4 ? "#222222" : "#ffffff",
                flex: "1 1 64px",
                fontSize: "11px",
                lineHeight: 1.5,
                padding: "8px 4px",
                textAlign: "center",
              }}
            >
              {steps[index]}
              <br />
              {value}
            </span>
          ))}
        </div>
      </div>
    ))}
  </section>
);

const SemanticSection = () => (
  <section style={sectionStyle}>
    <h2 style={headingStyle}>Semantic</h2>
    <p style={{ margin: "0 0 16px" }}>
      役割名と、Primitiveのどの段階を指すかを固定します。
    </p>
    <div style={{ overflowX: "auto" }}>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={cellStyle}>トークン</th>
            <th style={cellStyle}>色見本</th>
            <th style={cellStyle}>参照先</th>
            <th style={cellStyle}>値（一例）</th>
            <th style={cellStyle}>用途</th>
          </tr>
        </thead>
        <tbody>
          {semantic.map(([token, ref, value, use]) => (
            <tr key={token}>
              <td style={cellStyle}>{token}</td>
              <td style={cellStyle}>
                <Swatch value={value} />
              </td>
              <td style={cellStyle}>{ref}</td>
              <td style={cellStyle}>{value}</td>
              <td style={cellStyle}>{use}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

const FixedSection = () => (
  <section style={sectionStyle}>
    <h2 style={headingStyle}>共通で固定する色</h2>
    <p style={{ margin: "0 0 16px" }}>
      状態色と、白・黒・グレーのテキスト、グレーの枠線は具体値まで共通で固定します。
    </p>
    <div style={{ overflowX: "auto" }}>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={cellStyle}>トークン</th>
            <th style={cellStyle}>色見本</th>
            <th style={cellStyle}>値</th>
            <th style={cellStyle}>用途</th>
          </tr>
        </thead>
        <tbody>
          {fixed.map(([token, value, use]) => (
            <tr key={token}>
              <td style={cellStyle}>{token}</td>
              <td style={cellStyle}>
                <Swatch value={value} />
              </td>
              <td style={cellStyle}>{value}</td>
              <td style={cellStyle}>{use}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p style={{ margin: "16px 0 0" }}>
      文字のコントラストは4.5:1以上、大きな文字とUI部品は3:1以上とします。
    </p>
  </section>
);

const FlexibilitySection = () => (
  <section style={sectionStyle}>
    <h2 style={headingStyle}>自由な部分</h2>
    <ul style={{ margin: 0, paddingLeft: "20px" }}>
      <li>
        <strong>色相</strong>：Primitiveの色相そのものはサイトごとに選びます。
      </li>
      <li>
        <strong>primaryの割当</strong>：どの色相をprimaryにするかは自由です。
      </li>
      <li>
        <strong>ダークモードの具体値</strong>
        ：役割は変えず、値だけをサイトごとに決めます。
      </li>
    </ul>
  </section>
);

const CodeSection = () => (
  <section style={sectionStyle}>
    <h2 style={headingStyle}>コード</h2>
    <pre style={codeStyle}>
      <code style={{ fontFamily: "inherit", whiteSpace: "inherit" }}>
        {cssCode}
      </code>
    </pre>
    <h3 style={{ fontSize: "16px", fontWeight: 700, margin: "24px 0 8px" }}>
      出典
    </h3>
    <ul style={{ margin: 0, paddingLeft: "20px" }}>
      <li>
        デジタル庁デザインシステム：
        <a href="https://design.digital.go.jp/dads/react/?path=/docs/foundations-%E3%82%AB%E3%83%A9%E3%83%BC--docs">
          design.digital.go.jp
        </a>
      </li>
      <li>
        Material Design 3：<a href="https://m3.material.io/">m3.material.io</a>
      </li>
      <li>
        WCAG 2.2：
        <a href="https://www.w3.org/TR/WCAG22/">w3.org/TR/WCAG22</a>
      </li>
    </ul>
  </section>
);

export default {
  title: "Foundations/Color",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "色はPrimitiveとSemanticの2層で持ちます。\n部品はSemanticだけを参照します。",
      },
    },
    layout: "fullscreen",
  },
};

export const Primitive = {
  render: () => <PrimitiveSection />,
};

export const Semantic = {
  render: () => <SemanticSection />,
};

export const Fixed = {
  render: () => <FixedSection />,
};

export const Flexibility = {
  render: () => <FlexibilitySection />,
};

export const Code = {
  render: () => <CodeSection />,
};
