import { useEffect, useId, useRef, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, Clock } from "lucide-react";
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

const cssSnippet = `.c-date {
  display: grid;
  gap: var(--sp-8);
}

.c-date__label {
  color: var(--cl-text-primary);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.c-date__required {
  color: var(--cl-error-default);
  font-weight: 700;
  margin-left: var(--sp-4);
}

.c-date__field {
  align-items: stretch;
  background: var(--cl-white-50);
  border: 1px solid var(--cl-border-strong);
  border-radius: var(--rd-control);
  box-sizing: border-box;
  display: flex;
  min-height: 44px;
  overflow: hidden;
}

.c-date__icon-button {
  align-items: center;
  background: transparent;
  border: none;
  color: var(--cl-text-secondary);
  cursor: pointer;
  display: flex;
  flex: 0 0 44px;
  justify-content: center;
  min-height: 44px;
  padding: 0;
  width: 44px;
}

.c-date__control {
  background: var(--cl-white-50);
  border: 1px solid var(--cl-border-strong);
  border-radius: var(--rd-control);
  box-sizing: border-box;
  color: var(--cl-text-primary);
  font: inherit;
  font-size: 16px;
  line-height: 1.5;
  min-height: 44px;
  flex: 1 1 auto;
  min-width: 0;
  padding: 9px var(--sp-4) 9px var(--sp-12);
  transition:
    border-color var(--mo-response) var(--mo-ease-standard),
    box-shadow var(--mo-response) var(--mo-ease-standard);
  width: 100%;
}

.c-date__control::-webkit-calendar-picker-indicator {
  display: none;
}

.c-date__control:hover:not(:disabled):not([readonly]) {
  border-color: var(--cl-text-secondary);
}

.c-date__control:focus {
  border-color: var(--cl-focus-ring);
  box-shadow: 0 0 0 3px rgb(34 127 180 / 0.18);
  outline: 2px solid var(--cl-focus-ring);
  outline-offset: 1px;
}

.c-date__control:disabled {
  background: var(--cl-gray-50);
  border-color: var(--cl-border-default);
  color: var(--cl-text-disabled);
  cursor: not-allowed;
}

.c-date__control[readonly] {
  background: var(--cl-gray-50);
}

.c-date--error .c-date__field {
  position: relative;
}

.c-date__icon {
  color: var(--cl-text-secondary);
  pointer-events: none;
  position: absolute;
  right: var(--sp-12);
  top: 50%;
  transform: translateY(-50%);
}

.c-date__control {
  border-color: var(--cl-error-default);
}

.c-date--error .c-date__control:focus {
  box-shadow: 0 0 0 3px rgb(236 0 0 / 0.14);
  outline-color: var(--cl-error-default);
}

.c-date__hint {
  color: var(--cl-text-secondary);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.c-date__error {
  color: var(--cl-error-default);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.7;
  margin: 0;
}

.c-date__popover {
  background: var(--cl-white-50);
  border: 1px solid var(--cl-border-default);
  border-radius: var(--rd-card);
  box-shadow: var(--sh-lg);
  box-sizing: border-box;
  padding: var(--sp-12);
  position: absolute;
  right: 0;
  top: calc(100% + var(--sp-8));
  width: min(320px, 90vw);
  z-index: var(--z-dropdown);
}

.c-date__calendar-head {
  align-items: center;
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--sp-8);
}

.c-date__calendar-nav {
  align-items: center;
  background: transparent;
  border: none;
  border-radius: var(--rd-control);
  cursor: pointer;
  display: flex;
  height: 44px;
  justify-content: center;
  width: 44px;
}

.c-date__calendar-grid {
  display: grid;
  gap: var(--sp-4);
  grid-template-columns: repeat(7, 1fr);
}

.c-date__calendar-day {
  background: transparent;
  border: none;
  border-radius: var(--rd-control);
  cursor: pointer;
  font: inherit;
  min-height: 44px;
}

.c-date__calendar-day--selected {
  background: var(--cl-focus-ring);
  color: var(--cl-text-inverse);
  font-weight: 700;
}

@media (prefers-reduced-motion: reduce) {
  .c-date__field {
  position: relative;
}

.c-date__icon {
  color: var(--cl-text-secondary);
  pointer-events: none;
  position: absolute;
  right: var(--sp-12);
  top: 50%;
  transform: translateY(-50%);
}

.c-date__control {
    transition: none;
  }
}`;

