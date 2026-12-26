import { useId, useRef, useState } from "react";
import { TriangleAlert } from "lucide-react";
import { Button } from "../Button/Button.jsx";
import { Icon } from "../Icon/Icon.jsx";
import { InputCheckbox } from "../InputCheckbox/InputCheckbox.jsx";
import { InputSelect } from "../InputSelect/InputSelect.jsx";
import { InputText } from "../InputText/InputText.jsx";
import { InputTextarea } from "../InputTextarea/InputTextarea.jsx";
import { Link } from "../Link/Link.jsx";
import styles from "./Form.module.css";

const emptyField = {
  id: "",
  name: "",
  label: "",
  type: "text",
  placeholder: "",
  defaultValue: "",
  required: false,
  hint: "",
  error: "",
  disabled: false,
  autoComplete: "",
  minLength: 0,
  pattern: "",
  patternMessage: "",
  rows: 4,
  options: [],
};

const defaultFields = [
  {
    ...emptyField,
    id: "name",
    name: "name",
    label: "名前",
    type: "text",
    placeholder: "山田 太郎",
    required: true,
    autoComplete: "name",
  },
  {
    ...emptyField,
    id: "email",
    name: "email",
    label: "メールアドレス",
    type: "email",
    placeholder: "name@example.com",
    required: true,
    hint: "半角英数字で入力してください。",
    autoComplete: "email",
  },
  {
    ...emptyField,
    id: "message",
    name: "message",
    label: "お問い合わせ内容",
    type: "textarea",
    placeholder: "内容を入力してください。",
    required: true,
    hint: "10文字以上で入力してください。",
    minLength: 10,
    rows: 5,
  },
];

const initialValues = (fields) =>
  Object.fromEntries(
    fields.map((field) => [
      field.id,
      field.type === "checkbox"
        ? Boolean(field.defaultValue)
        : String(field.defaultValue ?? ""),
    ]),
  );

const initialErrors = (fields) =>
  Object.fromEntries(
    fields.filter((field) => field.error).map((field) => [field.id, field.error]),
  );

const validateField = (field, value) => {
  const text = typeof value === "string" ? value.trim() : value;
  if (field.required && (text === "" || text === false)) {
    return field.type === "checkbox"
      ? `${field.label}に同意してください。`
      : `${field.label}を入力してください。`;
  }
  if (text === "" || text === false) {
    return "";
  }
  if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
    return "メールアドレスの形式が正しくありません。@を含めて入力してください。";
  }
  if (field.minLength > 0 && String(text).length < field.minLength) {
    return `${field.label}は${field.minLength}文字以上で入力してください。`;
  }
  if (field.pattern && !new RegExp(field.pattern).test(String(text))) {
    return field.patternMessage || `${field.label}の形式が正しくありません。入力例に合わせて入力してください。`;
  }
  return "";
};

// Input* の onChange がイベントでも値でも受け取れるようにする。
const eventValue = (eventOrValue) =>
  eventOrValue && typeof eventOrValue === "object" && "target" in eventOrValue
    ? eventOrValue.target.value
    : eventOrValue;

const eventChecked = (eventOrValue) =>
  eventOrValue && typeof eventOrValue === "object" && "target" in eventOrValue
    ? eventOrValue.target.checked
    : Boolean(eventOrValue);

