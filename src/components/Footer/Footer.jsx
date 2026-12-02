import {
  MapPin,
  PhoneCall,
  Mail,
  Clock,
  ArrowRight,
  Instagram,
  MessageCircle,
  ExternalLink,
} from '../Icons';
import logoImg from '../../assets/logo.jpeg';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

function Footer() {
  const scrollTo = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />
      <div className="footer__container">
        {/* Top CTA Banner */}
        <div className="footer__cta-bar">
          <div>
            <span className="footer__cta-kicker">Daily Express &amp; Custom Tours</span>
            <h3 className="footer__cta-title">Ready to travel from Sangamner to Pune?</h3>
          </div>
          <div className="footer__cta-actions">
            <a href="#booking" className="footer__cta-btn" onClick={(e) => scrollTo(e, '#booking')}>
              <span>Book XL6 Seat — ₹400</span>
              <ArrowRight size={16} strokeWidth={2.5} />
            </a>
            <a
              href="https://www.instagram.com/aarambh_tours_and_travels_?fqnt=MXczdjF0YjI2ZG43Yw=="
              target="_blank"
              rel="noreferrer"
              className="footer__ig-pill"
            >
              <Instagram size={17} strokeWidth={2.2} />
              <span>@aarambh_tours_and_travels_</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>

        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">
              <div className="footer__logo-mark">
                <img src={logoImg} alt="Aarambh Tours & Travels Logo" className="footer__logo-img" />
              </div>
              <div>
                <span className="footer__logo-name">Aarambh</span>
                <span className="footer__logo-tagline">Tours &amp; Travels</span>
              </div>
            </div>
            <p className="footer__brand-desc">
              Sangamner's most trusted travel partner. Making every journey safe,
              comfortable, and memorable since 2015.
            </p>
            <div className="footer__socials">
              <a
                href="https://www.instagram.com/aarambh_tours_and_travels_?fqnt=MXczdjF0YjI2ZG43Yw=="
                target="_blank"
                rel="noreferrer"
                className="footer__social footer__social--ig"
                aria-label="Instagram @aarambh_tours_and_travels_"
                title="Follow @aarambh_tours_and_travels_ on Instagram"
              >
                <Instagram size={18} />
                <span>@aarambh_tours_and_travels_</span>
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="footer__social footer__social--wa"
                aria-label="WhatsApp"
                title="Chat on WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          <div className="footer__section">
            <h4 className="footer__section-title">Quick Links</h4>
            <ul className="footer__links">
              {[
                ['Home', '#home'],
                ['Daily Rides', '#daily-booking'],
                ['Tour Packages', '#packages'],
                ['Google Reviews', '#reviews'],
                ['Services', '#services'],
                ['About Us', '#about'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} onClick={(e) => scrollTo(e, href)}>
                    <ArrowRight size={13} />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__section">
            <h4 className="footer__section-title">Popular Routes</h4>
            <ul className="footer__links">
              {[
                ['Sangamner → Pune', '#daily-booking'],
                ['Pune → Sangamner', '#daily-booking'],
                ['Sangamner → Mumbai', '#booking'],
                ['Sangamner → Shirdi', '#packages'],
                ['Sangamner → Nashik', '#booking'],
                ['Airport Transfers', '#services'],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} onClick={(e) => scrollTo(e, href)}>
                    <ArrowRight size={13} />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__section">
            <h4 className="footer__section-title">Contact &amp; Social</h4>
            <div className="footer__contact">
              <div className="footer__contact-item">
                <MapPin size={16} />
                <span>Main Road, Sangamner, Maharashtra 422605</span>
              </div>
              <div className="footer__contact-item">
                <PhoneCall size={16} />
                <a href="tel:+919876543210">+91 98765 43210</a>
              </div>
              <div className="footer__contact-item">
                <Mail size={16} />
                <a href="mailto:info@aarambhtours.com">info@aarambhtours.com</a>
              </div>
              <div className="footer__contact-item">
                <Instagram size={16} />
                <a
                  href="https://www.instagram.com/aarambh_tours_and_travels_?fqnt=MXczdjF0YjI2ZG43Yw=="
                  target="_blank"
                  rel="noreferrer"
                >
                  @aarambh_tours_and_travels_
                </a>
              </div>
              <div className="footer__contact-item">
                <Clock size={16} />
                <span>Open 24/7 — All Days</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {CURRENT_YEAR} Aarambh Tours &amp; Travels. All rights reserved.</p>
          <p>Developed by <strong>Vaibhav Sonawane</strong></p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
