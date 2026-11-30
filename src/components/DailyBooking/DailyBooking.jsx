import { useState } from 'react';
import {
  Car,
  Snowflake,
  Music,
  ShieldCheck,
  Luggage,
  Zap,
  Check,
  X,
  User,
  ArrowRight,
  Clock,
  PhoneCall,
  Sparkles,
} from '../Icons';
import './DailyBooking.css';

function DailyBooking() {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const bookedSeats = [2, 5];
  const pricePerSeat = 400;

  const toggleSeat = (n) => {
    if (bookedSeats.includes(n)) return;
    setSelectedSeats((prev) =>
      prev.includes(n) ? prev.filter((s) => s !== n) : [...prev, n]
    );
  };

  const schedules = [
    { time: '06:00 AM', from: 'Sangamner', to: 'Pune', seats: 4, status: 'available' },
    { time: '08:30 AM', from: 'Sangamner', to: 'Pune', seats: 2, status: 'filling' },
    { time: '11:00 AM', from: 'Sangamner', to: 'Pune', seats: 6, status: 'available' },
    { time: '02:00 PM', from: 'Pune', to: 'Sangamner', seats: 1, status: 'last-few' },
    { time: '05:00 PM', from: 'Pune', to: 'Sangamner', seats: 5, status: 'available' },
    { time: '08:00 PM', from: 'Pune', to: 'Sangamner', seats: 0, status: 'full' },
  ];

  const statusLabel = {
    available: 'Available',
    filling: 'Filling Fast',
    'last-few': 'Last Few',
    full: 'Sold Out',
  };

  const features = [
    { label: 'Dual Air Conditioned', icon: Snowflake, color: '#0ea5e9' },
    { label: 'Captain Comfort Seats', icon: Sparkles, color: '#6366f1' },
    { label: 'Premium Music System', icon: Music, color: '#f43f5e' },
    { label: 'Fully Insured & Safe', icon: ShieldCheck, color: '#10b981' },
    { label: 'Spacious Luggage Boot', icon: Luggage, color: '#f59e0b' },
    { label: 'Fast USB Charging', icon: Zap, color: '#ff5e1a' },
  ];

  return (
    <section id="daily-booking" className="daily">
      <div className="daily__inner">
        <div className="daily__header">
          <span className="section-label" style={{ background: 'var(--accent-light)', color: 'var(--accent-dark)' }}>
            <Car size={14} strokeWidth={2.5} />
            Daily Express Service
          </span>
          <h2 className="section-title">Sangamner ↔ Pune Daily Rides</h2>
          <p className="section-desc">
            Travel comfortably in our AC Maruti Suzuki XL6 with door-to-door pickup and verified drivers.
          </p>
        </div>

        <div className="daily__grid">
          {/* Vehicle + Seat Selection */}
          <div className="daily__vehicle">
            <div className="daily__vehicle-header">
              <div className="daily__vehicle-brand">
                <div className="daily__vehicle-icon">
                  <Car size={26} strokeWidth={2} />
                </div>
                <div>
                  <h3 className="daily__vehicle-name">Maruti Suzuki XL6</h3>
                  <p className="daily__vehicle-type">6-Seater Premium MPV</p>
                </div>
              </div>
              <div className="daily__vehicle-price">
                <span className="daily__vehicle-amount">₹{pricePerSeat}</span>
                <span className="daily__vehicle-per">per seat</span>
              </div>
            </div>

            <div className="daily__features">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <div key={i} className="daily__feature">
                    <span className="daily__feature-icon" style={{ color: f.color, background: `${f.color}15` }}>
                      <Icon size={14} strokeWidth={2.3} />
                    </span>
                    <span>{f.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Interactive Seat Map */}
            <div className="daily__seats">
              <div className="daily__seats-head">
                <h4 className="daily__seats-title">Select Your Preferred Seats</h4>
                <span className="daily__seats-hint">Click to select</span>
              </div>
              <div className="daily__seat-layout">
                <div className="daily__driver-box">
                  <div className="daily__seat daily__seat--driver" title="Driver">
                    <User size={18} strokeWidth={2} />
                  </div>
                  <span className="daily__driver-label">Driver</span>
                </div>

                <div className="daily__seat-rows">
                  {[1, 2, 3, 4, 5, 6].map((n) => {
                    const booked = bookedSeats.includes(n);
                    const selected = selectedSeats.includes(n);
                    return (
                      <button
                        key={n}
                        type="button"
                        className={`daily__seat ${booked ? 'daily__seat--booked' : ''} ${selected ? 'daily__seat--selected' : ''}`}
                        onClick={() => toggleSeat(n)}
                        disabled={booked}
                      >
                        {booked ? (
                          <X size={16} strokeWidth={2.5} />
                        ) : selected ? (
                          <Check size={16} strokeWidth={2.8} />
                        ) : (
                          <span>S{n}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="daily__legend">
                <span className="daily__legend-item">
                  <span className="daily__legend-dot daily__legend-dot--avail" /> Available
                </span>
                <span className="daily__legend-item">
                  <span className="daily__legend-dot daily__legend-dot--sel" /> Selected
                </span>
                <span className="daily__legend-item">
                  <span className="daily__legend-dot daily__legend-dot--booked" /> Booked
                </span>
              </div>

              {selectedSeats.length > 0 && (
                <div className="daily__selection">
                  <div>
                    <span className="daily__selection-count">{selectedSeats.length} seat(s) selected</span>
                    <span className="daily__selection-seats">
                      Seats: {[...selectedSeats].sort((a, b) => a - b).map((s) => `S${s}`).join(', ')}
                    </span>
                  </div>
                  <div className="daily__selection-right">
                    <span className="daily__selection-total">₹{selectedSeats.length * pricePerSeat}</span>
                    <a
                      href="#booking"
                      className="daily__selection-btn"
                      onClick={(e) => {
                        e.preventDefault();
                        document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      Book <ArrowRight size={14} strokeWidth={2.5} />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Schedule */}
          <div className="daily__schedule">
            <div className="daily__schedule-top">
              <h3 className="daily__schedule-heading">
                <Clock size={20} strokeWidth={2.2} style={{ color: 'var(--primary)' }} />
                <span>Today's Departure Schedule</span>
              </h3>
            </div>

            <div className="daily__schedule-list">
              {schedules.map((s, i) => (
                <div key={i} className={`daily__trip daily__trip--${s.status}`}>
                  <div className="daily__trip-time">{s.time}</div>
                  <div className="daily__trip-route">
                    <span className="daily__trip-from">{s.from}</span>
                    <ArrowRight size={15} strokeWidth={2.2} className="daily__trip-arrow" />
                    <span className="daily__trip-to">{s.to}</span>
                  </div>
                  <div className="daily__trip-info">
                    <span className={`daily__trip-status daily__trip-status--${s.status}`}>
                      {statusLabel[s.status]}
                    </span>
                    {s.status !== 'full' && (
                      <span className="daily__trip-seats">{s.seats} seats left</span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="daily__help">
              <div className="daily__help-icon">
                <PhoneCall size={20} strokeWidth={2.2} />
              </div>
              <div className="daily__help-body">
                <h4>Need a Custom Pickup?</h4>
                <p>Call us and we'll arrange a convenient pickup right from your doorstep.</p>
              </div>
              <a
                href="#contact"
                className="daily__help-link"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Contact</span>
                <ArrowRight size={14} strokeWidth={2.5} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DailyBooking;
