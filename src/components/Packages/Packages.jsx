import { useState } from 'react';
import {
  MapPin,
  Star,
  Check,
  ArrowRight,
  Sparkles,
  Crown,
  Users,
  Compass,
  Landmark,
  Plane,
  Hotel,
  Car,
} from '../Icons';
import './Packages.css';

function Packages() {
  const [tab, setTab] = useState('all');

  const packages = [
    {
      id: 1,
      name: 'Goa Beach Getaway',
      category: 'premium',
      duration: '3 Days / 2 Nights',
      price: 8999,
      was: 12999,
      rating: 4.8,
      reviews: 245,
      tag: 'Bestseller',
      gradient: 'linear-gradient(135deg, #0ea5e9, #2563eb)',
      accent: '#0ea5e9',
      icon: Plane,
      features: ['Beachfront Hotel', 'Breakfast Included', 'Sightseeing Tours', 'AC Transport'],
    },
    {
      id: 2,
      name: 'Mahabaleshwar Hills',
      category: 'family',
      duration: '2 Days / 1 Night',
      price: 4999,
      was: 6999,
      rating: 4.6,
      reviews: 189,
      tag: 'Family Pick',
      gradient: 'linear-gradient(135deg, #10b981, #059669)',
      accent: '#10b981',
      icon: Compass,
      features: ['Hill Resort Stay', 'All Meals', 'Guided Tours', 'AC Vehicle'],
    },
    {
      id: 3,
      name: 'Shirdi Pilgrimage',
      category: 'pilgrimage',
      duration: '1 Day Trip',
      price: 1499,
      was: 2499,
      rating: 4.9,
      reviews: 512,
      tag: 'Top Rated',
      gradient: 'linear-gradient(135deg, #f59e0b, #ea580c)',
      accent: '#f59e0b',
      icon: Landmark,
      features: ['AC XL6 Ride', 'VIP Darshan', 'Prasad Included', 'Tour Guide'],
    },
    {
      id: 4,
      name: 'Kashmir Valley Dream',
      category: 'premium',
      duration: '5 Days / 4 Nights',
      price: 24999,
      was: 34999,
      rating: 4.9,
      reviews: 98,
      tag: 'Luxury',
      gradient: 'linear-gradient(135deg, #6366f1, #4f46e5)',
      accent: '#6366f1',
      icon: Crown,
      features: ['Flights Included', 'Luxury Hotel', 'All Meals', 'Houseboat Stay'],
    },
    {
      id: 5,
      name: 'Lonavala Adventure',
      category: 'adventure',
      duration: '2 Days / 1 Night',
      price: 3499,
      was: 4999,
      rating: 4.5,
      reviews: 320,
      tag: 'Adventure',
      gradient: 'linear-gradient(135deg, #14b8a6, #0d9488)',
      accent: '#14b8a6',
      icon: MapPin,
      features: ['Resort Stay', 'Guided Trekking', 'Valley Points', 'AC Transport'],
    },
    {
      id: 6,
      name: 'Royal Rajasthan',
      category: 'premium',
      duration: '7 Days / 6 Nights',
      price: 29999,
      was: 44999,
      rating: 4.7,
      reviews: 156,
      tag: 'Heritage',
      gradient: 'linear-gradient(135deg, #f43f5e, #e11d48)',
      accent: '#f43f5e',
      icon: Hotel,
      features: ['Heritage Hotels', 'All Meals', 'Private Car', 'Expert Guide'],
    },
  ];

  const tabs = [
    { id: 'all', label: 'All Packages', icon: Sparkles },
    { id: 'premium', label: 'Premium', icon: Crown },
    { id: 'family', label: 'Family', icon: Users },
    { id: 'adventure', label: 'Adventure', icon: Compass },
    { id: 'pilgrimage', label: 'Pilgrimage', icon: Landmark },
  ];

  const list = tab === 'all' ? packages : packages.filter((p) => p.category === tab);

  return (
    <section id="packages" className="pkg">
      <div className="pkg__inner">
        <div className="pkg__header">
          <span className="section-label" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
            <Sparkles size={14} strokeWidth={2.5} />
            Curated Tour Packages
          </span>
          <h2 className="section-title">Explore Our Premium Packages</h2>
          <p className="section-desc">
            Handcrafted tours for every traveler — from relaxing weekend getaways to luxury family vacations.
          </p>
        </div>

        <div className="pkg__tabs">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                className={`pkg__tab ${tab === t.id ? 'pkg__tab--on' : ''}`}
                onClick={() => setTab(t.id)}
              >
                <Icon size={15} strokeWidth={2.2} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        <div className="pkg__grid">
          {list.map((p) => {
            const PkgIcon = p.icon;
            const discount = Math.round((1 - p.price / p.was) * 100);
            return (
              <div key={p.id} className="pkg__card" style={{ '--pkg-accent': p.accent }}>
                <div className="pkg__card-top" style={{ background: p.gradient }}>
                  <span className="pkg__card-tag">{p.tag}</span>
                  <div className="pkg__card-visual">
                    <PkgIcon size={44} strokeWidth={1.6} />
                  </div>
                  <span className="pkg__card-dur">{p.duration}</span>
                </div>

                <div className="pkg__card-body">
                  <h3 className="pkg__card-name">{p.name}</h3>

                  <div className="pkg__card-rating">
                    <div className="pkg__card-stars">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={13}
                          style={{ color: i < Math.floor(p.rating) ? '#f59e0b' : '#cbd5e1' }}
                        />
                      ))}
                    </div>
                    <span className="pkg__card-rv">
                      {p.rating} ({p.reviews} reviews)
                    </span>
                  </div>

                  <div className="pkg__card-feats">
                    {p.features.map((f, i) => (
                      <span key={i} className="pkg__card-feat">
                        <span className="pkg__card-feat-check">
                          <Check size={12} strokeWidth={2.8} />
                        </span>
                        <span>{f}</span>
                      </span>
                    ))}
                  </div>

                  <div className="pkg__card-bottom">
                    <div className="pkg__card-pricing">
                      <span className="pkg__card-was">₹{p.was.toLocaleString()}</span>
                      <span className="pkg__card-price">₹{p.price.toLocaleString()}</span>
                      <span className="pkg__card-pp">/person</span>
                    </div>
                    <span className="pkg__card-save">{discount}% OFF</span>
                  </div>

                  <a
                    href="#booking"
                    className="pkg__card-btn"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    <Car size={15} strokeWidth={2.2} />
                    <span>Book Package</span>
                    <ArrowRight size={15} strokeWidth={2.5} className="pkg__card-btn-arrow" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Packages;
