import { useState } from 'react';
import { Compass, Menu, X } from 'lucide-react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Explore', href: '#explore' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'About Us', href: '#about' },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        {/* Brand Logo */}
        <a href="#home" className="navbar__logo" onClick={handleLinkClick}>
          <span className="navbar__logo-icon" aria-hidden="true">
            <Compass size={22} />
          </span>
          <span className="navbar__logo-text">WAYFARER</span>
        </a>

        {/* Desktop Links */}
        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__links">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="navbar__link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Actions */}
        <div className="navbar__actions">
          <button type="button" className="navbar__signin">
            Sign In
          </button>
          <button type="button" className="navbar__cta">
            Join Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="navbar__toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`navbar__mobile ${menuOpen ? 'is-open' : ''}`}
      >
        <ul className="navbar__mobile-links">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="navbar__mobile-link"
                onClick={handleLinkClick}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__mobile-actions">
          <button type="button" className="navbar__signin" onClick={handleLinkClick}>
            Sign In
          </button>
          <button type="button" className="navbar__cta" onClick={handleLinkClick}>
            Join Now
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
