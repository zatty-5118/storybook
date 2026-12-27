import { useId, useState } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Color.module.css";

/* Color field assembled with its label, hint, and error
 * message. The swatch opens the native color picker, the hex
 * value can be typed, and preset swatches can be chosen with
 * one tap; all three stay in sync. Styles live only in
 * Color.module.css; this file uses class names only. */

const stateClasses = {
  hover: "is-hover",
  focus: "is-focus",
};

const presetClasses = {
  "#1c6692": "is-blue",
  "#259d63": "is-green",
  "#8a5a00": "is-amber",
  "#ec0000": "is-red",
  "#7b4ba8": "is-purple",
  "#111111": "is-black",
};

const isHexColor = (text) => /^#[0-9a-fA-F]{6}$/.test(text);

export const ColorField = (props) => {
  const {
    id,
    label = "テーマカラー",
    hint,
    error,
    required = false,
    value,
    defaultValue = "#1c6692",
    swatches = [],
    disabled = false,
    state,
    name,
    onChange,
    className = "",
  } = props;

  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const inputId = id ?? `color-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const [innerValue, setInnerValue] = useState(defaultValue);
  const [hexText, setHexText] = useState(null);
  const currentValue = value ?? innerValue;

  const applyValue = (nextValue) => {
    if (value === undefined) {
      setInnerValue(nextValue);
    }
    setHexText(null);
    onChange?.(nextValue);
  };

  const handleHexChange = (event) => {
    const text = event.target.value;
    setHexText(text);
    if (isHexColor(text)) {
      if (value === undefined) {
        setInnerValue(text.toLowerCase());
      }
      onChange?.(text.toLowerCase());
    }
  };

  const controlClasses = [
    styles["c-color__control"],
    error ? styles["is-error"] : "",
    disabled ? styles["is-disabled"] : "",
    stateClasses[state] ? styles[stateClasses[state]] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`${styles["c-color"]} ${className}`.trim()}>
      <label className={styles["c-color__label"]} htmlFor={inputId}>
        {required ? (
          <span className={styles["c-color__required"]}>必須</span>
        ) : null}
        {label}
      </label>
      {hint ? (
        <p className={styles["c-color__hint"]} id={hintId}>
          {hint}
        </p>
      ) : null}
      <div className={controlClasses}>
        <input
          className={styles["c-color__swatch"]}
          id={inputId}
          name={name}
          type="color"
          value={currentValue}
          disabled={disabled}
          aria-label={`${label}を選ぶ`}
          aria-describedby={
            [hintId, errorId].filter(Boolean).join(" ") || undefined
          }
          onChange={(event) => applyValue(event.target.value)}
        />
        <input
          className={styles["c-color__hex"]}
          type="text"
          value={hexText ?? currentValue}
          disabled={disabled}
          aria-label={`${label}の値`}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          spellCheck={false}
          onChange={handleHexChange}
          onBlur={() => setHexText(null)}
        />
      </div>
      {swatches.length > 0 ? (
        <div className={styles["c-color__swatches"]} role="group" aria-label="よく使う色">
          {swatches.map((swatch) => {
            const selected =
              currentValue.toLowerCase() === swatch.value.toLowerCase();
            const swatchClasses = [
              styles["c-color__preset"],
              presetClasses[swatch.value.toLowerCase()]
                ? styles[presetClasses[swatch.value.toLowerCase()]]
                : "",
              selected ? styles["is-selected"] : "",
            ]
              .filter(Boolean)
              .join(" ");
            return (
              <button
                className={swatchClasses}
                key={swatch.value}
                type="button"
                aria-label={swatch.label}
                aria-pressed={selected}
                disabled={disabled}
                onClick={() => applyValue(swatch.value)}
              >
                {selected ? <Icon name="check" size={18} stroke={2.5} /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
      {error ? (
        <p className={styles["c-color__error"]} id={errorId} role="alert">
          <span className={styles["c-color__error-icon"]} aria-hidden="true">
            <Icon name="error" size={16} stroke={2} />
          </span>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default ColorField;
