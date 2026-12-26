import { useEffect, useId, useState } from "react";
import styles from "./InputTextarea.module.css";

export const InputTextarea = ({
  label = "お問い合わせ内容",
  placeholder = "ご質問やご相談の内容を入力してください",
  defaultValue = "",
  value: valueProp,
  onChange,
  onBlur,
  name,
  id,
  autoComplete,
  minLength,
  ariaDescribedBy,
  className,
  rows = 4,
  maxLength = 0,
  showCount = false,
  required = false,
  disabled = false,
  readOnly = false,
  hint = "",
  error = "",
  state = "default",
}) => {
  const generatedId = useId().replaceAll(":", "");
  const textareaId = id || `c-textarea-${generatedId}`;
  const hintId = hint ? `${textareaId}-hint` : undefined;
  const errorId = error ? `${textareaId}-error` : undefined;
  const countId = showCount ? `${textareaId}-count` : undefined;
  const describedBy =
    [ariaDescribedBy, hintId, errorId, countId].filter(Boolean).join(" ") ||
    undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = valueProp !== undefined ? valueProp : internalValue;

  useEffect(() => {
    setInternalValue(defaultValue);
  }, [defaultValue]);

  const handleChange = (event) => {
    if (valueProp === undefined) {
      setInternalValue(event.target.value);
    }
    if (onChange) {
      onChange(event);
    }
  };

  return (
    <div
      className={[styles["c-input-textarea"], error ? styles["is-error"] : "", className || ""]
        .filter(Boolean)
        .join(" ")}
    >
      <label htmlFor={textareaId} className={styles["c-input-textarea__label"]}>
        {label}
        {required ? <span className={styles["c-input-textarea__required"]}>必須</span> : null}
      </label>
      <textarea
        id={textareaId}
        name={name}
        placeholder={placeholder}
        value={value}
        rows={rows}
        maxLength={maxLength > 0 ? maxLength : undefined}
        minLength={minLength > 0 ? minLength : undefined}
        autoComplete={autoComplete || undefined}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        onChange={handleChange}
        onBlur={onBlur}
        className={[
          styles["c-input-textarea__control"],
          state === "focus" ? styles["is-focused"] : "",
          state === "hover" ? styles["is-hover"] : "",
        ]
          .filter(Boolean)
          .join(" ")}
      />
      {hint || error || showCount ? (
        <div className={styles["c-input-textarea__footer"]}>
          <div className={styles["c-input-textarea__messages"]}>
            {hint ? (
              <p id={hintId} className={styles["c-input-textarea__hint"]}>
                {hint}
              </p>
            ) : null}
            {error ? (
              <p id={errorId} className={styles["c-input-textarea__error"]}>
                {error}
              </p>
            ) : null}
          </div>
          {showCount ? (
            <p id={countId} className={styles["c-input-textarea__count"]}>
              {maxLength > 0
                ? `${value.length} / ${maxLength}`
                : `${value.length}`}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

export default InputTextarea;
