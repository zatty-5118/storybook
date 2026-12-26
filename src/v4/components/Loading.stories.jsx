import { useId } from "react";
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

const sansFamily =
  '"Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", "Yu Gothic", Meiryo, sans-serif';

const cssSnippet = `.c-loading {
  color: var(--cl-text-primary);
  display: grid;
  gap: var(--sp-12);
  width: min(480px, 90vw);
}

.c-loading--center {
  justify-items: center;
  text-align: center;
}

.c-loading__label {
  font-weight: 700;
  line-height: 1.5;
  margin: 0;
}

.c-loading__description {
  color: var(--cl-text-secondary);
  line-height: 1.7;
  margin: 0;
}

.c-loading__spinner {
  animation: c-loading-spin 800ms linear infinite;
  border: 3px solid var(--cl-blue-100);
  border-radius: 50%;
  border-top-color: var(--cl-blue-600);
  box-sizing: border-box;
  height: 32px;
  width: 32px;
}

.c-loading--sm .c-loading__spinner {
  border-width: 2px;
  height: 20px;
  width: 20px;
}

.c-loading--lg .c-loading__spinner {
  border-width: 4px;
  height: 48px;
  width: 48px;
}

.c-loading--neutral .c-loading__spinner {
  border-color: var(--cl-gray-100);
  border-top-color: var(--cl-text-secondary);
}

@keyframes c-loading-spin {
  to {
    transform: rotate(360deg);
  }
}

.c-loading__skeleton {
  display: grid;
  gap: var(--sp-12);
  width: 100%;
}

.c-loading__bone {
  animation: c-loading-shimmer 1400ms linear infinite;
  background: linear-gradient(
    90deg,
    var(--cl-gray-100) 25%,
    var(--cl-gray-50) 50%,
    var(--cl-gray-100) 75%
  );
  background-size: 200% 100%;
  border-radius: var(--rd-control);
  display: block;
}

@keyframes c-loading-shimmer {
  to {
    background-position: -200% 0;
  }
}

.c-loading__progress-head {
  align-items: baseline;
  display: flex;
  gap: var(--sp-16);
  justify-content: space-between;
  width: 100%;
}

.c-loading__value {
  color: var(--cl-text-secondary);
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
  line-height: 1.5;
}

.c-loading__track {
  background: var(--cl-gray-100);
  border-radius: 9999px;
  height: 8px;
  overflow: hidden;
  position: relative;
  width: 100%;
}

.c-loading--sm .c-loading__track {
  height: 6px;
}

.c-loading--lg .c-loading__track {
  height: 12px;
}

.c-loading__bar {
  background: var(--cl-blue-600);
  border-radius: 9999px;
  height: 100%;
  transition: width var(--mo-toggle) var(--mo-ease-standard);
}

.c-loading--neutral .c-loading__bar {
  background: var(--cl-text-secondary);
}

.c-loading__bar--indeterminate {
  animation: c-loading-progress 1200ms var(--mo-ease-standard) infinite;
  left: 0;
  position: absolute;
  top: 0;
  width: 40%;
}

@keyframes c-loading-progress {
  from {
    transform: translateX(-100%);
  }

  to {
    transform: translateX(250%);
  }
}

.c-loading__sr-only {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}

@media (prefers-reduced-motion: reduce) {
  .c-loading__spinner {
    animation-duration: 1600ms;
  }

  .c-loading__bone,
  .c-loading__bar--indeterminate {
    animation: none;
  }

  .c-loading__bar {
    transition: none;
  }
}`;

const componentDescription = [
  "内容の読み込みや処理の待ち時間を示すための部品です。",
  "待ち時間が短い処理では、表示がちらつかないように遅れて出すか、表示自体を省きます。",
  "",
  "進み具合が分からない短い待ちには、Spinnerを使います。",
  "表示される内容の形が決まっている場合は、Skeletonで場所と形を先に示します。",
  "進み具合が数値で分かる場合は、Progressで割合を示します。",
  "",
  "何を待っているのかを、labelの文字でも示します。",
  "進み具合は色や動きだけでなく、割合の文字でも示します。",
  "読み上げではroleとaria-liveで状態を伝え、Progressではaria-valuenowで割合を伝えます。",
  "Skeletonの図形自体は読み上げの対象にしません。",
  "",
  "動きを減らす設定では、Spinnerをゆっくりにし、Skeletonと進み具合の分からないProgressの動きを止めます。",
  "待ち時間が長くなる場合は、止まっているように見せないために、進み具合や理由の案内を添えます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const spinnerSizes = {
  sm: { borderWidth: "2px", height: "20px", width: "20px" },
  md: { borderWidth: "3px", height: "32px", width: "32px" },
  lg: { borderWidth: "4px", height: "48px", width: "48px" },
};

