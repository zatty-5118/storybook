import { useEffect, useId, useState } from "react";
import styles from "./InputRange.module.css";

export const InputRange = ({
  label = "音量",
  min = 0,
  max = 100,
  step = 1,
  defaultValue = 50,
  unit = "%",
  showValue = true,
  disabled = false,
  hint = "",
  error = "",
  showScale = false,
  value: valueProp = undefined,
  onChange = undefined,
  name = undefined,
  id = undefined,
  ariaDescribedBy = undefined,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const inputId = id ?? `c-range-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy =
    [hintId, errorId, ariaDescribedBy].filter(Boolean).join(" ") || undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = valueProp !== undefined ? valueProp : internalValue;
  /* 溝の進んだ分を全ブラウザで同じ見た目にするための割合 */
  const fillPercent =
    max > min ? Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100)) : 0;

  useEffect(() => {
    setInternalValue(defaultValue);
  }, [defaultValue]);

  const handleChange = (event) => {
    if (valueProp === undefined) {
      setInternalValue(Number(event.target.value));
    }
    onChange?.(event);
  };

  return (
    <div className={styles["c-input-range"]}>
      <div className={styles["c-input-range__header"]}>
        <label htmlFor={inputId} className={styles["c-input-range__label"]}>
          {label}
        </label>
        {showValue ? (
          <span aria-hidden="true" className={styles["c-input-range__value"]}>
            {value}
            {unit}
          </span>
        ) : null}
      </div>
      <input
        id={inputId}
        className={[
          styles["c-input-range__control"],
          error ? styles["is-error"] : "",
        ]
          .filter(Boolean)
          .join(" ")}
        type="range"
        name={name}
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        aria-valuetext={unit ? `${value}${unit}` : undefined}
        style={{ "--c-input-range-fill": `${fillPercent}%` }}
        onChange={handleChange}
      />
      {showScale ? (
        <div aria-hidden="true" className={styles["c-input-range__scale"]}>
          <span>
            {min}
            {unit}
          </span>
          <span>
            {max}
            {unit}
          </span>
        </div>
      ) : null}
      {hint ? (
        <p id={hintId} className={styles["c-input-range__hint"]}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className={styles["c-input-range__error"]}>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default InputRange;
