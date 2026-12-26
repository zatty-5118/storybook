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
    <div className={styles["c-input-file"]}>
      <span className={styles["c-input-file__label"]}>
        {label}
        {required ? <span className={styles["c-input-file__required"]}>必須</span> : null}
      </span>
      <label
        htmlFor={inputId}
        className={[
          styles["c-input-file__control"],
          error ? styles["is-error"] : "",
          disabled ? styles["is-disabled"] : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <Icon name="upload" size={20} stroke={2} />
        {buttonLabel}
        <input
          id={inputId}
          className={styles["c-input-file__input"]}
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
        <ul className={styles["c-input-file__names"]}>
          {fileNames.map((fileName) => (
            <li key={fileName}>{fileName}</li>
          ))}
        </ul>
      ) : (
        <p className={styles["c-input-file__empty"]}>ファイルが選択されていません。</p>
      )}
      {hint ? (
        <p id={hintId} className={styles["c-input-file__hint"]}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className={styles["c-input-file__error"]}>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default InputFile;