const trackHeights = {
  sm: "6px",
  md: "8px",
  lg: "12px",
};

const skeletonScales = {
  sm: { avatar: "40px", gap: "8px", image: "120px", line: "14px", title: "20px" },
  md: { avatar: "48px", gap: "12px", image: "160px", line: "16px", title: "24px" },
  lg: { avatar: "56px", gap: "16px", image: "200px", line: "18px", title: "28px" },
};

const srOnlyStyle = {
  border: 0,
  clip: "rect(0 0 0 0)",
  height: "1px",
  margin: "-1px",
  overflow: "hidden",
  padding: 0,
  position: "absolute",
  whiteSpace: "nowrap",
  width: "1px",
};

const Bone = ({ height, radius = "8px", width = "100%" }) => (
  <span
    aria-hidden="true"
    className="c-loading__bone"
    style={{
      animation: "c-loading-shimmer 1400ms linear infinite",
      background:
        "linear-gradient(90deg, #eeeeee 25%, #f7f7f7 50%, #eeeeee 75%)",
      backgroundSize: "200% 100%",
      borderRadius: radius,
      display: "block",
      height,
      width,
    }}
  />
);

const Skeleton = ({ layout, size }) => {
  const scale = skeletonScales[size] || skeletonScales.md;
  const lines = (widths) => (
    <span style={{ display: "grid", gap: scale.gap }}>
      {widths.map((width, index) => (
        <Bone
          key={`${width}-${index}`}
          height={index === 0 ? scale.title : scale.line}
          width={width}
        />
      ))}
    </span>
  );

  if (layout === "list") {
    return (
      <span aria-hidden="true" style={{ display: "grid", gap: "16px", width: "100%" }}>
        {[0, 1, 2].map((row) => (
          <span
            key={row}
            style={{ alignItems: "center", display: "flex", gap: "12px" }}
          >
            <Bone height={scale.avatar} radius="50%" width={scale.avatar} />
            <span style={{ display: "grid", flex: 1, gap: scale.gap }}>
              <Bone height={scale.line} width={row === 1 ? "55%" : "70%"} />
              <Bone height={scale.line} width={row === 2 ? "45%" : "90%"} />
            </span>
          </span>
        ))}
      </span>
    );
  }

  if (layout === "text") {
    return (
      <span aria-hidden="true" style={{ display: "grid", gap: scale.gap, width: "100%" }}>
        {lines(["45%", "100%", "100%", "88%", "62%"])}
      </span>
    );
  }

  return (
    <span aria-hidden="true" style={{ display: "grid", gap: scale.gap, width: "100%" }}>
      <Bone height={scale.image} radius="12px" />
      {lines(["60%", "100%", "85%", "45%"])}
    </span>
  );
};

