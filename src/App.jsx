import { useCallback, useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import { TitleSection, PhotoGrid } from "./components/TitleAndGrid.jsx";
import ListingBody from "./components/ListingBody.jsx";
import { Reviews, Footer } from "./components/ReviewsAndFooter.jsx";
import PhotoTour from "./components/PhotoTour.jsx";
import Lightbox from "./components/Lightbox.jsx";

const TOUR_PARAM = "PHOTO_TOUR_SCROLLABLE";

const tourInUrl = () =>
  new URLSearchParams(window.location.search).get("modal") === TOUR_PARAM;

// Three views per the brief:
//   1. Listing Page  — the base page below
//   2. Photo Tour    — full-screen gallery, URL-synced to ?modal=PHOTO_TOUR_SCROLLABLE
//                      (opened from "Show all photos" OR any hero photo; browser
//                      back/forward opens and closes it, matching real Airbnb)
//   3. Lightbox      — single-photo viewer, opened from any photo inside the tour
export default function App() {
  const [tourOpen, setTourOpen] = useState(tourInUrl());
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openTour = useCallback(() => {
    if (!tourInUrl()) {
      const url = new URL(window.location.href);
      url.searchParams.set("modal", TOUR_PARAM);
      window.history.pushState({ modal: TOUR_PARAM }, "", url);
    }
    setTourOpen(true);
  }, []);

  const closeTour = useCallback(() => {
    setTourOpen(false);
    setLightboxIndex(null);
    if (tourInUrl()) {
      const url = new URL(window.location.href);
      url.searchParams.delete("modal");
      window.history.pushState({}, "", url);
    }
  }, []);

  // Browser back/forward toggles the tour to match the URL.
  useEffect(() => {
    const onPop = () => {
      const shouldBeOpen = tourInUrl();
      setTourOpen(shouldBeOpen);
      if (!shouldBeOpen) setLightboxIndex(null);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return (
    <div id="top">
      <Header />
      <main className="page-shell">
        <TitleSection />
        <PhotoGrid onOpenTour={openTour} />
        <ListingBody />
        <Reviews />
      </main>
      <Footer />

      {tourOpen && (
        <PhotoTour
          onClose={closeTour}
          onOpenLightbox={(i) => setLightboxIndex(i)}
          lightboxOpen={lightboxIndex !== null}
        />
      )}
      {lightboxIndex !== null && (
        <Lightbox startIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} />
      )}
    </div>
  );
}
