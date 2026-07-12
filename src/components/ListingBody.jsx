import { useState } from "react";
import { listing } from "../data/listing.js";
import {
  StarIcon,
  MedalIcon,
  BedIcon,
  ChevronRight,
  AmenityIcon,
  highlightIcon,
} from "./Icons.jsx";
import BookingCard from "./BookingCard.jsx";
import Modal from "./Modal.jsx";

function Overview() {
  return (
    <div className="section overview">
      <div>
        <h2>{listing.type}</h2>
        <div className="capacity">{listing.capacity}</div>
        <div className="stats">
          <StarIcon /> <strong>{listing.rating}</strong>
          <span className="dot">·</span>
          <button className="link-strong" type="button">
            {listing.reviewCount} reviews
          </button>
          <span className="dot">·</span>
          <button className="link-strong" type="button">
            {listing.location}
          </button>
        </div>
      </div>
      <div className="host-badge">
        <img className="host-avatar" src={listing.host.avatar} alt={`Host ${listing.host.name}`} />
        {listing.host.isSuperhost && (
          <span className="medal" title="Superhost">
            <MedalIcon size={12} />
          </span>
        )}
      </div>
    </div>
  );
}

function Highlights() {
  return (
    <div className="section">
      {listing.highlights.map((h) => (
        <div className="highlight" key={h.title}>
          {highlightIcon(h.icon)}
          <div>
            <div className="h-title">{h.title}</div>
            <div className="h-body">{h.body}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Description() {
  const [modalOpen, setModalOpen] = useState(false);
  const full = listing.description;
  const preview = full.split("\n\n")[0];
  return (
    <div className="section description">
      <p>{preview}</p>
      <button
        className="show-more"
        type="button"
        onClick={() => setModalOpen(true)}
      >
        Show more <ChevronRight size={14} />
      </button>
      {modalOpen && (
        <Modal title="About this space" onClose={() => setModalOpen(false)} width={780}>
          <div className="about-text">{full}</div>
        </Modal>
      )}
    </div>
  );
}

function Sleeping() {
  return (
    <div className="section">
      <h2>Where you'll sleep</h2>
      <div className="sleep-card">
        <BedIcon />
        <div className="s-title">{listing.sleeping.label}</div>
        <div className="s-sub">{listing.sleeping.detail}</div>
      </div>
    </div>
  );
}

function Amenities() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <div className="section">
      <h2>What this place offers</h2>
      <div className="amenities-grid">
        {listing.amenities.map((a) => (
          <div className="amenity" key={a.label}>
            <AmenityIcon name={a.icon} />
            <span>{a.label}</span>
          </div>
        ))}
      </div>
      <button className="outline-btn" type="button" onClick={() => setModalOpen(true)}>
        Show all {listing.amenitiesTotal} amenities
      </button>

      {modalOpen && (
        <Modal title="What this place offers" onClose={() => setModalOpen(false)} width={780}>
          {listing.amenityGroups.map((g) => (
            <div className="amenity-group" key={g.group}>
              <h3>{g.group}</h3>
              {g.items.map((item) => {
                const label = typeof item === "string" ? item : item.label;
                const unavailable = typeof item === "object" && item.unavailable;
                return (
                  <div
                    className={`amenity-line${unavailable ? " unavailable" : ""}`}
                    key={label}
                  >
                    <span>{label}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </Modal>
      )}
    </div>
  );
}

export default function ListingBody() {
  return (
    <div className="listing-body">
      <div>
        <Overview />
        <Highlights />
        <Description />
        <Sleeping />
        <Amenities />
      </div>
      <div className="booking-col">
        <BookingCard />
      </div>
    </div>
  );
}
