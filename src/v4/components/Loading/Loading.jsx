import { useId } from "react";
import styles from "./Loading.module.css";

const Bone = ({ kind = "line", width }) => (
  <span
    aria-hidden="true"
    className={`${styles["c-loading__bone"]} ${
      kind === "title"
        ? styles["c-loading__bone--title"]
        : kind === "image"
          ? styles["c-loading__bone--image"]
          : kind === "avatar"
            ? styles["c-loading__bone--avatar"]
            : styles["c-loading__bone--line"]
    }`}
    style={width ? { width } : undefined}
  />
);

const Skeleton = ({ layout, size }) => {
  const sizeClass =
    size === "sm" ? styles["c-loading__skeleton--sm"] : size === "lg" ? styles["c-loading__skeleton--lg"] : "";
  const lines = (widths) => (
    <span className={styles["c-loading__skeleton-lines"]}>
      {widths.map((width, index) => (
        <Bone
          key={`${width}-${index}`}
          kind={index === 0 ? "title" : "line"}
          width={width}
        />
      ))}
    </span>
  );

  if (layout === "list") {
    return (
      <span aria-hidden="true" className={`${styles["c-loading__skeleton"]} ${styles["c-loading__skeleton--list"]} ${sizeClass}`}>
        {[0, 1, 2].map((row) => (
          <span key={row} className={styles["c-loading__skeleton-row"]}>
            <Bone kind="avatar" />
            <span className={styles["c-loading__skeleton-row-lines"]}>
              <Bone kind="line" width={row === 1 ? "55%" : "70%"} />
              <Bone kind="line" width={row === 2 ? "45%" : "90%"} />
            </span>
          </span>
        ))}
      </span>
    );
  }

  if (layout === "text") {
    return (
      <span aria-hidden="true" className={`${styles["c-loading__skeleton"]} ${sizeClass}`}>
        {lines(["45%", "100%", "100%", "88%", "62%"])}
      </span>
    );
  }

  return (
    <span aria-hidden="true" className={`${styles["c-loading__skeleton"]} ${sizeClass}`}>
      <Bone kind="image" />
      {lines(["60%", "100%", "85%", "45%"])}
    </span>
  );
};

export const Loading = ({
  variant = "spinner",
  label = "読み込んでいます",
  description = "少しお待ちください。",
  size = "md",
  layout = "card",
  value = 65,
  indeterminate = false,
  showLabel = true,
  showValue = true,
  tone = "primary",
  align = "center",
}) => {
  const generatedId = useId().replaceAll(":", "");
  const descriptionId = description ? `c-loading-${generatedId}` : undefined;
  const clampedValue = Math.min(100, Math.max(0, Number(value) || 0));
  const spinnerSizeClass =
    size === "sm"
      ? styles["c-loading__spinner--sm"]
      : size === "lg"
        ? styles["c-loading__spinner--lg"]
        : "";
  const trackSizeClass =
    size === "sm"
      ? styles["c-loading__track--sm"]
      : size === "lg"
        ? styles["c-loading__track--lg"]
        : "";
  const labelClass = showLabel ? styles["c-loading__label"] : styles["c-loading__sr-only"];
  const descriptionClass = showLabel ? styles["c-loading__description"] : styles["c-loading__sr-only"];

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={label}
      aria-describedby={descriptionId}
      className={`${styles["c-loading"]} ${align === "center" ? styles["c-loading--center"] : ""} ${
        tone === "neutral" ? styles["c-loading--neutral"] : ""
      }`}
    >
      {variant === "spinner" ? (
        <>
          <span aria-hidden="true" className={`${styles["c-loading__spinner"]} ${spinnerSizeClass}`} />
          <p className={labelClass}>{label}</p>
          {description ? (
            <p id={descriptionId} className={descriptionClass}>
              {description}
            </p>
          ) : null}
        </>
      ) : null}

      {variant === "skeleton" ? (
        <>
          <p className={labelClass}>{label}</p>
          {description ? (
            <p id={descriptionId} className={descriptionClass}>
              {description}
            </p>
          ) : null}
          <Skeleton layout={layout} size={size} />
        </>
      ) : null}

      {variant === "progress" ? (
        <>
          <span className={styles["c-loading__progress-head"]}>
            <span className={labelClass}>{label}</span>
            {showValue && !indeterminate ? (
              <span aria-hidden="true" className={styles["c-loading__value"]}>
                {clampedValue}%
              </span>
            ) : null}
          </span>
          <span
            role="progressbar"
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={indeterminate ? undefined : clampedValue}
            aria-valuetext={indeterminate ? undefined : `${clampedValue}%`}
            className={`${styles["c-loading__track"]} ${trackSizeClass}`}
          >
            <span
              aria-hidden="true"
              className={`${styles["c-loading__bar"]} ${indeterminate ? styles["is-indeterminate"] : ""}`}
              style={indeterminate ? undefined : { width: `${clampedValue}%` }}
            />
          </span>
          {description ? (
            <p id={descriptionId} className={descriptionClass}>
              {description}
            </p>
          ) : null}
        </>
      ) : null}
    </div>
  );
};

export default Loading;
