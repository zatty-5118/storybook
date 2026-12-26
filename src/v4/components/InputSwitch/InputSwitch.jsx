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
      className={[styles.root, error ? styles.rootError : ""]
        .filter(Boolean)
        .join(" ")}
    >
      <label
        className={[styles.row, disabled ? styles.rowDisabled : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <span className={styles.text}>
          <span
            className={[styles.label, disabled ? styles.labelDisabled : ""]
              .filter(Boolean)
              .join(" ")}
          >
            {label}
            {required ? <span className={styles.required}>必須</span> : null}
          </span>
          {description ? (
            <span id={descriptionId} className={styles.description}>
              {description}
            </span>
          ) : null}
        </span>
        <input
          id={switchId}
          className={styles.control}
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
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default InputSwitch;
