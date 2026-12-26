import { useEffect, useId, useState } from "react";
import styles from "./InputSwitch.module.css";

export const InputSwitch = ({
  label = "お知らせを受け取る",
  description = "",
  defaultChecked = false,
  disabled = false,
  required = false,
  error = "",
  checked: checkedProp = undefined,
  onChange = undefined,
  name = undefined,
  id = undefined,
  ariaDescribedBy = undefined,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const switchId = id ?? `c-switch-${generatedId}`;
  const descriptionId = description ? `${switchId}-description` : undefined;
  const errorId = error ? `${switchId}-error` : undefined;
  const describedBy =
    [descriptionId, errorId, ariaDescribedBy].filter(Boolean).join(" ") ||
    undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const checked = checkedProp !== undefined ? checkedProp : internalChecked;

  useEffect(() => {
    setInternalChecked(defaultChecked);
  }, [defaultChecked]);

  const handleChange = (event) => {
    if (checkedProp === undefined) {
      setInternalChecked(event.target.checked);
    }
    onChange?.(event);
  };

  return (
    <div
      className={[styles["c-input-switch"], error ? styles["is-error"] : ""]
        .filter(Boolean)
        .join(" ")}
    >
      <label
        className={[styles["c-input-switch__row"], disabled ? styles["is-disabled"] : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <span className={styles["c-input-switch__text"]}>
          <span
            className={[styles["c-input-switch__label"], disabled ? styles["is-disabled"] : ""]
              .filter(Boolean)
              .join(" ")}
          >
            {label}
            {required ? <span className={styles["c-input-switch__required"]}>必須</span> : null}
          </span>
          {description ? (
            <span id={descriptionId} className={styles["c-input-switch__description"]}>
              {description}
            </span>
          ) : null}
        </span>
        <input
          id={switchId}
          className={styles["c-input-switch__control"]}
          type="checkbox"
          role="switch"
          name={name}
          checked={checked}
          required={required}
          disabled={disabled}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          onChange={handleChange}
        />
      </label>
      {error ? (
        <p id={errorId} className={styles["c-input-switch__error"]}>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default InputSwitch;
