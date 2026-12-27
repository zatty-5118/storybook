import { useId, useState } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Text.module.css";

/* Single-line text input with its label, hint, and error message
 * built in, so the same assembly can be reused by the other
 * input components. The label is always shown; the placeholder
 * is only an example of the expected value. Styles live only in
 * Text.module.css; this file uses class names only. */

const stateClasses = {
  hover: "is-hover",
  focus: "is-focus",
};

export const Text = (props) => {
  const {
    id,
    label = "名前",
    hint,
    error,
    required = false,
    type = "text",
    placeholder,
    value,
    defaultValue,
    disabled = false,
    readOnly = false,
    icon,
    iconPosition = "start",
    showPasswordToggle = false,
    state,
    autoComplete,
    inputMode,
    name,
    onChange,
    className = "",
    ...rest
  } = props;

  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const inputId = id ?? `text-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  const [passwordVisible, setPasswordVisible] = useState(false);
  const hasPasswordToggle = showPasswordToggle && type === "password";
  const inputType =
    hasPasswordToggle && passwordVisible ? "text" : type;

  const iconNode = icon ? (
    <span className={styles["c-text__icon"]} aria-hidden="true">
      {typeof icon === "string" ? (
        <Icon name={icon} size={20} stroke={2} />
      ) : (
        icon
      )}
    </span>
  ) : null;

  const controlClasses = [
    styles["c-text__control"],
    error ? styles["is-error"] : "",
    disabled ? styles["is-disabled"] : "",
    readOnly ? styles["is-readonly"] : "",
    stateClasses[state] ? styles[stateClasses[state]] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`${styles["c-text"]} ${className}`.trim()}>
      <label className={styles["c-text__label"]} htmlFor={inputId}>
        {label}
        {required ? (
          <span className={styles["c-text__required"]}>必須</span>
        ) : null}
      </label>
      {hint ? (
        <p className={styles["c-text__hint"]} id={hintId}>
          {hint}
        </p>
      ) : null}
      <div className={controlClasses}>
        {iconPosition === "start" ? iconNode : null}
        <input
          className={styles["c-text__input"]}
          id={inputId}
          name={name}
          type={inputType}
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          autoComplete={autoComplete}
          inputMode={inputMode}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={onChange}
          {...rest}
        />
        {iconPosition === "end" ? iconNode : null}
        {hasPasswordToggle ? (
          <button
            className={styles["c-text__toggle"]}
            type="button"
            aria-label={
              passwordVisible ? "パスワードを隠す" : "パスワードを表示する"
            }
            aria-pressed={passwordVisible}
            disabled={disabled}
            onClick={() => setPasswordVisible((visible) => !visible)}
          >
            <Icon
              name={passwordVisible ? "eye-off" : "eye"}
              size={20}
              stroke={2}
            />
          </button>
        ) : null}
      </div>
      {error ? (
        <p className={styles["c-text__error"]} id={errorId} role="alert">
          <span className={styles["c-text__error-icon"]} aria-hidden="true">
            <Icon name="error" size={16} stroke={2} />
          </span>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default Text;