const FormInner = ({
  title = "お問い合わせ",
  description = "内容を入力して送信してください。",
  fields = defaultFields,
  submitLabel = "送信する",
  secondaryLabel = "入力を消す",
  variant = "plain",
  showRequiredNote = true,
  successMessage = "送信しました。内容を確認して連絡します。",
  defaultSuccess = false,
  disabled = false,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const formId = `c-form-${generatedId}`;
  const summaryRef = useRef(null);
  const [values, setValues] = useState(() => initialValues(fields));
  const [errors, setErrors] = useState(() => initialErrors(fields));
  const [submitted, setSubmitted] = useState(false);
  const [succeeded, setSucceeded] = useState(defaultSuccess);
  const errorFields = fields.filter((field) => errors[field.id]);

  const updateValue = (field, value) => {
    setValues((current) => ({ ...current, [field.id]: value }));
    setSucceeded(false);
    if (submitted || errors[field.id]) {
      setErrors((current) => ({
        ...current,
        [field.id]: validateField(field, value),
      }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = Object.fromEntries(
      fields.map((field) => [field.id, validateField(field, values[field.id])]),
    );
    setErrors(nextErrors);
    setSubmitted(true);
    if (Object.values(nextErrors).some(Boolean)) {
      setSucceeded(false);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setSucceeded(true);
  };

  const handleReset = () => {
    setValues(initialValues(fields));
    setErrors({});
    setSubmitted(false);
    setSucceeded(false);
  };

  const renderField = (field) => {
    const inputId = `${formId}-${field.id}`;
    const commonProps = {
      id: inputId,
      name: field.name || field.id,
      label: field.label,
      required: field.required,
      disabled: field.disabled || disabled,
      error: errors[field.id] || "",
    };
    if (field.type === "checkbox") {
      return (
        <InputCheckbox
          {...commonProps}
          description={field.hint || ""}
          checked={Boolean(values[field.id])}
          onChange={(event) => updateValue(field, eventChecked(event))}
        />
      );
    }
    if (field.type === "textarea") {
      return (
        <InputTextarea
          {...commonProps}
          placeholder={field.placeholder}
          hint={field.hint || ""}
          rows={field.rows || 4}
          value={values[field.id] ?? ""}
          onChange={(event) => updateValue(field, eventValue(event))}
        />
      );
    }
    if (field.type === "select") {
      return (
        <InputSelect
          {...commonProps}
          placeholder={field.placeholder || "選択してください"}
          hint={field.hint || ""}
          options={field.options || []}
          value={values[field.id] ?? ""}
          onChange={(event) => updateValue(field, eventValue(event))}
        />
      );
    }
    return (
      <InputText
        {...commonProps}
        type={field.type}
        placeholder={field.placeholder}
        hint={field.hint || ""}
        autoComplete={field.autoComplete || undefined}
        minLength={field.minLength > 0 ? field.minLength : undefined}
        pattern={field.pattern || undefined}
        value={values[field.id] ?? ""}
        onChange={(event) => updateValue(field, eventValue(event))}
      />
    );
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className={`${styles["c-form"]} ${variant === "card" ? styles["c-form--card"] : ""}`}
    >
      <div>
        {title ? <h2 className={styles["c-form__title"]}>{title}</h2> : null}
        {description ? <p className={styles["c-form__description"]}>{description}</p> : null}
        {showRequiredNote ? (
          <p className={styles["c-form__required-note"]}>
            「必須」と付いた項目は、必ず入力してください。
          </p>
        ) : null}
      </div>

      {errorFields.length > 0 ? (
        <div ref={summaryRef} role="alert" tabIndex={-1} className={styles["c-form__summary"]}>
          <p className={styles["c-form__summary-title"]}>
            <TriangleAlert aria-hidden="true" size={20} strokeWidth={2} />
            入力内容を確認してください。
          </p>
          <ul className={styles["c-form__summary-list"]}>
            {errorFields.map((field) => (
              <li key={field.id}>
                <Link
                  variant="subtle"
                  href={`#${formId}-${field.id}`}
                  label={`${field.label}：${errors[field.id]}`}
                  className={styles["c-form__summary-link"]}
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById(`${formId}-${field.id}`)?.focus();
                  }}
                />
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {succeeded && successMessage ? (
        <p role="status" className={styles["c-form__success"]}>
          <span className={styles["c-form__success-icon"]} aria-hidden="true">
            <Icon name="check" size={20} stroke={2} />
          </span>
          <span>{successMessage}</span>
        </p>
      ) : null}

      <div className={styles["c-form__fields"]}>
        {fields.map((field) => (
          <div key={field.id} className={styles["c-form__field"]}>
            {renderField(field)}
          </div>
        ))}
      </div>

      <div className={styles["c-form__actions"]}>
        <Button type="submit" variant="primary" label={submitLabel} disabled={disabled} />
        {secondaryLabel ? (
          <Button
            variant="outline"
            label={secondaryLabel}
            disabled={disabled}
            onClick={handleReset}
          />
        ) : null}
      </div>
    </form>
  );
};

export const Form = (props) => (
  <FormInner key={JSON.stringify(props.fields || defaultFields)} {...props} />
);

export default Form;
