import { useEffect, useId, useState } from "react";
import styles from "./InputColor.module.css";

export const InputColor = ({
  label = "テーマカラー",
  defaultValue = "#227fb4",
  showValue = true,
  required = false,
  disabled = false,
  hint = "",
  error = "",
  onValueChange = undefined,
  value: valueProp = undefined,
  onChange = undefined,
  name = undefined,
  id = undefined,
  ariaDescribedBy = undefined,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const inputId = id ?? `c-color-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy =
    [hintId, errorId, ariaDescribedBy].filter(Boolean).join(" ") || undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = valueProp !== undefined ? valueProp : internalValue;

  useEffect(() => {
    setInternalValue(defaultValue);
  }, [defaultValue]);

  const handleChange = (event) => {
    if (valueProp === undefined) {
      setInternalValue(event.target.value);
    }
    onChange?.(event);
    onValueChange?.(event.target.value);
  };

  return (
    <div className={styles["c-input-color"]}>
      <label htmlFor={inputId} className={styles["c-input-color__label"]}>
        {label}
        {required ? <span className={styles["c-input-color__required"]}>必須</span> : null}
      </label>
      <div className={styles["c-input-color__field"]}>
        <input
          id={inputId}
          className={[
            styles["c-input-color__control"],
            error ? styles["is-error"] : "",
          ]
            .filter(Boolean)
            .join(" ")}
          type="color"
          name={name}
          value={value}
          required={required}
          disabled={disabled}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          onChange={handleChange}
        />
        {showValue ? (
          <span
            aria-hidden="true"
            className={[
              styles["c-input-color__value"],
              disabled ? styles["is-disabled"] : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {value.toUpperCase()}
          </span>
        ) : null}
      </div>
      {hint ? (
        <p id={hintId} className={styles["c-input-color__hint"]}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className={styles["c-input-color__error"]}>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default InputColor;
