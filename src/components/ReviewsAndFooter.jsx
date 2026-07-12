import { useState } from "react";
import { listing } from "../data/listing.js";
import { StarIcon, GlobeIcon } from "./Icons.jsx";
import Modal from "./Modal.jsx";

function ReviewItem({ r }) {
  return (
    <article className="review">
      <div className="r-head">
        <img src={r.avatar} alt="" loading="lazy" />
        <div>
          <div className="r-name">{r.name}</div>
          <div className="r-sub">{r.tenure}</div>
        </div>
      </div>
      <div className="r-date">
        <StarIcon size={11} /> · {r.date}
      </div>
      <p>{r.text}</p>
    </article>
  );
}

export function Reviews() {
  const { rating, reviewCount, reviews } = listing;
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <section className="section" aria-label="Reviews">
      <div className="reviews-head">
        <StarIcon size={18} /> {rating} · {reviewCount} reviews
      </div>

      <div className="review-bars">
        {reviews.summary.map((s) => (
          <div className="review-bar" key={s.label}>
            <span>{s.label}</span>
            <span className="track" aria-hidden="true">
              <span className="fill" style={{ width: `${(s.value / 5) * 100}%` }} />
            </span>
            <span className="num">{s.value.toFixed(1)}</span>
          </div>
        ))}
      </div>

      <div className="reviews-grid">
        {reviews.items.map((r) => (
          <ReviewItem r={r} key={r.name + r.date} />
        ))}
      </div>

      <div style={{ marginTop: 32 }}>
        <button className="outline-btn" type="button" onClick={() => setModalOpen(true)}>
          Show all {reviewCount} reviews
        </button>
      </div>

      {modalOpen && (
        <Modal
          title={`\u2605 ${rating} · ${reviewCount} reviews`}
          onClose={() => setModalOpen(false)}
          width={1032}
        >
          <div className="review-bars" style={{ marginBottom: 32 }}>
            {reviews.summary.map((s) => (
              <div className="review-bar" key={s.label}>
                <span>{s.label}</span>
                <span className="track" aria-hidden="true">
                  <span className="fill" style={{ width: `${(s.value / 5) * 100}%` }} />
                </span>
                <span className="num">{s.value.toFixed(1)}</span>
              </div>
            ))}
          </div>
          <div className="reviews-grid">
            {reviews.items.map((r) => (
              <ReviewItem r={r} key={"m" + r.name + r.date} />
            ))}
          </div>
        </Modal>
      )}
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="page-shell footer-row">
        <div className="links">
          <span>© 2026 Airbnb Clone (take-home demo)</span>
          <span aria-hidden="true">·</span>
          <a href="#top">Terms</a>
          <span aria-hidden="true">·</span>
          <a href="#top">Sitemap</a>
          <span aria-hidden="true">·</span>
          <a href="#top">Privacy</a>
        </div>
        <div className="links" style={{ fontWeight: 600 }}>
          <a href="#top" style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <GlobeIcon /> English (US)
          </a>
          <a href="#top">£ GBP</a>
        </div>
      </div>
    </footer>
  );
}
