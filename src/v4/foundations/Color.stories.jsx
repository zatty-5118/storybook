const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200];

const primitiveGroups = [
  ["Blue", "blue", ["#f2f6fd", "#e4edfb", "#c8dbf9", "#a1c2f7", "#71a3f4", "#4786eb", "#226ce2", "#1e5bbd", "#1d4d9a", "#1b3f79", "#18335e", "#132643", "#0f1b2e"]],
  ["Light Blue", "light-blue", ["#f1f9fd", "#e3f4fc", "#c6eafb", "#9eddfa", "#6eccf7", "#42b9f0", "#1da7e7", "#1a8cc2", "#1a749e", "#185c7c", "#164860", "#123545", "#0e252f"]],
  ["Cyan", "cyan", ["#f2fcfd", "#e4f9fb", "#c8f3f9", "#a1edf7", "#71e4f4", "#47d8eb", "#22cbe2", "#1eaabd", "#1d8c9a", "#1b6e79", "#18555e", "#133e43", "#0f2b2e"]],
  ["Green", "green", ["#f3fcf7", "#e7f9ee", "#cef3dd", "#abedc6", "#81e4aa", "#5ad88f", "#39cb76", "#31aa64", "#2c8c54", "#266e44", "#205536", "#193e28", "#132b1d"]],
  ["Lime", "lime", ["#f8fcf3", "#f2f9e6", "#e4f5cc", "#d3f0a8", "#bde87d", "#a7dd55", "#92d133", "#7baf2c", "#668f28", "#527123", "#40571e", "#2f3f18", "#212b12"]],
  ["Yellow", "yellow", ["#fefbf1", "#fdf8e3", "#fcf1c5", "#fce99c", "#fbde6a", "#f5d03d", "#edc217", "#c6a315", "#a28616", "#7f6a15", "#625214", "#463b11", "#30290d"]],
  ["Orange", "orange", ["#fdf7f1", "#fcefe3", "#fbdfc6", "#fbc99d", "#f9ae6c", "#f29340", "#ea7b1b", "#c36818", "#9f5718", "#7d4717", "#603815", "#452a11", "#2f1d0e"]],
  ["Red", "red", ["#fdf3f2", "#fbe6e5", "#f8ccc9", "#f5a9a3", "#f07d75", "#e7564b", "#dc3428", "#b82d23", "#972921", "#76231e", "#5b1e1a", "#421815", "#2d1210"]],
  ["Magenta", "magenta", ["#fcf2f9", "#fae5f2", "#f6cbe6", "#f2a6d6", "#ec79c2", "#e250ac", "#d62e99", "#b42880", "#93256a", "#742055", "#591c43", "#401631", "#2c1122"]],
  ["Purple", "purple", ["#f6f3fc", "#ede6f9", "#dbccf5", "#c2a8f0", "#a47de8", "#8755dd", "#6d33d1", "#5c2caf", "#4e288f", "#402371", "#331e57", "#26183f", "#1b122b"]],
  ["Solid Gray", "solid-gray", ["#f7f7f8", "#efeff1", "#dfe0e2", "#c9cbcf", "#aeb1b7", "#93979f", "#7b8089", "#686c73", "#575a60", "#47494d", "#383a3d", "#2a2b2d", "#1d1e20"]],
];

const semanticGroups = [
  ["Success", [["Success 1", "#146c2e"], ["Success 2", "#e3f5e8"]]],
  ["Error", [["Error 1", "#b3261e"], ["Error 2", "#fde8e8"]]],
  ["Warning", [["Warning 1", "#8a5a00"], ["Warning 2", "#fef3c7"]]],
];

const pageStyle = {
  fontFamily: "sans-serif",
  lineHeight: 1.7,
  margin: "0 auto",
  maxWidth: "880px",
  padding: "24px",
};

const h1Style = {
  fontSize: "40px",
  fontWeight: 700,
  lineHeight: 1.3,
  margin: "0 0 16px",
};

const h2Style = {
  fontSize: "28px",
  fontWeight: 700,
  lineHeight: 1.4,
  margin: "56px 0 12px",
};