const Loading = ({
  variant = "spinner",
  label = "読み込んでいます",
  description = "少しお待ちください。",
  size = "md",
  layout = "card",
  value = 65,
  indeterminate = false,
  showLabel = true,
  showValue = true,
  tone = "primary",
  align = "center",
}) => {
  const generatedId = useId().replaceAll(":", "");
  const descriptionId = description ? `c-loading-${generatedId}` : undefined;
  const clampedValue = Math.min(100, Math.max(0, Number(value) || 0));
  const accent = tone === "neutral" ? "#666666" : "#227fb4";
  const spinnerTrack = tone === "neutral" ? "#eeeeee" : "#d7e7f0";
  const labelStyle = showLabel
    ? { fontWeight: 700, lineHeight: 1.5, margin: 0 }
    : srOnlyStyle;
  const descriptionStyle = showLabel
    ? { color: "#666666", lineHeight: 1.7, margin: 0 }
    : srOnlyStyle;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={label}
      aria-describedby={descriptionId}
      style={{
        alignItems: align === "center" ? "center" : "stretch",
        boxSizing: "border-box",
        color: "#333333",
        display: "grid",
        fontFamily: sansFamily,
        fontSize: "16px",
        gap: "12px",
        justifyItems: align === "center" ? "center" : "start",
        textAlign: align === "center" ? "center" : "left",
        width: "min(480px, 90vw)",
      }}
    >
      <style>
        {`@keyframes c-loading-spin { to { transform: rotate(360deg); } }
@keyframes c-loading-shimmer { to { background-position: -200% 0; } }
@keyframes c-loading-progress { from { transform: translateX(-100%); } to { transform: translateX(250%); } }
@media (prefers-reduced-motion: reduce) {
  .c-loading__spinner { animation-duration: 1600ms !important; }
  .c-loading__bone, .c-loading__bar--indeterminate { animation: none !important; }
  .c-loading__bar { transition: none !important; }
}`}
      </style>

      {variant === "spinner" ? (
        <>
          <span
            aria-hidden="true"
            className="c-loading__spinner"
            style={{
              animation: "c-loading-spin 800ms linear infinite",
              borderColor: spinnerTrack,
              borderRadius: "50%",
              borderStyle: "solid",
              borderTopColor: accent,
              boxSizing: "border-box",
              display: "block",
              ...(spinnerSizes[size] || spinnerSizes.md),
            }}
          />
          <p style={labelStyle}>{label}</p>
          {description ? (
            <p id={descriptionId} style={descriptionStyle}>
              {description}
            </p>
          ) : null}
        </>
      ) : null}

      {variant === "skeleton" ? (
        <>
          <p style={labelStyle}>{label}</p>
          {description ? (
            <p id={descriptionId} style={descriptionStyle}>
              {description}
            </p>
          ) : null}
          <Skeleton layout={layout} size={size} />
        </>
      ) : null}

      {variant === "progress" ? (
        <>
          <span
            style={{
              alignItems: "baseline",
              display: "flex",
              gap: "16px",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <span style={labelStyle}>{label}</span>
            {showValue && !indeterminate ? (
              <span
                aria-hidden="true"
                style={{
                  color: "#666666",
                  flexShrink: 0,
                  fontVariantNumeric: "tabular-nums",
                  lineHeight: 1.5,
                }}
              >
                {clampedValue}%
              </span>
            ) : null}
          </span>
          <span
            role="progressbar"
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={indeterminate ? undefined : clampedValue}
            aria-valuetext={indeterminate ? undefined : `${clampedValue}%`}
            style={{
              background: "#eeeeee",
              borderRadius: "9999px",
              display: "block",
              height: trackHeights[size] || trackHeights.md,
              overflow: "hidden",
              position: "relative",
              width: "100%",
            }}
          >
            <span
              aria-hidden="true"
              className={
                indeterminate
                  ? "c-loading__bar c-loading__bar--indeterminate"
                  : "c-loading__bar"
              }
              style={{
                animation: indeterminate
                  ? "c-loading-progress 1200ms cubic-bezier(0.22, 1, 0.36, 1) infinite"
                  : undefined,
                background: accent,
                borderRadius: "9999px",
                display: "block",
                height: "100%",
                left: indeterminate ? 0 : undefined,
                position: indeterminate ? "absolute" : undefined,
                top: indeterminate ? 0 : undefined,
                transition: indeterminate
                  ? undefined
                  : "width 250ms cubic-bezier(0.22, 1, 0.36, 1)",
                width: indeterminate ? "40%" : `${clampedValue}%`,
              }}
            />
          </span>
          {description ? (
            <p id={descriptionId} style={descriptionStyle}>
              {description}
            </p>
          ) : null}
        </>
      ) : null}
    </div>
  );
};

const loadingCode = ({
  variant = "spinner",
  label = "読み込んでいます",
  description = "少しお待ちください。",
  size = "md",
  layout = "card",
  value = 65,
  indeterminate = false,
  showLabel = true,
  showValue = true,
  tone = "primary",
  align = "center",
} = {}) =>
  [
    "<Loading",
    `  variant=${JSON.stringify(variant)}`,
    `  label=${JSON.stringify(label)}`,
    `  description=${JSON.stringify(description)}`,
    `  size=${JSON.stringify(size)}`,
    `  layout=${JSON.stringify(layout)}`,
    `  value={${Number(value) || 0}}`,
    `  indeterminate={${indeterminate}}`,
    `  showLabel={${showLabel}}`,
    `  showValue={${showValue}}`,
    `  tone=${JSON.stringify(tone)}`,
    `  align=${JSON.stringify(align)}`,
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
  title: "Components/Loading",
  component: Loading,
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
    variant: {
      control: "select",
      options: ["spinner", "skeleton", "progress"],
      description: "待ち時間の示し方です。",
    },
    label: {
      control: "text",
      description: "何を待っているのかを示す文言です。",
    },
    description: {
      control: "text",
      description: "待ち時間に添える補足です。空文字では表示しません。",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "SpinnerとSkeletonとProgressの大きさです。",
    },
    layout: {
      control: "select",
      options: ["card", "list", "text"],
      description: "Skeletonで先に示す内容の形です。",
    },
    value: {
      control: { type: "range", min: 0, max: 100, step: 1 },
      description: "Progressの進み具合を0から100で示します。",
    },
    indeterminate: {
      control: "boolean",
      description: "Progressの進み具合が分からない状態にするかどうかです。",
    },
    showLabel: {
      control: "boolean",
      description: "文言を画面に表示するかどうかです。読み上げには残します。",
    },
    showValue: {
      control: "boolean",
      description: "Progressの割合を文字で表示するかどうかです。",
    },
    tone: {
      control: "select",
      options: ["primary", "neutral"],
      description: "SpinnerとProgressの色の強さです。",
    },
    align: {
      control: "select",
      options: ["center", "left"],
      description: "文言と図形の寄せ方です。",
    },
  },
  args: {
    variant: "spinner",
    label: "読み込んでいます",
    description: "少しお待ちください。",
    size: "md",
    layout: "card",
    value: 65,
    indeterminate: false,
    showLabel: true,
    showValue: true,
    tone: "primary",
    align: "center",
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで示し方と大きさと進み具合を切り替えて確認します。\nProgressでは、valueを動かすと割合の文字と帯の長さが連動します。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => loadingCode(storyContext.args),
      },
    },
  },
};

