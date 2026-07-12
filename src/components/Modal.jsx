import { useEffect, useRef } from "react";
import { lockScroll, unlockScroll } from "../utils/scrollLock.js";
import { CloseIcon } from "./Icons.jsx";

// Centered dialog matching Airbnb's modal style: dimmed backdrop, white card
// with 12px radius, X close button top-left, sticky title bar, scrollable body.
// Closes on Escape, backdrop click, or the X. Locks page scroll while open.
export default function Modal({ title, onClose, children, width = 780 }) {
  const cardRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    lockScroll();
    closeBtnRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "Tab") {
        const focusables = cardRef.current?.querySelectorAll(
          "button, a[href], input, [tabindex]:not([tabindex='-1'])"
        );
        if (!focusables?.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      unlockScroll();
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={{ maxWidth: width }}
        ref={cardRef}
      >
        <div className="modal-head">
          <button
            className="icon-round modal-close"
            type="button"
            onClick={onClose}
            ref={closeBtnRef}
            aria-label="Close"
          >
            <CloseIcon size={14} />
          </button>
        </div>
        <div className="modal-body">
          {title && <h2 className="modal-title">{title}</h2>}
          {children}
        </div>
      </div>
    </div>
  );
}
