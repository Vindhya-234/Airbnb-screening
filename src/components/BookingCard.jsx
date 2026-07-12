import { useMemo, useRef, useState, useEffect } from "react";
import { listing } from "../data/listing.js";
import { StarIcon, ChevronDown } from "./Icons.jsx";

const NIGHT_FALLBACK = 5;
const CLEANING_FEE = 45;
const SERVICE_RATE = 0.14;

function nightsBetween(a, b) {
  if (!a || !b) return 0;
  const ms = new Date(b) - new Date(a);
  return ms > 0 ? Math.round(ms / 86400000) : 0;
}

export default function BookingCard() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState({ adults: 1, children: 0 });
  const [guestsOpen, setGuestsOpen] = useState(false);
  const menuRef = useRef(null);

  // Close guest menu on outside click / Escape.
  useEffect(() => {
    if (!guestsOpen) return;
    const onDown = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setGuestsOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setGuestsOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [guestsOpen]);

  const nights = nightsBetween(checkIn, checkOut) || NIGHT_FALLBACK;
  const c = listing.currency;
  const subtotal = listing.price * nights;
  const service = Math.round(subtotal * SERVICE_RATE);
  const total = subtotal + CLEANING_FEE + service;
  const guestCount = guests.adults + guests.children;

  const guestLabel = useMemo(
    () => `${guestCount} guest${guestCount === 1 ? "" : "s"}`,
    [guestCount]
  );

  const setCount = (key, delta) =>
    setGuests((g) => {
      const next = { ...g, [key]: g[key] + delta };
      if (next.adults < 1 || next[key] < 0 || next.adults + next.children > 4) return g;
      return next;
    });

  return (
    <aside className="booking-card" aria-label="Booking">
      <div className="price-row">
        <span className="amount">{c}{listing.price}</span>
        <span className="per">night</span>
        <span style={{ flex: 1 }} />
        <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 14 }}>
          <StarIcon /> {listing.rating}
          <span style={{ color: "var(--gray)" }}>
            · <u>{listing.reviewCount} reviews</u>
          </span>
        </span>
      </div>

      <div className="date-box">
        <div className="date-top">
          <label className="date-cell">
            <span className="label">Check-in</span>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              aria-label="Check-in date"
            />
          </label>
          <label className="date-cell">
            <span className="label">Checkout</span>
            <input
              type="date"
              value={checkOut}
              min={checkIn || undefined}
              onChange={(e) => setCheckOut(e.target.value)}
              aria-label="Checkout date"
            />
          </label>
        </div>
        <button
          className="guests-cell"
          type="button"
          aria-expanded={guestsOpen}
          onClick={() => setGuestsOpen((o) => !o)}
        >
          <span>
            <span className="label" style={{ display: "block", fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.4px" }}>
              Guests
            </span>
            <span className="value" style={{ fontSize: 14 }}>{guestLabel}</span>
          </span>
          <ChevronDown />
        </button>
      </div>

      {guestsOpen && (
        <div className="guest-menu" ref={menuRef} role="dialog" aria-label="Select guests">
          {[
            { key: "adults", label: "Adults", sub: "Age 13+" },
            { key: "children", label: "Children", sub: "Ages 2–12" },
          ].map((row) => (
            <div className="guest-row" key={row.key}>
              <div>
                <div style={{ fontWeight: 600 }}>{row.label}</div>
                <div style={{ fontSize: 14, color: "var(--gray)" }}>{row.sub}</div>
              </div>
              <div className="stepper">
                <button
                  type="button"
                  onClick={() => setCount(row.key, -1)}
                  disabled={row.key === "adults" ? guests.adults <= 1 : guests.children <= 0}
                  aria-label={`Decrease ${row.label}`}
                >
                  −
                </button>
                <span aria-live="polite">{guests[row.key]}</span>
                <button
                  type="button"
                  onClick={() => setCount(row.key, 1)}
                  disabled={guestCount >= 4}
                  aria-label={`Increase ${row.label}`}
                >
                  +
                </button>
              </div>
            </div>
          ))}
          <div style={{ fontSize: 14, color: "var(--gray)", paddingTop: 8 }}>
            This place has a maximum of 4 guests.
          </div>
        </div>
      )}

      <button className="reserve-btn" type="button">Reserve</button>
      <div className="no-charge">You won't be charged yet</div>

      <div className="fee-row">
        <span className="u">{c}{listing.price} x {nights} nights</span>
        <span>{c}{subtotal}</span>
      </div>
      <div className="fee-row">
        <span className="u">Cleaning fee</span>
        <span>{c}{CLEANING_FEE}</span>
      </div>
      <div className="fee-row">
        <span className="u">Airbnb service fee</span>
        <span>{c}{service}</span>
      </div>
      <div className="fee-total">
        <span>Total before taxes</span>
        <span>{c}{total}</span>
      </div>
    </aside>
  );
}
