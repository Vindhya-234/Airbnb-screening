import { useEffect, useRef, useState } from "react";
import { listing, allPhotos } from "../data/listing.js";
import { lockScroll, unlockScroll } from "../utils/scrollLock.js";
import { ChevronLeft, ShareIcon, HeartIcon } from "./Icons.jsx";

// Full-screen photo tour: slides up over the page, photos grouped by room,
// quick-nav thumbnails jump to each room, any photo opens the Lightbox.
export default function PhotoTour({ onClose, onOpenLightbox, lightboxOpen = false }) {
  const [closing, setClosing] = useState(false);
  const [saved, setSaved] = useState(false);
  const overlayRef = useRef(null);
  const closeBtnRef = useRef(null);

  // Escape must close only the topmost overlay: when the Lightbox is layered
  // on top of the tour, the tour ignores Escape (the Lightbox handles it).
  const lightboxOpenRef = useRef(lightboxOpen);
  lightboxOpenRef.current = lightboxOpen;

  // Scroll lock + initial focus + Escape to close + focus restore on close.
  useEffect(() => {
    const previouslyFocused = document.activeElement;
    lockScroll();
    closeBtnRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape" && !lightboxOpenRef.current) requestClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      unlockScroll();
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const requestClose = () => {
    setClosing(true);
    setTimeout(onClose, 280); // let the slide-down animation play
  };

  const jumpTo = (room) => {
    const el = overlayRef.current?.querySelector(`[data-room="${CSS.escape(room)}"]`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className={`tour-overlay${closing ? " closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Photo tour"
      ref={overlayRef}
    >
      <div className="tour-topbar">
        <button
          className="icon-round"
          type="button"
          onClick={requestClose}
          ref={closeBtnRef}
          aria-label="Close photo tour"
        >
          <ChevronLeft />
        </button>
        <div className="tour-actions">
          <button className="text-action" type="button">
            <ShareIcon /> Share
          </button>
          <button
            className="text-action"
            type="button"
            aria-pressed={saved}
            onClick={() => setSaved((s) => !s)}
          >
            <HeartIcon filled={saved} /> {saved ? "Saved" : "Save"}
          </button>
        </div>
      </div>

      <div className="tour-body">
        {/* Room quick-nav */}
        <nav className="tour-nav" aria-label="Jump to room">
          {listing.photoTour.map((section) => (
            <button key={section.room} type="button" onClick={() => jumpTo(section.room)}>
              <img src={section.photos[0].src} alt="" loading="lazy" />
              <div className="tn-label">{section.room}</div>
            </button>
          ))}
        </nav>

        {/* Grouped photo sections */}
        {listing.photoTour.map((section) => (
          <section className="tour-section" key={section.room} data-room={section.room}>
            <h3>{section.room}</h3>
            <div className="tour-grid">
              {section.photos.map((photo, i) => (
                <button
                  key={photo.src}
                  type="button"
                  className={`tour-photo${i === 0 ? " wide" : ""}`}
                  onClick={() => onOpenLightbox(allPhotos.findIndex((p) => p.src === photo.src))}
                  aria-label={`Open photo: ${photo.alt}`}
                >
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
