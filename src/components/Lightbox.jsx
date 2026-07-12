import { useCallback, useEffect, useRef, useState } from "react";
import { allPhotos } from "../data/listing.js";
import { lockScroll, unlockScroll } from "../utils/scrollLock.js";
import { ChevronLeft, ChevronRight, CloseIcon } from "./Icons.jsx";

// Single-photo viewer: black stage, "n / total" counter, prev/next arrows,
// ← / → keyboard navigation, Escape to close, basic focus trap.
export default function Lightbox({ startIndex = 0, onClose }) {
  const [index, setIndex] = useState(startIndex);
  const rootRef = useRef(null);
  const closeBtnRef = useRef(null);
  const total = allPhotos.length;

  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);
  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    lockScroll();
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Tab") {
        // Simple focus trap: cycle within the lightbox.
        const focusables = rootRef.current?.querySelectorAll("button");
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
  }, [onClose, prev, next]);

  // Preload neighbours for instant navigation.
  useEffect(() => {
    [index - 1, index + 1].forEach((i) => {
      const p = allPhotos[(i + total) % total];
      const img = new Image();
      img.src = p.src;
    });
  }, [index, total]);

  const photo = allPhotos[index];

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" ref={rootRef}>
      <div className="lb-topbar">
        <button className="lb-close" type="button" onClick={onClose} ref={closeBtnRef}>
          <CloseIcon /> Close
        </button>
        <div className="lb-counter" aria-live="polite">
          {index + 1} / {total}
        </div>
        <span style={{ width: 88 }} aria-hidden="true" />
      </div>

      <div className="lb-stage">
        <button className="lb-arrow" type="button" onClick={prev} aria-label="Previous photo">
          <ChevronLeft size={20} />
        </button>
        <div className="lb-frame">
          <img key={photo.src} src={photo.src} alt={photo.alt} />
          <div className="lb-caption">
            {photo.room} — {photo.alt}
          </div>
        </div>
        <button className="lb-arrow" type="button" onClick={next} aria-label="Next photo">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
