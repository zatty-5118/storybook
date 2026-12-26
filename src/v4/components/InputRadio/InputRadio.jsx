import { useEffect, useId, useState } from "react";
import styles from "./InputRadio.module.css";

const defaultOptions = [
  { value: "email", label: "メール", disabled: false },
  { value: "phone", label: "電話", disabled: false },
  { value: "post", label: "郵送", disabled: false },
];

export const InputRadio = ({
  label = "連絡方法",
  name = "contact-method",
  defaultValue = "email",
  value: valueProp,
  onChange,
  id,
  ariaDescribedBy,
  className,
  orientation = "vertical",
  required = false,
  disabled = false,
  hint = "",
  error = "",
  options = defaultOptions,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const groupId = id || `c-radio-${generatedId}`;
  const hintId = hint ? `${groupId}-hint` : undefined;
  const errorId = error ? `${groupId}-error` : undefined;
  const describedBy =
    [ariaDescribedBy, hintId, errorId].filter(Boolean).join(" ") || undefined;
  const [internalSelected, setInternalSelected] = useState(defaultValue);
  const selected = valueProp !== undefined ? valueProp : internalSelected;
  const [focusedValue, setFocusedValue] = useState("");

  useEffect(() => {
    setInternalSelected(defaultValue);
  }, [defaultValue]);

  const handleChange = (event, optionValue) => {
    if (valueProp === undefined) {
      setInternalSelected(optionValue);
    }
    if (onChange) {
      onChange(event);
    }
  };

  return (
    <div
      className={[styles.root, error ? styles.rootError : "", className || ""]
        .filter(Boolean)
        .join(" ")}
    >
      <fieldset
        id={id}
        className={styles.group}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
      >
        <legend className={styles.legend}>
          {label}
          {required ? <span className={styles.required}>必須</span> : null}
        </legend>
        <div
          className={
            orientation === "horizontal"
              ? styles.optionsHorizontal
              : styles.options
          }
        >
          {options.map((option) => {
            const optionDisabled = disabled || Boolean(option.disabled);
            const checked = selected === option.value;
            const focused = focusedValue === option.value;

            return (
              <label
                key={option.value}
                className={[
                  styles.option,
                  optionDisabled ? styles.optionDisabled : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <span className={styles.controlWrap}>
                  <input
                    type="radio"
                    name={name || groupId}
                    value={option.value}
                    checked={checked}
                    required={required}
                    disabled={optionDisabled}
                    onChange={(event) => handleChange(event, option.value)}
                    onFocus={() => setFocusedValue(option.value)}
                    onBlur={() => setFocusedValue("")}
                    className={[
                      styles.control,
                      checked ? styles.controlChecked : "",
                      focused ? styles.controlFocused : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  />
                  {checked ? (
                    <span
                      aria-hidden="true"
                      className={[
                        styles.dot,
                        optionDisabled ? styles.dotDisabled : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    />
                  ) : null}
                </span>
                {option.label}
              </label>
            );
          })}
        </div>
      </fieldset>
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

export default InputRadio;