const componentDescription = [
  "日付や時刻を入力するための部品です。",
  "入力欄と右側のアイコンのどちらを押しても、同じ選ぶ画面が開きます。",
  "ブラウザー標準の選ぶ画面は使わず、見た目と操作を統一します。",
  "",
  "入力欄の高さは44px以上にし、文字は16pxにします。",
  "必須は色だけでなく「必須」の文字でも示します。",
  "選べる範囲や形式は、補足として入力欄の下に置きます。",
  "",
  "初期値と範囲は、種類に合う形式で指定します。",
  "日付は2026-12-25、時刻は09:30の形式で指定します。",
  "",
  "エラーは入力欄の近くに置き、理由と直し方を示します。",
  "エラー時はaria-invalidとaria-describedbyで入力欄と結び付けます。",
  "",
  "名前はFLOCSSのComponentとして付けます。",
  "色と角丸と余白と速さは、Foundationsのトークンを参照します。",
].join("\n");

const wrapperStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "8px",
  maxWidth: "360px",
  width: "100%",
};

const labelStyle = {
  color: "#333333",
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: 1.5,
};

const controlStyle = {
  background: "#ffffff",
  border: "1px solid #999999",
  borderRadius: "8px",
  boxSizing: "border-box",
  color: "#333333",
  fontFamily: sansFamily,
  fontSize: "16px",
  lineHeight: 1.5,
  minHeight: "44px",
  padding: "9px 4px 9px 12px",
  transition:
    "border-color 150ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 150ms cubic-bezier(0.22, 1, 0.36, 1)",
  width: "100%",
};

const hintStyle = {
  color: "#666666",
  fontSize: "14px",
  lineHeight: 1.7,
  margin: 0,
};

const errorStyle = {
  color: "#ec0000",
  fontSize: "14px",
  fontWeight: 700,
  lineHeight: 1.7,
  margin: 0,
};

