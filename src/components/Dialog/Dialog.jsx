import React, { useEffect, useId, useRef } from "react";
import PropTypes from "prop-types";
import { IconButton } from "../IconButton/IconButton.jsx";
import styles from "./Dialog.module.scss";

const CloseIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

/**
 * zatty Design System — Dialog
 * Built on the native <dialog> element: focus trapping, Esc and the
 * backdrop come from the browser. Controlled with `open` / `onClose`.
 */
function Dialog({
  open = false,
  onClose,
  title,
  description,
  size = "md",
  closeOnBackdrop = true,
  footer,
  children,
}) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleCancel = (event) => {
    // Esc: let the parent decide by closing through state.
    event.preventDefault();
    onClose?.();
  };

  const handleBackdropClick = (event) => {
    if (!closeOnBackdrop) return;
    const dialog = dialogRef.current;
    if (event.target === dialog) {
      onClose?.();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className={`${styles.dialog} ${styles[size]}`}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descriptionId : undefined}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
    >
      <div className={styles.panel}>
        <div className={styles.header}>
          <div className={styles.heading}>
            {title ? (
              <h2 id={titleId} className={styles.title}>
                {title}
              </h2>
            ) : null}
            {description ? (
              <p id={descriptionId} className={styles.description}>
                {description}
              </p>
            ) : null}
          </div>
          <IconButton label="閉じる" size="sm" onClick={() => onClose?.()}>
            {CloseIcon}
          </IconButton>
        </div>
        <div className={styles.body}>{children}</div>
        {footer ? <div className={styles.footer}>{footer}</div> : null}
      </div>
    </dialog>
  );
}

Dialog.propTypes = {
  open: PropTypes.bool,
  onClose: PropTypes.func,
  title: PropTypes.node,
  description: PropTypes.node,
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  closeOnBackdrop: PropTypes.bool,
  footer: PropTypes.node,
  children: PropTypes.node,
};

export { Dialog };
export default Dialog;
