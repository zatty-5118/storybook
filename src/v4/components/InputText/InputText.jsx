import { useId } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./InputText.module.css";

export const InputText = ({
  type = "text",
  label = "名前",
  placeholder = "山田 太郎",
  defaultValue = "",
  value,
  onChange,
  onBlur,
  name,
  id,
  autoComplete,
  minLength,
  maxLength,
  pattern,
  ariaDescribedBy,
  className,
  required = false,
  disabled = false,
  readOnly = false,
  hint = "",
  error = "",
  showIcon = false,
  state = "default",
}) => {
  const generatedId = useId().replaceAll(":", "");
  const inputId = id || `c-input-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy =
    [ariaDescribedBy, hintId, errorId].filter(Boolean).join(" ") || undefined;
  const controlClassName = [
    styles["c-input-text__control"],
    showIcon ? styles["c-input-text__control--with-icon"] : "",
    state === "focus" ? styles["is-focused"] : "",
    state === "hover" ? styles["is-hover"] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={[styles["c-input-text"], error ? styles["is-error"] : "", className || ""]
        .filter(Boolean)
        .join(" ")}
    >
      <label htmlFor={inputId} className={styles["c-input-text__label"]}>
        {label}
        {required ? <span className={styles["c-input-text__required"]}>必須</span> : null}
      </label>
      <div className={styles["c-input-text__field"]}>
        {showIcon ? (
          <span className={styles["c-input-text__icon"]} aria-hidden="true">
            <Icon name="search" size={20} stroke={2} />
          </span>
        ) : null}
        <input
          id={inputId}
          name={name}
          type={type}
          placeholder={placeholder}
          {...(value !== undefined ? { value } : { defaultValue })}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete={autoComplete || undefined}
          minLength={minLength > 0 ? minLength : undefined}
          maxLength={maxLength > 0 ? maxLength : undefined}
          pattern={pattern || undefined}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          className={controlClassName}
        />
      </div>
      {hint ? (
        <p id={hintId} className={styles["c-input-text__hint"]}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className={styles["c-input-text__error"]}>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default InputText;
