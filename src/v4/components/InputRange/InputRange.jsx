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
    <div
      className={[styles.root, error ? styles.rootError : ""]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={styles.header}>
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
        {showValue ? (
          <span aria-hidden="true" className={styles.value}>
            {value}
            {unit}
          </span>
        ) : null}
      </div>
      <input
        id={inputId}
        className={styles.control}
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
        onChange={handleChange}
      />
      {showScale ? (
        <div aria-hidden="true" className={styles.scale}>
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

export default InputRange;