const InputDate = ({
  type = "date",
  label = "日付",
  defaultValue = "2026-12-25",
  min = "",
  max = "",
  required = false,
  disabled = false,
  readOnly = false,
  hint = "",
  error = "",
  state = "default",
}) => {
  const generatedId = useId().replaceAll(":", "");
  const inputRef = useRef(null);
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const parseDate = (v) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(v || "");
    return m ? { year: Number(m[1]), month: Number(m[2]) - 1, day: Number(m[3]) } : null;
  };
  const initial = parseDate(defaultValue) || { year: 2026, month: 11, day: 25 };
  const [view, setView] = useState({ year: initial.year, month: initial.month });
  useEffect(() => {
    setValue(defaultValue);
    const parsed = parseDate(defaultValue);
    if (parsed) setView({ year: parsed.year, month: parsed.month });
    setOpen(false);
  }, [defaultValue, type]);
  const openPicker = (event) => {
    event?.preventDefault();
    if (disabled || readOnly) return;
    const parsed = parseDate(value) || initial;
    setView({ year: parsed.year, month: parsed.month });
    setOpen((prev) => !prev);
  };
  const selectDay = (day) => {
    const mm = String(view.month + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    const datePart = `${view.year}-${mm}-${dd}`;
    const timePart = type === "datetime-local" ? (value.split("T")[1] || "09:30") : "";
    if (type === "week") {
      const d = new Date(Date.UTC(view.year, view.month, day));
      const dayNum = d.getUTCDay() || 7;
      d.setUTCDate(d.getUTCDate() + 4 - dayNum);
      const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
      const week = Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
      setValue(`${d.getUTCFullYear()}-W${String(week).padStart(2, "0")}`);
    } else {
      setValue(type === "datetime-local" ? `${datePart}T${timePart}` : datePart);
    }
    setOpen(false);
    inputRef.current?.focus();
  };
  const moveMonth = (diff) => {
    setView((prev) => {
      const d = new Date(prev.year, prev.month + diff, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  };
  const firstWeekday = new Date(view.year, view.month, 1).getDay();
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
  const selected = parseDate(value);
  const isOutOfRange = (day) => {
    const iso = `${view.year}-${String(view.month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const minDate = (min || "").slice(0, 10);
    const maxDate = (max || "").slice(0, 10);
    return Boolean((minDate && iso < minDate) || (maxDate && iso > maxDate));
  };
  const inputId = `c-date-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  const stateStyle =
    state === "focus"
      ? {
          borderColor: error ? "#ec0000" : "#227fb4",
          boxShadow: error
            ? "0 0 0 3px rgb(236 0 0 / 0.14)"
            : "0 0 0 3px rgb(34 127 180 / 0.18)",
          outline: `2px solid ${error ? "#ec0000" : "#227fb4"}`,
          outlineOffset: "1px",
        }
      : {};

  return (
    <div style={{ ...wrapperStyle, position: "relative" }}>
      <label htmlFor={inputId} style={labelStyle}>
        {label}
        {required ? (
          <span style={{ color: "#ec0000", marginLeft: "4px" }}>必須</span>
        ) : null}
      </label>
      <div style={{ alignItems:"stretch", background: disabled ? "#f7f7f7" : "#ffffff", border:`1px solid ${error ? "#ec0000" : "#999999"}`, borderRadius:"8px", boxSizing:"border-box", display:"flex", minHeight:"44px", overflow:"hidden", width:"100%", ...stateStyle }}>
        <style>
          {`.c-date__control::-webkit-calendar-picker-indicator { display: none; }`}
        </style>
        <input
          className="c-date__control"
        id={inputId}
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        min={min || undefined}
        max={max || undefined}
        required={required}
        disabled={disabled}
        readOnly
        onClick={openPicker}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        ref={inputRef}
        style={{
          ...controlStyle,
          background:"transparent",
          border:"none",
          borderRadius:0,
          flex:"1 1 auto",
          minWidth:0,
          outline:"none",
          ...(error ? { borderColor: "#ec0000" } : {}),
          ...(disabled
            ? {
                background: "#f7f7f7",
                borderColor: "#dddddd",
                color: "#999999",
                cursor: "not-allowed",
              }
            : {}),
          ...(readOnly ? { background: "#f7f7f7" } : {}),
          }}
        />
        <button type="button" aria-label={type === "time" ? "時刻を選ぶ" : "カレンダーを開く"} aria-expanded={open} aria-haspopup="dialog" disabled={disabled || readOnly} onClick={openPicker} style={{ alignItems:"center", background:"transparent", border:"none", color: disabled ? "#999999" : "#666666", cursor: disabled || readOnly ? "not-allowed" : "pointer", WebkitTapHighlightColor: "transparent", touchAction: "manipulation", display:"flex", flex:"0 0 44px", justifyContent:"center", minHeight:"44px", padding:0, width:"44px" }}>
          {type === "time" ? (
            <Clock size={20} strokeWidth={2} />
          ) : (
            <Calendar size={20} strokeWidth={2} />
          )}
        </button>
      </div>
      {open ? (
        <div role="dialog" aria-label="カレンダー" style={{ background:"#ffffff", border:"1px solid #dddddd", borderRadius:"12px", boxShadow:"0 12px 32px rgb(0 0 0 / 0.16)", boxSizing:"border-box", padding:"12px", position:"absolute", right:0, top:"calc(100% + 8px)", width:"min(320px, 90vw)", zIndex:100 }}>
          {type === "time" ? (
            <div>
              <strong style={{ color:"#333333", display:"block", fontSize:"16px", marginBottom:"8px", textAlign:"center" }}>時刻を選ぶ</strong>
              <div style={{ display:"grid", gap:"8px", gridTemplateColumns:"1fr 1fr" }}>
                <label style={{ color:"#666666", fontSize:"14px" }}>時
                  <select aria-label="時" value={(value.split(":")[0] || "09")} onChange={(e)=>setValue(`${e.target.value}:${value.split(":")[1] || "30"}`)} style={{ display:"block", fontSize:"16px", minHeight:"44px", width:"100%" }}>
                    {Array.from({length:24},(_,i)=>String(i).padStart(2,"0")).map((h)=><option key={h} value={h}>{h}</option>)}
                  </select>
                </label>
                <label style={{ color:"#666666", fontSize:"14px" }}>分
                  <select aria-label="分" value={(value.split(":")[1] || "30")} onChange={(e)=>setValue(`${value.split(":")[0] || "09"}:${e.target.value}`)} style={{ display:"block", fontSize:"16px", minHeight:"44px", width:"100%" }}>
                    {Array.from({length:12},(_,i)=>String(i*5).padStart(2,"0")).map((m)=><option key={m} value={m}>{m}</option>)}
                  </select>
                </label>
              </div>
            </div>
          ) : type === "month" ? (
            <div>
              <div style={{ alignItems:"center", display:"flex", justifyContent:"space-between", marginBottom:"8px" }}>
                <button type="button" aria-label="前の年" onClick={() => setView((prev)=>({ ...prev, year: prev.year - 1 }))} style={{ alignItems:"center", background:"transparent", border:"none", borderRadius:"8px", cursor:"pointer", display:"flex", height:"44px", justifyContent:"center", width:"44px" }}><ChevronLeft size={20} /></button>
                <strong style={{ color:"#333333", fontSize:"16px" }}>{view.year}年</strong>
                <button type="button" aria-label="次の年" onClick={() => setView((prev)=>({ ...prev, year: prev.year + 1 }))} style={{ alignItems:"center", background:"transparent", border:"none", borderRadius:"8px", cursor:"pointer", display:"flex", height:"44px", justifyContent:"center", width:"44px" }}><ChevronRight size={20} /></button>
              </div>
              <div style={{ display:"grid", gap:"4px", gridTemplateColumns:"repeat(3, 1fr)" }}>
                {Array.from({length:12},(_,i)=>i+1).map((m)=>{
                  const iso=`${view.year}-${String(m).padStart(2,"0")}`;
                  const out=Boolean((min && iso < min.slice(0,7)) || (max && iso > max.slice(0,7)));
                  const sel=value===iso;
                  return <button key={m} type="button" disabled={out} aria-pressed={sel} onClick={()=>{setValue(iso);setOpen(false);inputRef.current?.focus();}} style={{ background:sel?"#227fb4":"transparent", border:"none", borderRadius:"8px", color:out?"#999999":sel?"#ffffff":"#333333", cursor:out?"not-allowed":"pointer", fontFamily:sansFamily, fontSize:"16px", fontWeight:sel?700:400, minHeight:"44px" }}>{m}月</button>;
                })}
              </div>
            </div>
          ) : (<>
          <div style={{ alignItems:"center", display:"flex", justifyContent:"space-between", marginBottom:"8px" }}>
            <button type="button" aria-label="前の月" onClick={() => moveMonth(-1)} style={{ alignItems:"center", background:"transparent", border:"none", borderRadius:"8px", cursor:"pointer", display:"flex", height:"44px", justifyContent:"center", width:"44px" }}><ChevronLeft size={20} /></button>
            <strong style={{ color:"#333333", fontSize:"16px" }}>{view.year}年{view.month + 1}月</strong>
            <button type="button" aria-label="次の月" onClick={() => moveMonth(1)} style={{ alignItems:"center", background:"transparent", border:"none", borderRadius:"8px", cursor:"pointer", display:"flex", height:"44px", justifyContent:"center", width:"44px" }}><ChevronRight size={20} /></button>
          </div>
          <div style={{ display:"grid", gap:"4px", gridTemplateColumns:"repeat(7, 1fr)", textAlign:"center" }}>
            {["日","月","火","水","木","金","土"].map((d) => <span key={d} style={{ color:"#666666", fontSize:"12px", fontWeight:700, padding:"4px 0" }}>{d}</span>)}
            {Array.from({ length: firstWeekday }).map((_, i) => <span key={`blank-${i}`} />)}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
              const isSelected = selected && selected.year === view.year && selected.month === view.month && selected.day === day;
              const out = isOutOfRange(day);
              return (
                <button key={day} type="button" disabled={out} aria-pressed={Boolean(isSelected)} onClick={() => selectDay(day)} style={{ background:isSelected ? "#227fb4" : "transparent", border:"none", borderRadius:"8px", color:out ? "#999999" : isSelected ? "#ffffff" : "#333333", cursor:out ? "not-allowed" : "pointer", fontFamily:sansFamily, fontSize:"16px", fontWeight:isSelected ? 700 : 400, minHeight:"44px", padding:0 }}>{day}</button>
              );
            })}
          </div>
          </>)}
          <button type="button" onClick={() => setOpen(false)} style={{ background:"transparent", border:"none", color:"#227fb4", cursor:"pointer", fontFamily:sansFamily, fontSize:"14px", fontWeight:700, minHeight:"44px", width:"100%" }}>閉じる</button>
        </div>
      ) : null}
      {hint ? (
        <p id={hintId} style={hintStyle}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} style={errorStyle}>
          {error}
        </p>
      ) : null}
    </div>
  );
};

