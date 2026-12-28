import {
  Compass,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Share2,
} from 'lucide-react';
import './Footer.css';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Explore Experiences', href: '#explore' },
  { label: 'Newsletter', href: '#newsletter' },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', href: '#', icon: Globe },
  { label: 'Facebook', href: '#', icon: Share2 },
  { label: 'Twitter', href: '#', icon: MessageCircle },
  { label: 'YouTube', href: '#', icon: Play },
];


function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="about" className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand */}
          <div className="footer__brand">
            <a href="#home" className="footer__logo">
              <span className="footer__logo-icon" aria-hidden="true">
                <Compass size={20} />
              </span>
              <span className="footer__logo-text">WAYFARER</span>
            </a>
            <p className="footer__tagline">
              Explore More. Experience Everything. Curated travel stays and
              unforgettable outdoor experiences around the globe.
            </p>
            <div className="footer__socials">
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="footer__social-link"
                    aria-label={item.label}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h3 className="footer__heading">Quick Links</h3>
            <ul className="footer__list">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h3 className="footer__heading">Contact</h3>
            <ul className="footer__list footer__contact">
              <li>
                <Mail size={16} aria-hidden="true" />
                <span>hello@wayfarer.travel</span>
              </li>
              <li>
                <Phone size={16} aria-hidden="true" />
                <span>+94 11 234 5678</span>
              </li>
              <li>
                <MapPin size={16} aria-hidden="true" />
                <span>Colombo, Sri Lanka</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {currentYear} WAYFARER. All rights reserved.</p>
          <p>Built as a frontend portfolio project.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
