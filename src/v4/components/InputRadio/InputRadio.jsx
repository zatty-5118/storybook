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
      className={[styles["c-input-radio"], error ? styles["is-error"] : "", className || ""]
        .filter(Boolean)
        .join(" ")}
    >
      <fieldset
        id={id}
        className={styles["c-input-radio__group"]}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
      >
        <legend className={styles["c-input-radio__legend"]}>
          {label}
          {required ? <span className={styles["c-input-radio__required"]}>必須</span> : null}
        </legend>
        <div
          className={[
            styles["c-input-radio__options"],
            orientation === "horizontal"
              ? styles["c-input-radio__options--horizontal"]
              : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {options.map((option) => {
            const optionDisabled = disabled || Boolean(option.disabled);
            const checked = selected === option.value;
            const focused = focusedValue === option.value;

            return (
              <label
                key={option.value}
                className={[
                  styles["c-input-radio__option"],
                  optionDisabled ? styles["is-disabled"] : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <span className={styles["c-input-radio__control-wrap"]}>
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
                      styles["c-input-radio__control"],
                      checked ? styles["is-checked"] : "",
                      focused ? styles["is-focused"] : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  />
                  {checked ? (
                    <span
                      aria-hidden="true"
                      className={[
                        styles["c-input-radio__dot"],
                        optionDisabled ? styles["is-disabled"] : "",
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
        <p id={hintId} className={styles["c-input-radio__hint"]}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className={styles["c-input-radio__error"]}>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default InputRadio;
