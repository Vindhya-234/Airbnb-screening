import {
  AirbnbLogo,
  SearchIcon,
  GlobeIcon,
  MenuIcon,
  UserIcon,
} from "./Icons.jsx";

export default function Header() {
  return (
    <header className="header">
      <div className="page-shell header-inner">
        <a className="logo" href="/" aria-label="Airbnb clone homepage">
          <AirbnbLogo />
          <span className="logo-word">airbnb</span>
        </a>

        <div className="search-pill" role="search">
          <button className="seg" type="button">Anywhere</button>
          <span className="divider" aria-hidden="true" />
          <button className="seg" type="button">Any week</button>
          <span className="divider" aria-hidden="true" />
          <button className="seg muted" type="button">Add guests</button>
          <button className="search-btn" type="button" aria-label="Search">
            <SearchIcon />
          </button>
        </div>

        <div className="header-right">
          <button className="host-link" type="button">Airbnb your home</button>
          <button className="icon-round" type="button" aria-label="Choose language and region">
            <GlobeIcon />
          </button>
          <button className="profile-pill" type="button" aria-label="Open user menu">
            <MenuIcon />
            <span className="avatar-dot"><UserIcon /></span>
          </button>
        </div>
      </div>
    </header>
  );
}
