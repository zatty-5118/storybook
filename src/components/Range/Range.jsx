import { useId, useState } from "react";
import styles from "./Range.module.css";

/* Range slider assembled with its label and current value.
 * The filled part of the track follows the value, and the
 * ends show the minimum and maximum. Styles live only in
 * Range.module.css; this file uses class names only, apart
 * from the fill ratio class that tells CSS how far the
 * track is filled. */

const stateClasses = {
  hover: "is-hover",
  focus: "is-focus",
};

export const RangeField = (props) => {
  const {
    id,
    label = "音量",
    hint,
    unit = "",
    min = 0,
    max = 100,
    step = 1,
    value,
    defaultValue = 50,
    showScale = true,
    showTicks = false,
    withNumberInput = false,
    disabled = false,
    state,
    name,
    onChange,
    className = "",
  } = props;

  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const inputId = id ?? `range-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const [innerValue, setInnerValue] = useState(defaultValue);
  const currentValue = value ?? innerValue;

  const fillRatio =
    max === min ? 0 : Math.round(((currentValue - min) / (max - min)) * 100);

  const applyValue = (nextValue) => {
    const clamped = Math.min(max, Math.max(min, nextValue));
    if (value === undefined) {
      setInnerValue(clamped);
    }
    onChange?.(clamped);
  };

  const ticks = [];
  if (showTicks && step > 0) {
    for (let tick = min; tick <= max; tick += step) {
      ticks.push(tick);
    }
  }

  const inputClasses = [
    styles["c-range__input"],
    styles[`is-fill-${fillRatio}`],
    stateClasses[state] ? styles[stateClasses[state]] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={`${styles["c-range"]} ${disabled ? styles["is-disabled"] : ""} ${className}`.trim()}
    >
      <div className={styles["c-range__head"]}>
        <label className={styles["c-range__label"]} htmlFor={inputId}>
          {label}
        </label>
        {withNumberInput ? (
          <span className={styles["c-range__number-wrap"]}>
            <input
              className={styles["c-range__number"]}
              type="number"
              min={min}
              max={max}
              step={step}
              value={currentValue}
              disabled={disabled}
              aria-label={`${label}の値`}
              onChange={(event) => applyValue(Number(event.target.value))}
            />
            {unit ? (
              <span className={styles["c-range__unit"]}>{unit}</span>
            ) : null}
          </span>
        ) : (
          <output className={styles["c-range__value"]} htmlFor={inputId}>
            {currentValue}
            {unit}
          </output>
        )}
      </div>
      {hint ? (
        <p className={styles["c-range__hint"]} id={hintId}>
          {hint}
        </p>
      ) : null}
      <input
        className={inputClasses}
        id={inputId}
        name={name}
        type="range"
        min={min}
        max={max}
        step={step}
        value={currentValue}
        disabled={disabled}
        aria-describedby={hintId}
        aria-valuetext={`${currentValue}${unit}`}
        onChange={(event) => applyValue(Number(event.target.value))}
      />
      {showTicks ? (
        <div className={styles["c-range__ticks"]} aria-hidden="true">
          {ticks.map((tick) => (
            <span className={styles["c-range__tick"]} key={tick} />
          ))}
        </div>
      ) : null}
      {showScale ? (
        <div className={styles["c-range__scale"]} aria-hidden="true">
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
    </div>
  );
};

export default RangeField;
