import { useId } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./InputSelect.module.css";

const defaultOptions = [
  { value: "tokyo", label: "東京都" },
  { value: "osaka", label: "大阪府" },
  { value: "fukuoka", label: "福岡県" },
];

export const InputSelect = ({
  label = "都道府県",
  placeholder = "選択してください",
  defaultValue = "",
  value,
  onChange,
  onBlur,
  name,
  id,
  autoComplete,
  ariaDescribedBy,
  className,
  options = defaultOptions,
  groups = [],
  required = false,
  disabled = false,
  hint = "",
  error = "",
  state = "default",
}) => {
  const generatedId = useId().replaceAll(":", "");
  const selectId = id || `c-select-${generatedId}`;
  const hintId = hint ? `${selectId}-hint` : undefined;
  const errorId = error ? `${selectId}-error` : undefined;
  const describedBy =
    [ariaDescribedBy, hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div
      className={[styles["c-input-select"], error ? styles["is-error"] : "", className || ""]
        .filter(Boolean)
        .join(" ")}
    >
      <label htmlFor={selectId} className={styles["c-input-select__label"]}>
        {label}
        {required ? <span className={styles["c-input-select__required"]}>必須</span> : null}
      </label>
      <div className={styles["c-input-select__field"]}>
        <select
          id={selectId}
          name={name}
          {...(value !== undefined ? { value } : { defaultValue })}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete={autoComplete || undefined}
          required={required}
          disabled={disabled}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          className={[
            styles["c-input-select__control"],
            state === "focus" ? styles["is-focused"] : "",
            state === "hover" ? styles["is-hover"] : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {groups.length > 0
            ? groups.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.options.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                      disabled={Boolean(option.disabled)}
                    >
                      {option.label}
                    </option>
                  ))}
                </optgroup>
              ))
            : options.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  disabled={Boolean(option.disabled)}
                >
                  {option.label}
                </option>
              ))}
        </select>
        <span
          className={[styles["c-input-select__icon"], disabled ? styles["is-disabled"] : ""]
            .filter(Boolean)
            .join(" ")}
          aria-hidden="true"
        >
          <Icon name="chevron-down" size={20} stroke={2} />
        </span>
      </div>
      {hint ? (
        <p id={hintId} className={styles["c-input-select__hint"]}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className={styles["c-input-select__error"]}>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default InputSelect;
