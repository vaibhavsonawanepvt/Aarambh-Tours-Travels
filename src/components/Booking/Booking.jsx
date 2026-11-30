import { useState } from 'react';
import {
  Car,
  CheckCircle2,
  ArrowRight,
  Calendar,
  MapPin,
  Users,
  PhoneCall,
  User,
  Sparkles,
} from '../Icons';
import './Booking.css';

function Booking() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    from: 'Sangamner',
    to: 'Pune',
    date: '',
    passengers: '1',
    tripType: 'one-way',
    car: 'xl6',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const cars = [
    { id: 'xl6', name: 'Maruti XL6', seats: 6, price: 400, label: 'Popular', color: '#ff5e1a' },
    { id: 'ertiga', name: 'Maruti Ertiga', seats: 7, price: 350, label: 'Value', color: '#0ea5e9' },
    { id: 'innova', name: 'Toyota Innova', seats: 7, price: 500, label: 'Premium', color: '#6366f1' },
    { id: 'swift', name: 'Maruti Swift', seats: 4, price: 300, label: 'Budget', color: '#10b981' },
  ];

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 900);
  };

  const car = cars.find((c) => c.id === form.car);
  const total = car ? car.price * +form.passengers * (form.tripType === 'round' ? 2 : 1) : 0;

  if (submitted) {
    return (
      <section id="booking" className="book">
        <div className="book__done">
          <div className="book__done-check">
            <CheckCircle2 size={46} strokeWidth={2} />
          </div>
          <h2 className="book__done-title">Booking Confirmed!</h2>
          <p className="book__done-text">
            Thank you, <strong>{form.name}</strong>. Your ride has been reserved successfully.
          </p>
          <div className="book__done-info">
            <div className="book__done-row"><span>Route</span><span>{form.from} → {form.to}</span></div>
            <div className="book__done-row"><span>Date</span><span>{form.date}</span></div>
            <div className="book__done-row"><span>Vehicle</span><span>{car?.name}</span></div>
            <div className="book__done-row"><span>Passengers</span><span>{form.passengers}</span></div>
            <div className="book__done-row book__done-row--total"><span>Total Fare</span><span>₹{total}</span></div>
          </div>
          <p className="book__done-note">
            Our dispatch team will call you on <strong>{form.phone}</strong> shortly to confirm pickup.
          </p>
          <button
            type="button"
            className="book__submit"
            onClick={() => {
              setSubmitted(false);
              setForm({ ...form, name: '', phone: '', date: '' });
            }}
          >
            Book Another Ride
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="book">
      <div className="book__inner">
        <div className="book__header">
          <span className="section-label" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
            <Sparkles size={14} strokeWidth={2.5} />
            Instant Reservation
          </span>
          <h2 className="section-title">Book Your Ride</h2>
          <p className="section-desc">Fill in your journey details below and lock in your seat in seconds.</p>
        </div>

        <form className={`book__form ${loading ? 'book__form--loading' : ''}`} onSubmit={submit}>
          {/* Trip Type */}
          <div className="book__row book__row--full">
            <span className="book__label">Trip Type</span>
            <div className="book__toggle">
              {[['one-way', 'One Way'], ['round', 'Round Trip']].map(([v, l]) => (
                <button
                  key={v}
                  type="button"
                  className={`book__toggle-btn ${form.tripType === v ? 'book__toggle-btn--on' : ''}`}
                  onClick={() => setForm({ ...form, tripType: v })}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div className="book__fields">
            <div className="book__row">
              <label className="book__label"><User size={13} /> Full Name</label>
              <input
                className="book__input"
                type="text"
                name="name"
                value={form.name}
                onChange={change}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="book__row">
              <label className="book__label"><PhoneCall size={13} /> Phone Number</label>
              <input
                className="book__input"
                type="tel"
                name="phone"
                value={form.phone}
                onChange={change}
                placeholder="+91 98765 43210"
                required
              />
            </div>

            <div className="book__row">
              <label className="book__label"><MapPin size={13} /> Pickup City</label>
              <select className="book__input" name="from" value={form.from} onChange={change}>
                {['Sangamner', 'Pune', 'Mumbai', 'Nashik', 'Shirdi', 'Ahmednagar'].map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>

            <div className="book__row">
              <label className="book__label"><MapPin size={13} /> Drop City</label>
              <select className="book__input" name="to" value={form.to} onChange={change}>
                {['Pune', 'Sangamner', 'Mumbai', 'Nashik', 'Shirdi', 'Ahmednagar'].map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>

            <div className="book__row">
              <label className="book__label"><Calendar size={13} /> Travel Date</label>
              <input className="book__input" type="date" name="date" value={form.date} onChange={change} required />
            </div>

            <div className="book__row">
              <label className="book__label"><Users size={13} /> Passengers</label>
              <select className="book__input" name="passengers" value={form.passengers} onChange={change}>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>{n} Passenger{n > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Car Selection */}
          <div className="book__row book__row--full">
            <span className="book__label">Select Vehicle</span>
            <div className="book__cars">
              {cars.map((c) => {
                const active = form.car === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`book__car ${active ? 'book__car--on' : ''}`}
                    style={{ '--car-color': c.color }}
                    onClick={() => setForm({ ...form, car: c.id })}
                  >
                    {c.label && (
                      <span className="book__car-label" style={{ background: c.color }}>
                        {c.label}
                      </span>
                    )}
                    <div className="book__car-icon" style={{ color: active ? c.color : 'var(--text-muted)', background: active ? `${c.color}16` : 'var(--bg-light)' }}>
                      <Car size={24} strokeWidth={1.9} />
                    </div>
                    <span className="book__car-name">{c.name}</span>
                    <span className="book__car-info">{c.seats} Seats</span>
                    <span className="book__car-rate" style={{ color: c.color }}>₹{c.price}/seat</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Summary */}
          <div className="book__summary">
            <div className="book__summary-row">
              <span>{car?.name} Fare</span>
              <span>₹{car?.price} × {form.passengers}</span>
            </div>
            {form.tripType === 'round' && (
              <div className="book__summary-row">
                <span>Round Trip Multiplier</span>
                <span>×2</span>
              </div>
            )}
            <div className="book__summary-total">
              <span>Total Estimated Fare</span>
              <span>₹{total}</span>
            </div>
          </div>

          <button type="submit" className="book__submit" disabled={loading}>
            {loading ? (
              <>
                <span className="book__spinner" />
                <span>Confirming...</span>
              </>
            ) : (
              <>
                <span>Confirm Booking</span>
                <ArrowRight size={18} strokeWidth={2.5} />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Booking;
