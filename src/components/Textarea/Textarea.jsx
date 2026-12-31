import { useId, useState } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Textarea.module.css";

/* Multi-line text input with its label, hint, and error message
 * built in, following the same assembly as Text. The required
 * mark sits on the left of the label. Styles live only in
 * Textarea.module.css; this file uses class names only. */

const stateClasses = {
  hover: "is-hover",
  focus: "is-focus",
};

export const Textarea = (props) => {
  const {
    id,
    label = "お問い合わせ内容",
    hint,
    error,
    required = false,
    placeholder,
    value,
    defaultValue = "",
    rows = 4,
    maxLength,
    disabled = false,
    readOnly = false,
    state,
    name,
    onChange,
    className = "",
    ...rest
  } = props;

  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const inputId = id ?? `textarea-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const countId = maxLength ? `${inputId}-count` : undefined;
  const describedBy =
    [hintId, errorId, countId].filter(Boolean).join(" ") || undefined;

  const [innerValue, setInnerValue] = useState(defaultValue);
  const currentValue = value ?? innerValue;
  const count = currentValue.length;
  const isNearLimit = maxLength ? count >= maxLength * 0.9 : false;
  const isAtLimit = maxLength ? count >= maxLength : false;

  const handleChange = (event) => {
    if (value === undefined) {
      setInnerValue(event.target.value);
    }
    onChange?.(event);
  };

  const controlClasses = [
    styles["c-textarea__control"],
    error ? styles["is-error"] : "",
    disabled ? styles["is-disabled"] : "",
    readOnly ? styles["is-readonly"] : "",
    stateClasses[state] ? styles[stateClasses[state]] : "",
  ]
    .filter(Boolean)
    .join(" ");

  const countClasses = [
    styles["c-textarea__count"],
    isAtLimit
      ? styles["is-limit"]
      : isNearLimit
        ? styles["is-near"]
        : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`${styles["c-textarea"]} ${className}`.trim()}>
      <label className={styles["c-textarea__label"]} htmlFor={inputId}>
        {required ? (
          <span className={styles["c-textarea__required"]}>必須</span>
        ) : null}
        {label}
      </label>
      {hint ? (
        <p className={styles["c-textarea__hint"]} id={hintId}>
          {hint}
        </p>
      ) : null}
      <div className={controlClasses}>
        <textarea
          className={styles["c-textarea__input"]}
          id={inputId}
          name={name}
          placeholder={placeholder}
          value={currentValue}
          rows={rows}
          maxLength={maxLength}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={handleChange}
          {...rest}
        />
      </div>
      {error || maxLength ? (
        <div className={styles["c-textarea__footer"]}>
          {error ? (
            <p className={styles["c-textarea__error"]} id={errorId} role="alert">
              <span
                className={styles["c-textarea__error-icon"]}
                aria-hidden="true"
              >
                <Icon name="error" size={16} stroke={2} />
              </span>
              {error}
            </p>
          ) : (
            <span />
          )}
          {maxLength ? (
            <p className={countClasses} id={countId} aria-live="polite">
              {count} / {maxLength}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
};

export default Textarea;