const dateCode = ({
  type = "date",
  label = "日付",
  defaultValue = "2026-12-25",
  min = "",
  max = "",
  required = false,
  disabled = false,
  readOnly = false,
  hint = "",
  error = "",
} = {}) =>
  [
    "<InputDate",
    `  type=${JSON.stringify(type)}`,
    `  label=${JSON.stringify(label)}`,
    `  defaultValue=${JSON.stringify(defaultValue)}`,
    `  min=${JSON.stringify(min)}`,
    `  max=${JSON.stringify(max)}`,
    `  required={${required}}`,
    `  disabled={${disabled}}`,
    `  readOnly={${readOnly}}`,
    `  hint=${JSON.stringify(hint)}`,
    `  error=${JSON.stringify(error)}`,
    "/>",
  ].join("\n");

const sectionStyle = {
  display: "grid",
  fontFamily: sansFamily,
  gap: "24px",
  maxWidth: "360px",
  width: "100%",
};

const meta = {
  title: "Components/Input/Date",
  component: InputDate,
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
    type: {
      control: "select",
      options: ["date", "datetime-local", "month", "week", "time"],
      description: "入力の種類です。内容に合うtypeを使います。",
    },
    label: {
      control: "text",
      description: "入力欄の上に置くラベルです。",
    },
    defaultValue: {
      control: "text",
      description: "初期値です。種類に合う形式で指定します。",
    },
    min: {
      control: "text",
      description: "選べる範囲の下限です。種類に合う形式で指定します。",
    },
    max: {
      control: "text",
      description: "選べる範囲の上限です。種類に合う形式で指定します。",
    },
    required: {
      control: "boolean",
      description: "必須の入力です。",
    },
    disabled: {
      control: "boolean",
      description: "入力できない状態です。",
    },
    readOnly: {
      control: "boolean",
      description: "値は読めるが変更できない状態です。",
    },
    hint: {
      control: "text",
      description: "選べる範囲や形式を示す補足です。",
    },
    error: {
      control: "text",
      description: "理由と直し方を示すエラーメッセージです。",
    },
    state: {
      control: false,
      table: { disable: true },
    },
  },
  args: {
    type: "date",
    label: "日付",
    defaultValue: "2026-12-25",
    min: "",
    max: "",
    required: false,
    disabled: false,
    readOnly: false,
    hint: "",
    error: "",
  },
};

