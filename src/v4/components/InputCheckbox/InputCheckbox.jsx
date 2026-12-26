import { useEffect, useId, useState } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./InputCheckbox.module.css";

export const InputCheckbox = ({
  label = "お知らせメールを受け取る",
  description = "",
  defaultChecked = false,
  checked: checkedProp,
  onChange,
  onFocus,
  onBlur,
  name,
  id,
  value,
  ariaDescribedBy,
  className,
  indeterminate = false,
  required = false,
  disabled = false,
  error = "",
}) => {
  const generatedId = useId().replaceAll(":", "");
  const checkboxId = id || `c-checkbox-${generatedId}`;
  const descriptionId = description ? `${checkboxId}-description` : undefined;
  const errorId = error ? `${checkboxId}-error` : undefined;
  const describedBy =
    [ariaDescribedBy, descriptionId, errorId].filter(Boolean).join(" ") ||
    undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const checked = checkedProp !== undefined ? checkedProp : internalChecked;
  const [isIndeterminate, setIsIndeterminate] = useState(indeterminate);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    setInternalChecked(defaultChecked);
  }, [defaultChecked]);
  useEffect(() => {
    setIsIndeterminate(indeterminate);
  }, [indeterminate]);

  const active = checked || isIndeterminate;

  const handleChange = (event) => {
    if (checkedProp === undefined) {
      setInternalChecked(event.target.checked);
    }
    setIsIndeterminate(false);
    if (onChange) {
      onChange(event);
    }
  };

  const handleFocus = (event) => {
    setFocused(true);
    if (onFocus) {
      onFocus(event);
    }
  };

  const handleBlur = (event) => {
    setFocused(false);
    if (onBlur) {
      onBlur(event);
    }
  };

  return (
    <div className={[styles["c-input-checkbox"], className || ""].filter(Boolean).join(" ")}>
      <label
        className={[styles["c-input-checkbox__row"], disabled ? styles["is-disabled"] : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <input
          id={checkboxId}
          name={name}
          value={value}
          type="checkbox"
          checked={checked}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          ref={(node) => {
            if (node) node.indeterminate = isIndeterminate;
          }}
          required={required}
          disabled={disabled}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          className={styles["c-input-checkbox__input"]}
        />
        <span
          aria-hidden="true"
          className={[
            styles["c-input-checkbox__box"],
            active ? styles["is-checked"] : "",
            disabled ? styles["is-disabled"] : "",
            !active && error ? styles["is-error"] : "",
            focused ? styles["is-focused"] : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {active ? (
            isIndeterminate ? (
              <Icon name="minus" size={16} stroke={3} />
            ) : (
              <Icon name="check" size={16} stroke={3} />
            )
          ) : null}
        </span>
        <span className={styles["c-input-checkbox__text"]}>
          <span
            className={[styles["c-input-checkbox__label"], disabled ? styles["is-disabled"] : ""]
              .filter(Boolean)
              .join(" ")}
          >
            {label}
            {required ? <span className={styles["c-input-checkbox__required"]}>必須</span> : null}
          </span>
          {description ? (
            <span
              id={descriptionId}
              className={[
                styles["c-input-checkbox__description"],
                disabled ? styles["is-disabled"] : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              {description}
            </span>
          ) : null}
        </span>
      </label>
      {error ? (
        <p id={errorId} className={styles["c-input-checkbox__error"]}>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default InputCheckbox;
