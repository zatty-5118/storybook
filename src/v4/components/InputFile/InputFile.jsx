import { useId, useState } from "react";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./InputFile.module.css";

export const InputFile = ({
  label = "添付ファイル",
  accept = "",
  multiple = false,
  buttonLabel = "ファイルを選択",
  required = false,
  disabled = false,
  hint = "",
  error = "",
  onChange = undefined,
  name = undefined,
  id = undefined,
  ariaDescribedBy = undefined,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const inputId = id ?? `c-file-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy =
    [hintId, errorId, ariaDescribedBy].filter(Boolean).join(" ") || undefined;
  const [fileNames, setFileNames] = useState([]);

  const handleChange = (event) => {
    setFileNames(
      Array.from(event.target.files ?? []).map((file) => file.name),
    );
    onChange?.(event);
  };

  return (
    <div
      className={[
        styles.root,
        error ? styles.rootError : "",
        disabled ? styles.rootDisabled : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className={styles.label}>
        {label}
        {required ? <span className={styles.required}>必須</span> : null}
      </span>
      <label htmlFor={inputId} className={styles.control}>
        <Icon name="upload" size={20} stroke={2} />
        {buttonLabel}
        <input
          id={inputId}
          className={styles.input}
          type="file"
          name={name}
          accept={accept || undefined}
          multiple={multiple}
          required={required}
          disabled={disabled}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          onChange={handleChange}
        />
      </label>
      {fileNames.length > 0 ? (
        <ul className={styles.names}>
          {fileNames.map((fileName) => (
            <li key={fileName}>{fileName}</li>
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>ファイルが選択されていません。</p>
      )}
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

export default InputFile;