const h3Style = {
  fontSize: "20px",
  fontWeight: 700,
  lineHeight: 1.5,
  margin: "40px 0 16px",
};

const gridStyle = {
  display: "grid",
  gap: "24px 16px",
  gridTemplateColumns: "repeat(8, minmax(0, 64px))",
};

const labelStyle = {
  fontSize: "13px",
  lineHeight: 1.5,
  margin: "0 0 6px",
};

const swatchStyle = (value) => ({
  background: value,
  border: "1px solid #d8d8d8",
  boxSizing: "border-box",
  height: "80px",
  width: "100%",
});

const SwatchItem = ({ label, value }) => (
  <div>
    <p style={labelStyle}>
      <strong>{label}</strong>
      <br />
      {value.toUpperCase()}
    </p>
    <div style={swatchStyle(value)} />
  </div>
);

const PrimitiveColorSection = () => (
  <>
    <h2 style={h2Style}>Primitive Color</h2>
    <p style={{ margin: 0 }}>
      主要な色相ごとに、50から1200までの階段を持ちます。
    </p>
    {primitiveGroups.map(([name, slug, values]) => (
      <section key={slug}>
        <h3 style={h3Style}>{name}</h3>
        <div style={gridStyle}>
          {values.map((value, index) => (
            <SwatchItem key={steps[index]} label={steps[index]} value={value} />
          ))}
        </div>
      </section>
    ))}
  </>
);

const SemanticColorSection = () => (
  <>
    <h2 style={h2Style}>Semantic Color</h2>
    <p style={{ margin: 0 }}>
      状態を表す色は、意味ごとに2色を持ちます。
    </p>
    {semanticGroups.map(([name, colors]) => (
      <section key={name}>
        <h3 style={h3Style}>{name}</h3>
        <div style={gridStyle}>
          {colors.map(([label, value]) => (
            <SwatchItem key={label} label={label} value={value} />
          ))}
        </div>
      </section>
    ))}
  </>
);

const ColorDocsPage = () => (
  <main style={pageStyle}>
    <h1 style={h1Style}>Color</h1>
    <p style={{ margin: 0 }}>
      色はPrimitive ColorとSemantic Colorの2層で持ちます。
      <br />
      プライマリーカラーはサイトごとに決めるため、ここには主要な色の見本だけを載せます。
    </p>
    <PrimitiveColorSection />
    <SemanticColorSection />
  </main>
);

const cssCode = [
  ":root {",
  ...primitiveGroups.flatMap(([, slug, values]) =>
    values.map((value, index) => `  --color-${slug}-${steps[index]}: ${value};`),
  ),
  "",
  "  --color-success-1: #146c2e;",
  "  --color-success-2: #e3f5e8;",
  "  --color-error-1: #b3261e;",
  "  --color-error-2: #fde8e8;",
  "  --color-warning-1: #8a5a00;",
  "  --color-warning-2: #fef3c7;",
  "}",
].join("\n");

const CodeSection = () => (
  <main style={pageStyle}>
    <h1 style={h1Style}>Color</h1>
    <pre
      style={{
        background: "#f6f6f6",
        border: "1px solid #e5e5e5",
        color: "#222222",
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
        fontSize: "12px",
        lineHeight: 1.6,
        margin: 0,
        overflowX: "auto",
        padding: "12px 16px",
        tabSize: 2,
        whiteSpace: "pre",
      }}
    >
      <code style={{ fontFamily: "inherit", whiteSpace: "inherit" }}>
        {cssCode}
      </code>
    </pre>
  </main>
);

export default {
  title: "Foundations/Color",
  tags: ["autodocs"],
  parameters: {
    docs: {
      page: ColorDocsPage,
    },
    layout: "fullscreen",
  },
};

export const PrimitiveColor = {
  render: () => (
    <main style={pageStyle}>
      <PrimitiveColorSection />
    </main>
  ),
};

export const SemanticColor = {
  render: () => (
    <main style={pageStyle}>
      <SemanticColorSection />
    </main>
  ),
};

export const Code = {
  render: () => <CodeSection />,
};
