import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Checkbox.module.css";

/* Checkbox for choosing any number of options, plus a group
 * assembly with its heading, hint, and error message. The
 * required mark sits on the left of the group heading. Styles
 * live only in Checkbox.module.css; this file uses class
 * names only. */

const stateClasses = {
  hover: "is-hover",
  focus: "is-focus",
};

export const Checkbox = (props) => {
  const {
    id,
    label = "利用規約に同意する",
    description,
    checked,
    defaultChecked = false,
    indeterminate = false,
    disabled = false,
    state,
    name,
    value,
    onChange,
    className = "",
    ...rest
  } = props;

  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const inputId = id ?? `checkbox-${generatedId}`;
  const descriptionId = description ? `${inputId}-description` : undefined;
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  const rowClasses = [
    styles["c-checkbox"],
    disabled ? styles["is-disabled"] : "",
    stateClasses[state] ? styles[stateClasses[state]] : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={rowClasses} htmlFor={inputId}>
      <input
        ref={inputRef}
        className={styles["c-checkbox__input"]}
        id={inputId}
        name={name}
        value={value}
        type="checkbox"
        checked={checked}
        defaultChecked={checked === undefined ? defaultChecked : undefined}
        disabled={disabled}
        aria-describedby={descriptionId}
        onChange={onChange}
        {...rest}
      />
      <span className={styles["c-checkbox__text"]}>
        <span className={styles["c-checkbox__label"]}>{label}</span>
        {description ? (
          <span className={styles["c-checkbox__description"]} id={descriptionId}>
            {description}
          </span>
        ) : null}
      </span>
    </label>
  );
};

export const CheckboxGroup = (props) => {
  const {
    label = "興味のある分野",
    hint,
    error,
    required = false,
    options = [],
    value,
    defaultValue = [],
    direction = "vertical",
    selectAllLabel,
    name,
    onChange,
    className = "",
  } = props;

  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const hintId = hint ? `checkbox-group-${generatedId}-hint` : undefined;
  const errorId = error ? `checkbox-group-${generatedId}-error` : undefined;

  const [innerValue, setInnerValue] = useState(defaultValue);
  const currentValue = value ?? innerValue;

  const enabledOptions = options.filter((option) => !option.disabled);
  const checkedCount = enabledOptions.filter((option) =>
    currentValue.includes(option.value),
  ).length;
  const allChecked =
    enabledOptions.length > 0 && checkedCount === enabledOptions.length;
  const someChecked = checkedCount > 0 && !allChecked;

  const updateValue = (nextValue) => {
    if (value === undefined) {
      setInnerValue(nextValue);
    }
    onChange?.(nextValue);
  };

  const toggleOption = (optionValue) => (event) => {
    updateValue(
      event.target.checked
        ? [...currentValue, optionValue]
        : currentValue.filter((item) => item !== optionValue),
    );
  };

  const toggleAll = (event) => {
    updateValue(
      event.target.checked
        ? enabledOptions.map((option) => option.value)
        : [],
    );
  };

  const listClasses = [
    styles["c-checkbox-group__list"],
    direction === "horizontal" ? styles["is-horizontal"] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <fieldset
      className={`${styles["c-checkbox-group"]} ${className}`.trim()}
      aria-describedby={
        [hintId, errorId].filter(Boolean).join(" ") || undefined
      }
      aria-invalid={error ? true : undefined}
    >
      <legend className={styles["c-checkbox-group__legend"]}>
        {required ? (
          <span className={styles["c-checkbox-group__required"]}>必須</span>
        ) : null}
        {label}
      </legend>
      {hint ? (
        <p className={styles["c-checkbox-group__hint"]} id={hintId}>
          {hint}
        </p>
      ) : null}
      {selectAllLabel ? (
        <Checkbox
          label={selectAllLabel}
          checked={allChecked}
          indeterminate={someChecked}
          onChange={toggleAll}
        />
      ) : null}
      <div className={listClasses}>
        {options.map((option) => (
          <Checkbox
            key={option.value}
            label={option.label}
            description={option.description}
            name={name}
            value={option.value}
            checked={currentValue.includes(option.value)}
            disabled={option.disabled}
            onChange={toggleOption(option.value)}
          />
        ))}
      </div>
      {error ? (
        <p className={styles["c-checkbox-group__error"]} id={errorId} role="alert">
          <span
            className={styles["c-checkbox-group__error-icon"]}
            aria-hidden="true"
          >
            <Icon name="error" size={16} stroke={2} />
          </span>
          {error}
        </p>
      ) : null}
    </fieldset>
  );
};

export default Checkbox;
