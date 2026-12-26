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
    <div className={styles["c-input-date"]}>
      <label htmlFor={inputId} className={styles["c-input-date__label"]}>
        {label}
        {required ? <span className={styles["c-input-date__required"]}>必須</span> : null}
      </label>
      <div className={styles["c-input-date__field"]}>
        <input
          ref={inputRef}
          className={[
            styles["c-input-date__control"],
            error ? styles["is-error"] : "",
            state === "focus" ? styles["is-focused"] : "",
          ]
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
            styles["c-input-date__icon-button"],
            disabled ? styles["is-disabled"] : "",
            disabled || readOnly ? styles["is-not-allowed"] : "",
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
        <p id={hintId} className={styles["c-input-date__hint"]}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className={styles["c-input-date__error"]}>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default InputDate;
