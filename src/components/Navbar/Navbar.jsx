import { useState, useEffect } from 'react';
import {
  Compass,
  ChevronDown,
  ArrowRight,
  Crown,
  Car,
  Users,
  Landmark,
  Hotel,
  Map,
  Plane,
} from '../Icons';
import { useLang } from '../../context/LanguageContext';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { lang, toggleLang, t } = useLang();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    {
      label: 'Packages',
      href: '#packages',
      subLinks: [
        { label: 'Premium Tours', href: '#packages', icon: Crown, color: '#ff5e1a' },
        { label: 'Daily Rides', href: '#daily-booking', icon: Car, color: '#10b981' },
        { label: 'Family Packages', href: '#packages', icon: Users, color: '#6366f1' },
        { label: 'Pilgrimage Tours', href: '#packages', icon: Landmark, color: '#f59e0b' },
      ],
    },
    { label: 'Daily Rides', href: '#daily-booking' },
    { label: 'Reviews', href: '#reviews' },
    {
      label: 'Services',
      href: '#services',
      subLinks: [
        { label: 'Car Rental', href: '#services', icon: Car, color: '#ff5e1a' },
        { label: 'Hotel Booking', href: '#services', icon: Hotel, color: '#6366f1' },
        { label: 'Tour Guide', href: '#services', icon: Map, color: '#10b981' },
        { label: 'Airport Transfer', href: '#services', icon: Plane, color: '#0ea5e9' },
      ],
    },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  const scrollTo = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    setActiveDropdown(null);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner">
        <a href="#home" className="nav__logo" onClick={(e) => scrollTo(e, '#home')}>
          <div className="nav__logo-mark">
            <Compass size={22} strokeWidth={2.2} />
          </div>
          <div className="nav__logo-text">
            <span className="nav__logo-name">Aarambh</span>
            <span className="nav__logo-sub">Tours &amp; Travels</span>
          </div>
        </a>

        <button
          className={`nav__hamburger ${menuOpen ? 'nav__hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>

        <ul className={`nav__links ${menuOpen ? 'nav__links--open' : ''}`}>
          {navLinks.map((link, i) => (
            <li
              key={i}
              className={`nav__item ${link.subLinks ? 'nav__item--dropdown' : ''}`}
              onMouseEnter={() => link.subLinks && setActiveDropdown(i)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <a href={link.href} className="nav__link" onClick={(e) => scrollTo(e, link.href)}>
                <span>{link.label}</span>
                {link.subLinks && <ChevronDown size={14} className="nav__chevron" />}
              </a>

              {link.subLinks && (
                <div className={`nav__dropdown ${activeDropdown === i ? 'nav__dropdown--open' : ''}`}>
                  {link.subLinks.map((sub, j) => {
                    const Icon = sub.icon;
                    return (
                      <a
                        key={j}
                        href={sub.href}
                        className="nav__dropdown-link"
                        onClick={(e) => scrollTo(e, sub.href)}
                      >
                        <span className="nav__dropdown-icon" style={{ color: sub.color, background: `${sub.color}15` }}>
                          <Icon size={15} strokeWidth={2.2} />
                        </span>
                        <span>{sub.label}</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </li>
          ))}
          <li className="navbar__lang-wrap">
            <button
              type="button"
              className="nav__lang-btn"
              onClick={toggleLang}
              aria-label="Switch language between English and Marathi"
            >
              <span className={lang === 'en' ? 'nav__lang-active' : ''}>EN</span>
              <span className="nav__lang-sep">/</span>
              <span className={lang === 'mr' ? 'nav__lang-active' : ''}>मराठी</span>
            </button>
          </li>
          <li className="nav__item nav__item--cta">
            <a href="#booking" className="nav__cta" onClick={(e) => scrollTo(e, '#booking')}>
              <span>{t('Book Now', 'बुक करा')}</span>
              <ArrowRight size={16} strokeWidth={2.5} className="nav__cta-arrow" />
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
