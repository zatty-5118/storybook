import { useEffect, useId, useRef, useState } from "react";
import { Button } from "../Button/Button.jsx";
import { Icon } from "../Icon/Icon.jsx";
import styles from "./Modal.module.css";

const sizeClassNames = {
  sm: styles.dialogSm,
  md: styles.dialogMd,
  lg: styles.dialogLg,
};

export const Modal = ({
  title = "変更を保存しますか",
  content = "入力した内容を保存します。保存した内容は、あとから変更できます。",
  triggerLabel = "モーダルを開く",
  primaryLabel = "保存する",
  secondaryLabel = "キャンセル",
  variant = "default",
  size = "md",
  defaultOpen = false,
  closeOnBackdrop = true,
  showCloseButton = true,
}) => {
  const generatedId = useId().replaceAll(":", "");
  const titleId = `c-modal-${generatedId}-title`;
  const bodyId = `c-modal-${generatedId}-body`;
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const triggerRef = useRef(null);
  const dialogRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    setIsOpen(defaultOpen);
  }, [defaultOpen]);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        const triggerButton =
          triggerRef.current?.querySelector("button") ?? triggerRef.current;
        triggerButton?.focus();
      }
      wasOpenRef.current = false;
      return undefined;
    }
    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dialog = dialogRef.current;
    const focusable = dialog?.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    (focusable?.[0] ?? dialog)?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialog) return;
      const items = Array.from(
        dialog.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);
  const primaryVariant = variant === "danger" ? "danger" : "primary";
  const dialogClassName = [
    styles.dialog,
    sizeClassNames[size] ?? sizeClassNames.md,
  ].join(" ");

  return (
    <div className={styles.root}>
      <span ref={triggerRef} className={styles.triggerWrap}>
        <Button
          variant="primary"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(true)}
          className={styles.actionButton}
        >
          {triggerLabel}
        </Button>
      </span>
      {isOpen ? (
        <div
          onMouseDown={(event) => {
            if (closeOnBackdrop && event.target === event.currentTarget) close();
          }}
          className={styles.backdrop}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={bodyId}
            tabIndex={-1}
            onMouseDown={(event) => {
              if (closeOnBackdrop && event.target === event.currentTarget) close();
            }}
            className={dialogClassName}
          >
            <div className={styles.header}>
              <h2 id={titleId} className={styles.title}>
                {title}
              </h2>
              {showCloseButton ? (
                <span className={styles.closeWrap}>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconOnly
                    icon={<Icon name="close" size={24} stroke={2} />}
                    ariaLabel="閉じる"
                    onClick={close}
                    className={styles.closeButton}
                  />
                </span>
              ) : null}
            </div>
            <div id={bodyId} className={styles.body}>
              {content}
            </div>
            <div className={styles.actions}>
              <Button
                variant={primaryVariant}
                onClick={close}
                className={styles.actionButton}
              >
                {primaryLabel}
              </Button>
              {secondaryLabel ? (
                <Button
                  variant="outline"
                  onClick={close}
                  className={styles.actionButton}
                >
                  {secondaryLabel}
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Modal;
