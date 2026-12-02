import { ShieldCheck, Clock, Headphones, Car, Star, Award, Sparkles } from '../Icons';
import logoImg from '../../assets/logo.jpeg';
import './About.css';

function About() {
  const reasons = [
    { icon: ShieldCheck, title: 'Safe & Verified', desc: 'Insured fleet with background-verified drivers', color: '#10b981', bg: '#ecfdf5' },
    { icon: Sparkles, title: 'Transparent Pricing', desc: 'Zero hidden charges — best rates guaranteed', color: '#ff5e1a', bg: '#fff1eb' },
    { icon: Clock, title: 'Always Punctual', desc: 'On-time pickups for every daily & tour ride', color: '#0ea5e9', bg: '#f0f9ff' },
    { icon: Headphones, title: '24/7 Support', desc: 'Dedicated assistance before and during trips', color: '#6366f1', bg: '#eef2ff' },
    { icon: Car, title: 'Clean AC Fleet', desc: 'Sanitized, spacious XL6 & premium vehicles', color: '#f59e0b', bg: '#fffbeb' },
    { icon: Star, title: '5,000+ Happy Riders', desc: 'Highest-rated travel partner in Sangamner', color: '#f43f5e', bg: '#fff1f2' },
  ];

  return (
    <section id="about" className="about">
      <div className="about__container">
        <div className="about__content">
          <div className="about__text">
            <span className="section-label" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
              <Award size={14} strokeWidth={2.5} />
              About Aarambh
            </span>
            <h2 className="about__title">Sangamner's Most Trusted Travel Partner</h2>
            <p className="about__desc">
              <strong>Aarambh Tours &amp; Travels</strong> has been serving Sangamner and Ahmednagar
              district for over a decade. What began as a dedicated cab service has grown into a
              full-service travel agency trusted by thousands of families and daily commuters.
            </p>
            <p className="about__desc">
              We specialize in daily Sangamner ↔ Pune Maruti XL6 rides, custom family tour
              packages, pilgrimage trips, and corporate travel — always prioritizing safety, comfort,
              and punctuality.
            </p>
            <div className="about__owner">
              <div className="about__owner-avatar">
                <img src={logoImg} alt="Aarambh Tours & Travels" className="about__owner-img" />
              </div>
              <div className="about__owner-info">
                <span className="about__owner-name">Aarambh Tours &amp; Travels</span>
                <span className="about__owner-role">Your Journey Begins With Excellence</span>
              </div>
            </div>
          </div>

          <div className="about__image">
            <div className="about__image-card">
              <div className="about__image-badge">Since 2015</div>
              <div className="about__image-logo-wrap">
                <img src={logoImg} alt="Aarambh Tours & Travels Emblem" className="about__image-logo" />
              </div>
              <h3 className="about__image-title">Driven by Trust &amp; Comfort</h3>
              <div className="about__image-stats">
                <div className="about__image-stat">
                  <span className="about__image-stat-num">10+</span>
                  <span className="about__image-stat-label">Years</span>
                </div>
                <div className="about__image-stat">
                  <span className="about__image-stat-num">50+</span>
                  <span className="about__image-stat-label">Routes</span>
                </div>
                <div className="about__image-stat">
                  <span className="about__image-stat-num">20+</span>
                  <span className="about__image-stat-label">Vehicles</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="about__reasons">
          <h3 className="about__reasons-title">Why Travelers Choose Us</h3>
          <div className="about__reasons-grid">
            {reasons.map((r, i) => {
              const Icon = r.icon;
              return (
                <div key={i} className="about__reason" style={{ '--reason-color': r.color }}>
                  <div className="about__reason-icon" style={{ color: r.color, background: r.bg }}>
                    <Icon size={22} strokeWidth={2.2} />
                  </div>
                  <div>
                    <span className="about__reason-title">{r.title}</span>
                    <span className="about__reason-desc">{r.desc}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
