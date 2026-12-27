import { useId, useRef, useState } from "react";
import { Button } from "../Button/Button.jsx";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./File.module.css";

/* File picker assembled with its label, hint, and error
 * message. Files can be chosen with the button or dropped on
 * the dashed area, and chosen files are listed with their
 * size and a remove button. Styles live only in
 * File.module.css; this file uses class names only. */

const stateClasses = {
  hover: "is-hover",
  focus: "is-focus",
  dragging: "is-dragging",
};

const formatSize = (bytes) => {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export const FileField = (props) => {
  const {
    id,
    label = "ファイル",
    hint,
    error,
    required = false,
    accept,
    multiple = false,
    defaultFiles = [],
    disabled = false,
    state,
    name,
    onChange,
    className = "",
  } = props;

  const generatedId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const inputId = id ?? `file-${generatedId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const inputRef = useRef(null);
  const [files, setFiles] = useState(defaultFiles);
  const [dragging, setDragging] = useState(false);

  const applyFiles = (nextFiles) => {
    setFiles(nextFiles);
    onChange?.(nextFiles);
  };

  const handleSelect = (event) => {
    const selected = Array.from(event.target.files ?? []).map((file) => ({
      name: file.name,
      size: file.size,
    }));
    applyFiles(multiple ? [...files, ...selected] : selected);
    event.target.value = "";
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    if (disabled) {
      return;
    }
    const dropped = Array.from(event.dataTransfer.files ?? []).map((file) => ({
      name: file.name,
      size: file.size,
    }));
    if (dropped.length > 0) {
      applyFiles(multiple ? [...files, ...dropped] : dropped.slice(0, 1));
    }
  };

  const removeFile = (index) => () => {
    applyFiles(files.filter((_, fileIndex) => fileIndex !== index));
  };

  const dropClasses = [
    styles["c-file__drop"],
    error ? styles["is-error"] : "",
    disabled ? styles["is-disabled"] : "",
    dragging ? styles["is-dragging"] : "",
    stateClasses[state] ? styles[stateClasses[state]] : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`${styles["c-file"]} ${className}`.trim()}>
      <span className={styles["c-file__label"]} id={`${inputId}-label`}>
        {required ? (
          <span className={styles["c-file__required"]}>必須</span>
        ) : null}
        {label}
      </span>
      {hint ? (
        <p className={styles["c-file__hint"]} id={hintId}>
          {hint}
        </p>
      ) : null}
      <div
        className={dropClasses}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) {
            setDragging(true);
          }
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <span className={styles["c-file__icon"]} aria-hidden="true">
          <Icon name="upload" size={28} stroke={1.75} />
        </span>
        <p className={styles["c-file__guide"]}>
          ここにファイルを落とすか、ボタンから選んでください。
        </p>
        <Button
          label="ファイルを選ぶ"
          variant="outline"
          size="sm"
          disabled={disabled}
          onClick={() => inputRef.current?.click()}
        />
        <input
          className={styles["c-file__input"]}
          id={inputId}
          ref={inputRef}
          name={name}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          required={required && files.length === 0}
          aria-labelledby={`${inputId}-label`}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            [hintId, errorId].filter(Boolean).join(" ") || undefined
          }
          onChange={handleSelect}
        />
      </div>
      {files.length > 0 ? (
        <ul className={styles["c-file__list"]}>
          {files.map((file, index) => (
            <li className={styles["c-file__item"]} key={`${file.name}-${index}`}>
              <span className={styles["c-file__item-icon"]} aria-hidden="true">
                <Icon name="check" size={18} stroke={2} />
              </span>
              <span className={styles["c-file__item-name"]}>{file.name}</span>
              <span className={styles["c-file__item-size"]}>
                {formatSize(file.size)}
              </span>
              <button
                className={styles["c-file__remove"]}
                type="button"
                aria-label={`${file.name}を取り消す`}
                disabled={disabled}
                onClick={removeFile(index)}
              >
                <Icon name="close" size={18} stroke={2} />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {error ? (
        <p className={styles["c-file__error"]} id={errorId} role="alert">
          <span className={styles["c-file__error-icon"]} aria-hidden="true">
            <Icon name="error" size={16} stroke={2} />
          </span>
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default FileField;
