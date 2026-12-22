import React, { useCallback, useRef, useState } from "react";
import { createPortal } from "react-dom";
import PropTypes from "prop-types";
import { Icon } from "../Icon/Icon.jsx";
import { ToastContext } from "./ToastContext.js";
import styles from "./Toast.module.scss";

/**
 * zatty Design System — Toast
 * Wrap the app in ToastProvider, then const toast = useToast();
 * toast.push({ title, description, variant }) shows a transient message.
 */
function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const push = useCallback(
    ({ title, description, variant = "info", duration = 5000 }) => {
      const id = nextId.current;
      nextId.current += 1;
      setToasts((current) => [...current.slice(-3), { id, title, description, variant }]);
      if (duration > 0) {
        setTimeout(() => dismiss(id), duration);
      }
      return id;
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={{ push, dismiss }}>
      {children}
      {createPortal(
        <div className={styles.viewport} aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={`${styles.toast} ${styles[toast.variant]}`} role="status">
            <div className={styles.texts}>
              {toast.title ? <p className={styles.title}>{toast.title}</p> : null}
              {toast.description ? <p className={styles.description}>{toast.description}</p> : null}
            </div>
            <button
              type="button"
              className={styles.close}
              aria-label="閉じる"
              onClick={() => dismiss(toast.id)}
            >
              <Icon name="close" size={14} />
            </button>
          </div>
        ))}
        </div>,
        document.body,
      )}
    </ToastContext.Provider>
  );
}

ToastProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export { ToastProvider };
export default ToastProvider;
