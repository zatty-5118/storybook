import React, { cloneElement, isValidElement, useId } from "react";
import PropTypes from "prop-types";
import styles from "./FormField.module.scss";

/**
 * zatty Design System — FormField
 * Label + description + error around one control. Injects id,
 * aria-describedby and aria-invalid into the child control.
 */
function FormField({ label, description, error, required = false, htmlFor, children }) {
  const autoId = useId().replace(/:/g, "");
  const controlId = htmlFor || `zds-field-${autoId}`;
  const descriptionId = description ? `${controlId}-description` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(" ") || undefined;

  const control = isValidElement(children)
    ? cloneElement(children, {
        id: children.props.id || controlId,
        "aria-describedby": children.props["aria-describedby"] || describedBy,
        "aria-invalid": children.props["aria-invalid"] ?? (error ? true : undefined),
        invalid: children.props.invalid ?? Boolean(error),
        required: children.props.required ?? required,
      })
    : children;

  return (
    <div className={styles.field}>
      {label ? (
        <label className={styles.label} htmlFor={controlId}>
          {label}
          {required ? (
            <span className={styles.required} aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
      ) : null}
      {description ? (
        <p id={descriptionId} className={styles.description}>
          {description}
        </p>
      ) : null}
      {control}
      {error ? (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

FormField.propTypes = {
  label: PropTypes.node,
  description: PropTypes.node,
  error: PropTypes.node,
  required: PropTypes.bool,
  htmlFor: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export { FormField };
export default FormField;
