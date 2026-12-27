import styles from "./Form.module.css";

/* Form layout assembled from the input components. On narrow
 * screens fields stack vertically; when the form is wide
 * enough, short fields marked half sit side by side. Styles
 * live only in Form.module.css; this file uses class names
 * only. */

export const Form = ({ children, onSubmit, className = "" }) => (
  <form
    className={`${styles["c-form"]} ${className}`.trim()}
    noValidate
    onSubmit={(event) => {
      event.preventDefault();
      onSubmit?.(event);
    }}
  >
    {children}
  </form>
);

export const FormGrid = ({ children }) => (
  <div className={styles["c-form__grid"]}>{children}</div>
);

export const FormItem = ({ children, half = false }) => (
  <div
    className={`${styles["c-form__item"]} ${half ? styles["is-half"] : ""}`.trim()}
  >
    {children}
  </div>
);

export const FormSection = ({ title, description, children }) => (
  <fieldset className={styles["c-form__section"]}>
    <legend className={styles["c-form__section-title"]}>{title}</legend>
    {description ? (
      <p className={styles["c-form__section-description"]}>{description}</p>
    ) : null}
    <FormGrid>{children}</FormGrid>
  </fieldset>
);

export const FormActions = ({ children }) => (
  <div className={styles["c-form__actions"]}>{children}</div>
);

export default Form;
