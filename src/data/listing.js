// ─────────────────────────────────────────────────────────────────────────────
// SINGLE SOURCE OF LISTING DATA
// To match the reference page exactly, edit ONLY this file:
// swap photo URLs for the reference screenshots and update the copy.
// Every component reads from here.
// ─────────────────────────────────────────────────────────────────────────────

const img = (id, w = 1200, h = 800) => `https://picsum.photos/id/${id}/${w}/${h}`;

export const listing = {
  title: "Serene, artsy 1BR in Camden | Heart of London",
  location: "Camden Town, London, United Kingdom",
  rating: 4.92,
  reviewCount: 128,
  isGuestFavourite: true,
  type: "Entire rental unit hosted by Amelia",
  capacity: "2 guests · 1 bedroom · 1 bed · 1 bath",
  price: 142, // per night
  currency: "£",
  host: {
    name: "Amelia",
    isSuperhost: true,
    yearsHosting: 7,
    avatar: "https://picsum.photos/id/64/160/160",
  },
  highlights: [
    {
      icon: "door",
      title: "Self check-in",
      body: "Check yourself in with the smartlock.",
    },
    {
      icon: "medal",
      title: "Amelia is a Superhost",
      body: "Superhosts are experienced, highly rated hosts.",
    },
    {
      icon: "calendar",
      title: "Free cancellation before 14 Aug",
      body: "Get a full refund if you change your mind.",
    },
  ],
  description:
    "Welcome to our light-filled Camden flat, a calm one-bedroom retreat two minutes from the canal and five from Camden Market. Tall sash windows, mid-century furniture and a wall of books make it a favourite with writers and weekenders alike.\n\nThe space\nThe open-plan living room has a full sofa, a dining nook for two and a dedicated work desk with fast Wi-Fi. The bedroom sleeps two on a queen bed with hotel-grade linen. The kitchen is fully equipped — hob, oven, dishwasher, Nespresso machine — and the bathroom has a rainfall shower.\n\nGuest access\nYou'll have the entire flat to yourselves, plus a small shared courtyard at the back.",
  amenities: [
    { icon: "wifi", label: "Fast wifi – 250 Mbps" },
    { icon: "kitchen", label: "Kitchen" },
    { icon: "workspace", label: "Dedicated workspace" },
    { icon: "tv", label: "HDTV with Netflix" },
    { icon: "washer", label: "Free washer – in unit" },
    { icon: "ac", label: "Air conditioning" },
    { icon: "courtyard", label: "Shared back courtyard" },
    { icon: "coffee", label: "Coffee maker: Nespresso" },
    { icon: "smoke", label: "Smoke alarm" },
    { icon: "aid", label: "First aid kit" },
  ],
  amenitiesTotal: 32,
  // Grouped amenities shown in the "Show all amenities" modal (32 items,
  // grouped by category like the real Airbnb dialog; `unavailable` renders
  // struck-through under "Not included").
  amenityGroups: [
    {
      group: "Bathroom",
      items: ["Hair dryer", "Shampoo", "Body soap", "Hot water", "Rainfall shower"],
    },
    {
      group: "Bedroom and laundry",
      items: [
        "Free washer – in unit",
        "Essentials: towels, bed sheets, soap and toilet paper",
        "Hangers",
        "Bed linens",
        "Extra pillows and blankets",
        "Iron",
      ],
    },
    {
      group: "Entertainment",
      items: ["HDTV with Netflix", "Books and reading material"],
    },
    {
      group: "Heating and cooling",
      items: ["Air conditioning", "Central heating"],
    },
    {
      group: "Home safety",
      items: ["Smoke alarm", "Carbon monoxide alarm", "First aid kit", "Fire extinguisher"],
    },
    {
      group: "Internet and office",
      items: ["Fast wifi – 250 Mbps", "Dedicated workspace"],
    },
    {
      group: "Kitchen and dining",
      items: [
        "Kitchen",
        "Refrigerator",
        "Dishwasher",
        "Stove",
        "Oven",
        "Coffee maker: Nespresso",
        "Cooking basics",
        "Dishes and silverware",
        "Wine glasses",
      ],
    },
    {
      group: "Outdoor",
      items: ["Shared back courtyard"],
    },
    {
      group: "Services",
      items: ["Self check-in", "Smart lock"],
    },
    {
      group: "Not included",
      items: [
        { label: "Security cameras on property", unavailable: true },
        { label: "Private entrance", unavailable: true },
      ],
    },
  ],
  sleeping: { label: "Bedroom", detail: "1 queen bed" },
  reviews: {
    summary: [
      { label: "Cleanliness", value: 4.9 },
      { label: "Accuracy", value: 5.0 },
      { label: "Check-in", value: 5.0 },
      { label: "Communication", value: 4.9 },
      { label: "Location", value: 4.8 },
      { label: "Value", value: 4.7 },
    ],
    items: [
      {
        name: "Priya",
        date: "June 2026",
        avatar: "https://picsum.photos/id/342/96/96",
        tenure: "8 years on Airbnb",
        text: "Gorgeous flat in a perfect location. Amelia's guide to the neighbourhood was spot on — we ate incredibly well all weekend. Would absolutely stay again.",
      },
      {
        name: "Tom",
        date: "May 2026",
        avatar: "https://picsum.photos/id/338/96/96",
        tenure: "3 years on Airbnb",
        text: "Exactly as pictured. Quiet at night despite being so central, and the check-in was completely seamless.",
      },
      {
        name: "Sofia",
        date: "May 2026",
        avatar: "https://picsum.photos/id/399/96/96",
        tenure: "5 years on Airbnb",
        text: "The desk setup made it easy to work a couple of days while my partner explored. Great coffee machine, great water pressure, great host.",
      },
      {
        name: "Daniel",
        date: "April 2026",
        avatar: "https://picsum.photos/id/453/96/96",
        tenure: "1 year on Airbnb",
        text: "Superb little flat — the photos honestly undersell it. Two minutes to the canal walk, which we did every morning.",
      },
      {
        name: "Hana",
        date: "April 2026",
        avatar: "https://picsum.photos/id/375/96/96",
        tenure: "6 years on Airbnb",
        text: "Immaculately clean and beautifully decorated. Amelia responded to every message within minutes.",
      },
      {
        name: "Marcus",
        date: "March 2026",
        avatar: "https://picsum.photos/id/447/96/96",
        tenure: "4 years on Airbnb",
        text: "One of the best Airbnbs we've stayed in. The bed is genuinely comfortable and the neighbourhood guide is a treasure.",
      },
    ],
  },
  // Photos grouped by room — drives the hero grid, the Photo Tour and the Lightbox.
  photoTour: [
    {
      room: "Living room",
      photos: [
        { src: img(1040), alt: "Living room with tall sash windows and mid-century sofa" },
        { src: img(1048), alt: "Reading corner with wall of books" },
        { src: img(106), alt: "Dining nook for two by the window" },
        { src: img(1084, 800, 1000), alt: "Work desk with lamp" },
      ],
    },
    {
      room: "Bedroom",
      photos: [
        { src: img(164), alt: "Queen bed with hotel-grade linen" },
        { src: img(160), alt: "Bedroom wardrobe and mirror" },
        { src: img(1069, 800, 1000), alt: "Bedside table detail" },
      ],
    },
    {
      room: "Kitchen",
      photos: [
        { src: img(292), alt: "Fully equipped kitchen with hob and oven" },
        { src: img(225), alt: "Nespresso machine and open shelving" },
      ],
    },
    {
      room: "Bathroom",
      photos: [
        { src: img(1080), alt: "Bathroom with rainfall shower" },
        { src: img(342, 800, 1000), alt: "Bathroom sink detail" },
      ],
    },
    {
      room: "Exterior",
      photos: [
        { src: img(1031), alt: "Shared back courtyard" },
        { src: img(1043), alt: "Street view of the building in Camden" },
        { src: img(122), alt: "Camden canal two minutes away" },
      ],
    },
  ],
};

// Flat, ordered list of every photo (used by the Lightbox for prev/next).
export const allPhotos = listing.photoTour.flatMap((section) =>
  section.photos.map((p) => ({ ...p, room: section.room }))
);
