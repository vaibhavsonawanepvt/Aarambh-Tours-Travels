import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Car,
  Users,
  Map,
  Award,
  Headphones,
  ShieldCheck,
  Sparkles,
  Snowflake,
} from '../Icons';
import { useLang } from '../../context/LanguageContext';
import './Hero.css';

function Hero() {
  const [visible, setVisible] = useState(false);
  const { t } = useLang();

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  const stats = [
    { value: '5,000+', label: 'Happy Travelers', icon: Users, color: '#ff5e1a', bg: '#fff1eb' },
    { value: '50+', label: 'Tour Packages', icon: Map, color: '#6366f1', bg: '#eef2ff' },
    { value: '10+', label: 'Years of Trust', icon: Award, color: '#10b981', bg: '#ecfdf5' },
    { value: '24/7', label: 'Customer Support', icon: Headphones, color: '#0ea5e9', bg: '#f0f9ff' },
  ];

  return (
    <section id="home" className="hero">
      <div className="hero__bg">
        <div className="hero__gradient hero__gradient--1" />
        <div className="hero__gradient hero__gradient--2" />
        <div className="hero__gradient hero__gradient--3" />
        <div className="hero__grid-pattern" />
      </div>

      <div className={`hero__container ${visible ? 'hero__container--visible' : ''}`}>
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-pulse" />
            <span>{t('Daily Sangamner ↔ Pune XL6 Service', 'दररोज संगमनेर ↔ पुणे XL6 सेवा')}</span>
          </div>

          <h1 className="hero__heading">
            {t('Your Premium', 'तुमचा सुरक्षित')}
            <span className="hero__heading-accent"> {t('Journey', 'प्रवास')} </span>
            {t('Begins Here', 'इथून सुरू होतो')}
          </h1>

          <p className="hero__text">
            Sangamner's most trusted tours &amp; travels partner. Enjoy daily
            AC Maruti XL6 rides, handcrafted holiday packages, and reliable
            door-to-door service at transparent prices.
          </p>

          <div className="hero__actions">
            <a
              href="#booking"
              className="hero__btn hero__btn--fill"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>Book Your Ride</span>
              <ArrowRight size={18} strokeWidth={2.5} className="hero__btn-icon" />
            </a>
            <a
              href="#packages"
              className="hero__btn hero__btn--outline"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#packages')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <Sparkles size={17} strokeWidth={2.2} />
              <span>Explore Packages</span>
            </a>
          </div>
        </div>

        {/* Featured Daily Ride Card */}
        <div className="hero__card">
          <div className="hero__card-badge">
            <Sparkles size={12} />
            <span>Most Popular</span>
          </div>

          <div className="hero__card-top">
            <div className="hero__card-icon">
              <Car size={32} strokeWidth={1.8} />
            </div>
            <div>
              <span className="hero__card-kicker">Daily Express Cab</span>
              <h3 className="hero__card-title">Maruti Suzuki XL6</h3>
            </div>
          </div>

          <div className="hero__card-route">
            <div className="hero__card-point">
              <span className="hero__card-dot hero__card-dot--from" />
              <span>Sangamner</span>
            </div>
            <div className="hero__card-line">
              <span className="hero__card-dash" />
              <ArrowRight size={16} className="hero__card-arrow" />
            </div>
            <div className="hero__card-point">
              <span className="hero__card-dot hero__card-dot--to" />
              <span>Pune</span>
            </div>
          </div>

          <div className="hero__card-details">
            <div className="hero__card-detail">
              <Snowflake size={16} style={{ color: '#0ea5e9' }} />
              <div>
                <span className="hero__card-detail-label">Comfort</span>
                <span className="hero__card-detail-value">Dual AC Cabin</span>
              </div>
            </div>
            <div className="hero__card-detail">
              <ShieldCheck size={16} style={{ color: '#10b981' }} />
              <div>
                <span className="hero__card-detail-label">Pickup</span>
                <span className="hero__card-detail-value">Door-to-Door</span>
              </div>
            </div>
          </div>

          <div className="hero__card-price">
            <div>
              <span className="hero__card-amount">₹400</span>
              <span className="hero__card-per"> / seat</span>
            </div>
            <a
              href="#daily-booking"
              className="hero__card-book"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#daily-booking')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>Select Seat</span>
              <ArrowRight size={15} strokeWidth={2.5} />
            </a>
          </div>
        </div>
      </div>

      {/* Color-Coded Stats */}
      <div className={`hero__stats ${visible ? 'hero__stats--visible' : ''}`}>
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="hero__stat" style={{ '--stat-color': s.color }}>
              <div className="hero__stat-icon" style={{ color: s.color, background: s.bg }}>
                <Icon size={22} strokeWidth={2.2} />
              </div>
              <div className="hero__stat-info">
                <span className="hero__stat-val">{s.value}</span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Hero;