export default meta;

export const Default = {
  parameters: {
    docs: {
      description: {
        story:
          "Controlsで種類とラベルと状態を切り替えて確認します。\n種類を変えたら、初期値と範囲もその種類の形式に合わせます。\nShow codeはControlsの値に連動します。",
      },
      source: {
        language: "jsx",
        transform: (_code, storyContext) => dateCode(storyContext.args),
      },
    },
  },
};

export const Types = {
  render: () => (
    <div style={sectionStyle}>
      <InputDate
        type="date"
        label="日付"
        defaultValue="2026-12-25"
        hint="年月日を選んでください。"
      />
      <InputDate
        type="time"
        label="時刻"
        defaultValue="09:30"
        hint="時と分を選んでください。"
      />
      <InputDate
        type="datetime-local"
        label="日時"
        defaultValue="2026-12-25T09:30"
        hint="年月日と時刻を選んでください。"
      />
      <InputDate
        type="month"
        label="年月"
        defaultValue="2026-12"
        hint="年と月を選んでください。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "内容に合うtypeを使うと、選ぶための画面がその内容に合います。\n選ぶための画面の見た目はブラウザーによって異なります。\n初期値は種類に合う形式で指定します。",
      },
      source: {
        code: [
          dateCode({
            type: "date",
            label: "日付",
            defaultValue: "2026-12-25",
            hint: "年月日を選んでください。",
          }),
          dateCode({
            type: "time",
            label: "時刻",
            defaultValue: "09:30",
            hint: "時と分を選んでください。",
          }),
          dateCode({
            type: "datetime-local",
            label: "日時",
            defaultValue: "2026-12-25T09:30",
            hint: "年月日と時刻を選んでください。",
          }),
          dateCode({
            type: "month",
            label: "年月",
            defaultValue: "2026-12",
            hint: "年と月を選んでください。",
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
      <InputDate label="通常" />
      <InputDate label="フォーカス" state="focus" />
      <InputDate
        label="範囲指定"
        min="2026-12-01"
        max="2026-12-31"
        hint="2026年12月の中から選んでください。"
      />
      <InputDate label="読み取り専用" readOnly />
      <InputDate label="無効" disabled />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "フォーカスの輪郭は消しません。\n選べる範囲は補足の文字でも示します。\n読み取り専用は値を読めますが変更できません。\n無効は入力も選択もできません。",
      },
      source: {
        code: [
          dateCode({ label: "通常" }),
          dateCode({
            label: "範囲指定",
            min: "2026-12-01",
            max: "2026-12-31",
            hint: "2026年12月の中から選んでください。",
          }),
          dateCode({ label: "読み取り専用", readOnly: true }),
          dateCode({ label: "無効", disabled: true }),
          "",
          "// フォーカスはCSSの:focusで表します。",
          "// 詳細はDocs末尾のCSSを参照してください。",
        ].join("\n\n"),
        language: "jsx",
      },
    },
  },
};

export const Error = {
  render: () => (
    <div style={sectionStyle}>
      <InputDate
        label="希望日"
        defaultValue="2027-01-10"
        max="2026-12-31"
        required
        hint="2026年12月31日まで選べます。"
        error="選べる範囲を超えています。2026年12月31日までの日付を選んでください。"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "エラーは色だけでなく、理由と直し方の文字でも示します。\n必須は「必須」の文字で示します。\n入力欄にはaria-invalidを付け、補足とエラーはaria-describedbyで結び付けます。",
      },
      source: {
        code: dateCode({
          label: "希望日",
          defaultValue: "2027-01-10",
          max: "2026-12-31",
          required: true,
          hint: "2026年12月31日まで選べます。",
          error:
            "選べる範囲を超えています。2026年12月31日までの日付を選んでください。",
        }),
        language: "jsx",
      },
    },
  },
};
