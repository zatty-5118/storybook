import { useId, useState } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Radio.module.css";

/* Radio buttons for choosing exactly one option, assembled as
 * a group with its heading, hint, and error message. The
 * required mark sits on the left of the group heading. Styles
 * live only in Radio.module.css; this file uses class names
 * only. */

const stateClasses = {
  hover: "is-hover",
  focus: "is-focus",
};

export const Radio = (props) => {
  const {
    id,
    label = "通常配送",
    description,
    checked,
    defaultChecked = false,
    disabled = false,
    state,
    name,
    value,
    onChange,
    className = "",
    ...rest
  } = props;

  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const inputId = id ?? `radio-${generatedId}`;
  const descriptionId = description ? `${inputId}-description` : undefined;

  const rowClasses = [
    styles["c-radio"],
    disabled ? styles["is-disabled"] : "",
    stateClasses[state] ? styles[stateClasses[state]] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={rowClasses} htmlFor={inputId}>
      <input
        className={styles["c-radio__input"]}
        id={inputId}
        name={name}
        value={value}
        type="radio"
        checked={checked}
        defaultChecked={checked === undefined ? defaultChecked : undefined}
        disabled={disabled}
        aria-describedby={descriptionId}
        onChange={onChange}
        {...rest}
      />
      <span className={styles["c-radio__text"]}>
        <span className={styles["c-radio__label"]}>{label}</span>
        {description ? (
          <span className={styles["c-radio__description"]} id={descriptionId}>
            {description}
          </span>
        ) : null}
      </span>
    </label>
  );
};

export const RadioGroup = (props) => {
  const {
    label = "配送方法",
    hint,
    error,
    required = false,
    options = [],
    value,
    defaultValue = "",
    direction = "vertical",
    name,
    onChange,
    className = "",
  } = props;

  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const groupName = name ?? `radio-group-${generatedId}`;
  const hintId = hint ? `radio-group-${generatedId}-hint` : undefined;
  const errorId = error ? `radio-group-${generatedId}-error` : undefined;

  const [innerValue, setInnerValue] = useState(defaultValue);
  const currentValue = value ?? innerValue;

  const handleChange = (optionValue) => () => {
    if (value === undefined) {
      setInnerValue(optionValue);
    }
    onChange?.(optionValue);
  };

  const listClasses = [
    styles["c-radio-group__list"],
    direction === "horizontal" ? styles["is-horizontal"] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <fieldset
      className={`${styles["c-radio-group"]} ${className}`.trim()}
      aria-describedby={
        [hintId, errorId].filter(Boolean).join(" ") || undefined
      }
      aria-invalid={error ? true : undefined}
    >
      <legend className={styles["c-radio-group__legend"]}>
        {required ? (
          <span className={styles["c-radio-group__required"]}>必須</span>
        ) : null}
        {label}
      </legend>
      {hint ? (
        <p className={styles["c-radio-group__hint"]} id={hintId}>
          {hint}
        </p>
      ) : null}
      <div className={listClasses}>
        {options.map((option) => (
          <Radio
            key={option.value}
            label={option.label}
            description={option.description}
            name={groupName}
            value={option.value}
            checked={currentValue === option.value}
            disabled={option.disabled}
            onChange={handleChange(option.value)}
          />
        ))}
      </div>
      {error ? (
        <p className={styles["c-radio-group__error"]} id={errorId} role="alert">
          <span className={styles["c-radio-group__error-icon"]} aria-hidden="true">
            <Icon name="error" size={16} stroke={2} />
          </span>
          {error}
        </p>
      ) : null}
    </fieldset>
  );
};

export default Radio;