export const Variants = {
  render: () => (
    <div style={sectionStyle}>
      <Loading />
      <Loading
        variant="skeleton"
        label="お知らせを読み込んでいます"
        description=""
        align="left"
      />
      <Loading
        variant="progress"
        label="ファイルを送信しています"
        description="終わるまで画面を閉じないでください。"
        value={65}
        align="left"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "進み具合が分からない短い待ちには、Spinnerを使います。\n表示される内容の形が決まっている場合は、Skeletonで場所と形を先に示します。\n進み具合が数値で分かる場合は、Progressで割合を示します。",
      },
      source: {
        code: [
          loadingCode(),
          loadingCode({
            variant: "skeleton",
            label: "お知らせを読み込んでいます",
            description: "",
            align: "left",
          }),
          loadingCode({
            variant: "progress",
            label: "ファイルを送信しています",
            description: "終わるまで画面を閉じないでください。",
            value: 65,
            align: "left",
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
      <Loading
        variant="progress"
        label="処理しています"
        description="終わるまで少しお待ちください。"
        indeterminate
        showValue={false}
        align="left"
      />
      <Loading
        variant="progress"
        label="送信が完了しました"
        description=""
        value={100}
        align="left"
      />
      <Loading
        label="保存しています"
        description=""
        size="sm"
        showLabel={false}
        align="left"
      />
      <Loading
        variant="skeleton"
        label="記事を読み込んでいます"
        description=""
        layout="text"
        align="left"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "進み具合が分からない場合は、割合を出さずに処理中であることを示します。\n完了した場合は、割合だけでなく完了したことを文字で示します。\n文言を画面に出さない場合も、読み上げには何を待っているのかを残します。",
      },
      source: {
        code: [
          loadingCode({
            variant: "progress",
            label: "処理しています",
            description: "終わるまで少しお待ちください。",
            indeterminate: true,
            showValue: false,
            align: "left",
          }),
          loadingCode({
            variant: "progress",
            label: "送信が完了しました",
            description: "",
            value: 100,
            align: "left",
          }),
          loadingCode({
            label: "保存しています",
            description: "",
            size: "sm",
            showLabel: false,
            align: "left",
          }),
          loadingCode({
            variant: "skeleton",
            label: "記事を読み込んでいます",
            description: "",
            layout: "text",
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
      <Loading
        variant="skeleton"
        label="お知らせを読み込んでいます"
        description=""
        layout="list"
        align="left"
      />
      <Loading
        variant="progress"
        label="写真を送信しています"
        description="sample.jpgを送信しています。"
        value={42}
        align="left"
      />
      <Loading
        label="保存しています"
        description=""
        size="sm"
        tone="neutral"
        align="left"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "一覧や記事の読み込みでは、Skeletonで表示される形を先に示します。\n送信や変換のように進み具合が分かる処理では、Progressで割合を示します。\n保存のような短い処理では、小さいSpinnerと文言で示します。",
      },
      source: {
        code: [
          loadingCode({
            variant: "skeleton",
            label: "お知らせを読み込んでいます",
            description: "",
            layout: "list",
            align: "left",
          }),
          loadingCode({
            variant: "progress",
            label: "写真を送信しています",
            description: "sample.jpgを送信しています。",
            value: 42,
            align: "left",
          }),
          loadingCode({
            label: "保存しています",
            description: "",
            size: "sm",
            tone: "neutral",
            align: "left",
          }),
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};
