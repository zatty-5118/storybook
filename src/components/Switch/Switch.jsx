import { useId } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Switch.module.css";

/* Switch for turning a setting on or off with immediate
 * effect. The label and description sit beside the track, or
 * on the left with the switch at the right edge in a settings
 * list. Styles live only in Switch.module.css; this file uses
 * class names only. */

const stateClasses = {
  hover: "is-hover",
  focus: "is-focus",
};

export const Switch = (props) => {
  const {
    id,
    label = "通知を受け取る",
    description,
    error,
    checked,
    defaultChecked = false,
    disabled = false,
    align = "start",
    state,
    name,
    value,
    onChange,
    className = "",
    ...rest
  } = props;

  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const inputId = id ?? `switch-${generatedId}`;
  const descriptionId = description ? `${inputId}-description` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  const rowClasses = [
    styles["c-switch"],
    align === "end" ? styles["is-end"] : "",
    disabled ? styles["is-disabled"] : "",
    stateClasses[state] ? styles[stateClasses[state]] : "",
  ]
    .filter(Boolean)
    .join(" ");

  const text = (
    <span className={styles["c-switch__text"]}>
      <span className={styles["c-switch__label"]}>{label}</span>
      {description ? (
        <span className={styles["c-switch__description"]} id={descriptionId}>
          {description}
        </span>
      ) : null}
    </span>
  );

  const input = (
    <input
      className={styles["c-switch__input"]}
      id={inputId}
      name={name}
      value={value}
      type="checkbox"
      role="switch"
      checked={checked}
      defaultChecked={checked === undefined ? defaultChecked : undefined}
      disabled={disabled}
      aria-invalid={error ? true : undefined}
      aria-describedby={
        [descriptionId, errorId].filter(Boolean).join(" ") || undefined
      }
      onChange={onChange}
      {...rest}
    />
  );

  return (
    <div className={`${styles["c-switch-wrap"]} ${className}`.trim()}>
      <label className={rowClasses} htmlFor={inputId}>
        {align === "end" ? (
          <>
            {text}
            {input}
          </>
        ) : (
          <>
            {input}
            {text}
          </>
        )}
      </label>
      {error ? (
        <p className={styles["c-switch__error"]} id={errorId} role="alert">
          <span className={styles["c-switch__error-icon"]} aria-hidden="true">
            <Icon name="error" size={16} stroke={2} />
          </span>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default Switch;
