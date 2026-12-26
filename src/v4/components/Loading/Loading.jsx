import { useId } from "react";
import styles from "./Loading.module.css";

const Bone = ({ kind = "line", width }) => (
  <span
    aria-hidden="true"
    className={`${styles.bone} ${
      kind === "title"
        ? styles.boneTitle
        : kind === "image"
          ? styles.boneImage
          : kind === "avatar"
            ? styles.boneAvatar
            : styles.boneLine
    }`}
    style={width ? { width } : undefined}
  />
);

const Skeleton = ({ layout, size }) => {
  const sizeClass =
    size === "sm" ? styles.skeletonSm : size === "lg" ? styles.skeletonLg : "";
  const lines = (widths) => (
    <span className={styles.skeletonLines}>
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
      <span aria-hidden="true" className={`${styles.skeleton} ${styles.skeletonList} ${sizeClass}`}>
        {[0, 1, 2].map((row) => (
          <span key={row} className={styles.skeletonRow}>
            <Bone kind="avatar" />
            <span className={styles.skeletonRowLines}>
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
      <span aria-hidden="true" className={`${styles.skeleton} ${sizeClass}`}>
        {lines(["45%", "100%", "100%", "88%", "62%"])}
      </span>
    );
  }

  return (
    <span aria-hidden="true" className={`${styles.skeleton} ${sizeClass}`}>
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
  const sizeClass =
    size === "sm" ? styles.sm : size === "lg" ? styles.lg : "";
  const labelClass = showLabel ? styles.label : styles.srOnly;
  const descriptionClass = showLabel ? styles.description : styles.srOnly;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={label}
      aria-describedby={descriptionId}
      className={`${styles.root} ${align === "center" ? styles.center : ""} ${
        tone === "neutral" ? styles.neutral : ""
      }`}
    >
      {variant === "spinner" ? (
        <>
          <span aria-hidden="true" className={`${styles.spinner} ${sizeClass}`} />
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
          <span className={styles.progressHead}>
            <span className={labelClass}>{label}</span>
            {showValue && !indeterminate ? (
              <span aria-hidden="true" className={styles.value}>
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
            className={`${styles.track} ${sizeClass}`}
          >
            <span
              aria-hidden="true"
              className={`${styles.bar} ${indeterminate ? styles.barIndeterminate : ""}`}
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
