import { useId, useState } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Select.module.css";

/* Drop-down selection built on the native select element, with
 * its label, hint, and error message built in, following the
 * same assembly as Text. The required mark sits on the left of
 * the label. Styles live only in Select.module.css; this file
 * uses class names only. */

const stateClasses = {
  hover: "is-hover",
  focus: "is-focus",
};

const renderOption = (option) => (
  <option
    key={option.value}
    value={option.value}
    disabled={option.disabled}
  >
    {option.label}
  </option>
);

export const Select = (props) => {
  const {
    id,
    label = "都道府県",
    hint,
    error,
    required = false,
    placeholder = "選択してください",
    options = [],
    value,
    defaultValue = "",
    disabled = false,
    state,
    name,
    autoComplete,
    onChange,
    className = "",
    ...rest
  } = props;

  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const inputId = id ?? `select-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  const [innerValue, setInnerValue] = useState(defaultValue);
  const currentValue = value ?? innerValue;

  const handleChange = (event) => {
    if (value === undefined) {
      setInnerValue(event.target.value);
    }
    onChange?.(event);
  };

  const controlClasses = [
    styles["c-select__control"],
    error ? styles["is-error"] : "",
    disabled ? styles["is-disabled"] : "",
    stateClasses[state] ? styles[stateClasses[state]] : "",
  ]
    .filter(Boolean)
    .join(" ");

  const inputClasses = [
    styles["c-select__input"],
    currentValue === "" ? styles["is-placeholder"] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`${styles["c-select"]} ${className}`.trim()}>
      <label className={styles["c-select__label"]} htmlFor={inputId}>
        {required ? (
          <span className={styles["c-select__required"]}>必須</span>
        ) : null}
        {label}
      </label>
      {hint ? (
        <p className={styles["c-select__hint"]} id={hintId}>
          {hint}
        </p>
      ) : null}
      <div className={controlClasses}>
        <select
          className={inputClasses}
          id={inputId}
          name={name}
          value={currentValue}
          disabled={disabled}
          required={required}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={handleChange}
          {...rest}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) =>
            option.options ? (
              <optgroup key={option.label} label={option.label}>
                {option.options.map(renderOption)}
              </optgroup>
            ) : (
              renderOption(option)
            ),
          )}
        </select>
        <span className={styles["c-select__chevron"]} aria-hidden="true">
          <Icon name="chevron-down" size={20} stroke={2} />
        </span>
      </div>
      {error ? (
        <p className={styles["c-select__error"]} id={errorId} role="alert">
          <span className={styles["c-select__error-icon"]} aria-hidden="true">
            <Icon name="error" size={16} stroke={2} />
          </span>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default Select;
