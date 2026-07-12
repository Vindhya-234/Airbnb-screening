// Minimal inline icon set, stroke style matched to Airbnb's icon language.
const S = ({ children, size = 24, vb = 24, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox={`0 0 ${vb} ${vb}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...rest}
  >
    {children}
  </svg>
);

export const AirbnbLogo = (props) => (
  <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M16 1c2 0 3.5 1 4.5 3l8 16.5c.4.9.5 1.7.5 2.5 0 3.3-2.7 6-6 6-2.2 0-4.2-1.2-6-3.2l-1-1.2-1 1.2c-1.8 2-3.8 3.2-6 3.2-3.3 0-6-2.7-6-6 0-.8.1-1.6.5-2.5l8-16.5C12.5 2 14 1 16 1zm0 3c-.9 0-1.5.4-2 1.4L6 21.8c-.2.5-.3.9-.3 1.2 0 1.7 1.3 3 3 3 1.4 0 2.7-.9 4.2-2.8-2-2.6-3.2-5-3.2-7 0-3 2.2-5.2 5.3-5.2s5.3 2.2 5.3 5.2c0 2-1.2 4.4-3.2 7 1.5 1.9 2.8 2.8 4.2 2.8 1.7 0 3-1.3 3-3 0-.3-.1-.7-.3-1.2L18 5.4C17.5 4.4 16.9 4 16 4zm0 10c-1.5 0-2.5 1-2.5 2.4 0 1.2.8 2.9 2.5 5.1 1.7-2.2 2.5-3.9 2.5-5.1C18.5 15 17.5 14 16 14z" />
  </svg>
);

export const SearchIcon = (p) => (
  <S size={13} strokeWidth="3" {...p}>
    <circle cx="10.5" cy="10.5" r="7.5" />
    <path d="m16 16 5.5 5.5" />
  </S>
);

export const GlobeIcon = (p) => (
  <S size={18} {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20M12 2c2.7 2.7 4 6 4 10s-1.3 7.3-4 10c-2.7-2.7-4-6-4-10s1.3-7.3 4-10z" />
  </S>
);

export const MenuIcon = (p) => (
  <S size={16} strokeWidth="2.4" {...p}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </S>
);

export const UserIcon = (p) => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zm0 14a8 8 0 0 1-5.7-2.4c.4-2 3-3.1 5.7-3.1s5.3 1.1 5.7 3.1A8 8 0 0 1 12 20z" />
  </svg>
);

export const StarIcon = ({ size = 14, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 1.5 15.3 8.6l7.7.9-5.7 5.3 1.5 7.7L12 18.6l-6.8 3.9 1.5-7.7L1 9.5l7.7-.9L12 1.5z" />
  </svg>
);

export const ShareIcon = (p) => (
  <S size={16} strokeWidth="2" {...p}>
    <path d="M12 3v13M7 8l5-5 5 5M5 13v7h14v-7" />
  </S>
);

export const HeartIcon = ({ filled, ...p }) => (
  <S size={16} strokeWidth="2" fill={filled ? "var(--rausch)" : "none"} stroke={filled ? "var(--rausch)" : "currentColor"} {...p}>
    <path d="M12 21S3.5 15 3.5 8.8C3.5 5.6 6 3.5 8.7 3.5c1.5 0 2.7.8 3.3 1.8.6-1 1.8-1.8 3.3-1.8 2.7 0 5.2 2.1 5.2 5.3C20.5 15 12 21 12 21z" />
  </S>
);

export const GridIcon = (p) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M1 1h4v4H1zM6 1h4v4H6zM11 1h4v4h-4zM1 6h4v4H1zM6 6h4v4H6zM11 6h4v4h-4zM1 11h4v4H1zM6 11h4v4H6zM11 11h4v4h-4z" />
  </svg>
);

export const DoorIcon = (p) => (
  <S {...p}>
    <path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M3 21h18" />
    <circle cx="15.5" cy="12" r="0.8" fill="currentColor" />
  </S>
);

export const MedalIcon = ({ size = 24, ...p }) => (
  <S size={size} {...p}>
    <circle cx="12" cy="9" r="6" />
    <path d="m8.5 14-2 7 5.5-3 5.5 3-2-7" />
  </S>
);

export const CalendarIcon = (p) => (
  <S {...p}>
    <rect x="3" y="4.5" width="18" height="17" rx="2" />
    <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
  </S>
);

export const BedIcon = (p) => (
  <S size={28} {...p}>
    <path d="M2 11V6a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v5M2 11a2 2 0 0 0-1 2v6h2v-2h18v2h2v-6a2 2 0 0 0-1-2M2 11h20M6 8h5v3M13 8h5v3" transform="translate(0 1)" />
  </S>
);

export const ChevronDown = ({ size = 14, ...p }) => (
  <S size={size} strokeWidth="2.5" {...p}>
    <path d="m5 9 7 7 7-7" />
  </S>
);

export const ChevronRight = ({ size = 16, ...p }) => (
  <S size={size} strokeWidth="2.5" {...p}>
    <path d="m9 5 7 7-7 7" />
  </S>
);

export const ChevronLeft = ({ size = 16, ...p }) => (
  <S size={size} strokeWidth="2.5" {...p}>
    <path d="m15 5-7 7 7 7" />
  </S>
);

export const CloseIcon = ({ size = 16, ...p }) => (
  <S size={size} strokeWidth="2.4" {...p}>
    <path d="m5 5 14 14M19 5 5 19" />
  </S>
);

const amenityPaths = {
  wifi: <path d="M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0M12 19h.01" />,
  kitchen: <><path d="M6 3v7a2 2 0 0 0 2 2v9M8 3v5M4 3v5M16 3c-1.5 0-2.5 3-2.5 6.5 0 2 1 2.5 2.5 2.5v9" /><path d="M16 3c1.5 0 2.5 3 2.5 6.5 0 2-1 2.5-2.5 2.5" /></>,
  workspace: <path d="M3 5h18v10H3zM12 15v4M8 21h8" />,
  tv: <path d="M3 5h18v12H3zM8 21h8M12 17v4" />,
  washer: <><rect x="4" y="3" width="16" height="18" rx="2" /><circle cx="12" cy="13" r="5" /><path d="M4 7h16M17 5h.01" /></>,
  ac: <path d="M12 3v18M3 12h18M5.5 5.5l13 13M18.5 5.5l-13 13" />,
  courtyard: <path d="M12 3c-3 3-5 6-5 9a5 5 0 0 0 10 0c0-3-2-6-5-9zM12 17v4M9 21h6" />,
  coffee: <path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8zM17 9h2a2.5 2.5 0 0 1 0 5h-2M7 3v2M11 3v2" />,
  smoke: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.5" /><path d="M12 3v2M12 19v2" /></>,
  aid: <><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M12 10v6M9 13h6" /></>,
};

export const AmenityIcon = ({ name }) => <S>{amenityPaths[name] || amenityPaths.wifi}</S>;

export const highlightIcon = (name) => {
  if (name === "door") return <DoorIcon />;
  if (name === "medal") return <MedalIcon />;
  return <CalendarIcon />;
};
