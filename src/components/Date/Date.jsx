import { useId, useRef } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Date.module.css";

/* Date field assembled with its label, hint, and error
 * message. The required mark sits on the left of the label.
 * The calendar icon button opens the same native picker as
 * the field itself. Styles live only in Date.module.css; this
 * file uses class names only. */

const stateClasses = {
  hover: "is-hover",
  focus: "is-focus",
};

const pickerIcons = {
  date: "calendar",
  "datetime-local": "calendar",
  month: "calendar",
  time: "clock",
};

export const DateField = (props) => {
  const {
    id,
    label = "日付",
    hint,
    error,
    required = false,
    type = "date",
    value,
    defaultValue,
    min,
    max,
    step,
    disabled = false,
    readOnly = false,
    state,
    name,
    onChange,
    className = "",
    ...rest
  } = props;

  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const inputId = id ?? `date-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const inputRef = useRef(null);

  const openPicker = () => {
    const input = inputRef.current;
    if (!input || disabled || readOnly) {
      return;
    }
    input.focus();
    if (typeof input.showPicker === "function") {
      try {
        input.showPicker();
      } catch {
        /* The field stays focused when the picker cannot open. */
      }
    }
  };

  const fieldClasses = [
    styles["c-date__control"],
    error ? styles["is-error"] : "",
    disabled ? styles["is-disabled"] : "",
    readOnly ? styles["is-readonly"] : "",
    stateClasses[state] ? styles[stateClasses[state]] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`${styles["c-date"]} ${className}`.trim()}>
      <label className={styles["c-date__label"]} htmlFor={inputId}>
        {required ? (
          <span className={styles["c-date__required"]}>必須</span>
        ) : null}
        {label}
      </label>
      {hint ? (
        <p className={styles["c-date__hint"]} id={hintId}>
          {hint}
        </p>
      ) : null}
      <div className={fieldClasses}>
        <input
          className={styles["c-date__input"]}
          id={inputId}
          ref={inputRef}
          name={name}
          type={type}
          value={value}
          defaultValue={value === undefined ? defaultValue : undefined}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            [hintId, errorId].filter(Boolean).join(" ") || undefined
          }
          onChange={onChange}
          {...rest}
        />
        <button
          className={styles["c-date__toggle"]}
          type="button"
          aria-label="カレンダーを開く"
          disabled={disabled || readOnly}
          onClick={openPicker}
        >
          <Icon name={pickerIcons[type] ?? "calendar"} size={20} stroke={2} />
        </button>
      </div>
      {error ? (
        <p className={styles["c-date__error"]} id={errorId} role="alert">
          <span className={styles["c-date__error-icon"]} aria-hidden="true">
            <Icon name="error" size={16} stroke={2} />
          </span>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default DateField;
