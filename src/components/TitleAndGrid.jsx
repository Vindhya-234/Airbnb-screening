import { useState } from "react";
import { listing, allPhotos } from "../data/listing.js";
import { ShareIcon, HeartIcon, GridIcon } from "./Icons.jsx";

export function TitleSection() {
  const [saved, setSaved] = useState(false);
  return (
    <section className="title-section">
      <div className="title-row">
        <h1 className="listing-title">{listing.title}</h1>
        <div className="title-actions">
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
    </section>
  );
}

// Hero grid: 1 large photo + 4 small, "Show all photos" pinned bottom-right.
// Per the brief, BOTH the button and any hero photo open the Photo Tour;
// the Lightbox opens from photos inside the tour.
export function PhotoGrid({ onOpenTour }) {
  const gridPhotos = allPhotos.slice(0, 5);
  return (
    <section aria-label="Listing photos">
      <div className="photo-grid">
        {gridPhotos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            className={`photo-cell${i === 0 ? " hero" : ""}`}
            onClick={onOpenTour}
            aria-label={`Open photo tour: ${photo.alt}`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading={i === 0 ? "eager" : "lazy"}
            />
          </button>
        ))}
        <button className="show-all-photos" type="button" onClick={onOpenTour}>
          <GridIcon /> Show all photos
        </button>
      </div>
    </section>
  );
}
