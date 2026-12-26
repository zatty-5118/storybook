import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./InputDate.module.css";

export const InputDate = ({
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
  value: valueProp = undefined,
  onChange = undefined,
  name = undefined,
  id = undefined,
  autoComplete = undefined,
  ariaDescribedBy = undefined,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = valueProp !== undefined ? valueProp : internalValue;
  const inputRef = useRef(null);

  useEffect(() => {
    setInternalValue(defaultValue);
  }, [defaultValue, type]);

  const inputId = id ?? `c-date-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy =
    [hintId, errorId, ariaDescribedBy].filter(Boolean).join(" ") || undefined;
  const openPicker = () => {
    const input = inputRef.current;
    if (!input || disabled || readOnly) return;
    input.focus();
    try {
      input.showPicker();
    } catch {
      input.focus();
    }
  };

  const handleChange = (event) => {
    if (valueProp === undefined) {
      setInternalValue(event.target.value);
    }
    onChange?.(event);
  };

  return (
    <div
      className={[styles.root, error ? styles.rootError : ""]
        .filter(Boolean)
        .join(" ")}
    >
      <label htmlFor={inputId} className={styles.label}>
        {label}
        {required ? <span className={styles.required}>必須</span> : null}
      </label>
      <div className={styles.field}>
        <input
          ref={inputRef}
          className={[styles.control, state === "focus" ? styles.stateFocus : ""]
            .filter(Boolean)
            .join(" ")}
          id={inputId}
          type={type}
          name={name}
          autoComplete={autoComplete}
          value={value}
          onChange={handleChange}
          min={min || undefined}
          max={max || undefined}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
        />
        <button
          type="button"
          className={[
            styles.iconButton,
            disabled ? styles.iconButtonDisabled : "",
            disabled || readOnly ? styles.iconButtonNotAllowed : "",
          ]
            .filter(Boolean)
            .join(" ")}
          aria-label={type === "time" ? "時刻を選ぶ" : "日付を選ぶ"}
          disabled={disabled || readOnly}
          onClick={openPicker}
        >
          <Icon
            name={type === "time" ? "clock" : "calendar"}
            size={20}
            stroke={2}
          />
        </button>
      </div>
      {hint ? (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default InputDate;
