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
  Clock,
  ShieldCheck,
  MessageCircle,
} from '../Icons';
import Toast from '../Toast/Toast';
import './Booking.css';

const TIME_SLOTS = ['06:00 AM', '08:30 AM', '11:00 AM', '02:00 PM', '05:00 PM', '08:00 PM'];
const CITIES = ['Sangamner', 'Pune', 'Mumbai', 'Nashik', 'Shirdi', 'Ahmednagar'];

function Booking() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    from: 'Sangamner',
    to: 'Pune',
    date: '',
    timeSlot: '08:30 AM',
    passengers: '1',
    pickupPoint: '',
    tripType: 'one-way',
    car: 'xl6',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const cars = [
    { id: 'xl6', name: 'Maruti XL6', seats: 6, price: 400, label: 'Popular', color: '#ff5e1a' },
    { id: 'ertiga', name: 'Maruti Ertiga', seats: 7, price: 350, label: 'Value', color: '#0ea5e9' },
    { id: 'innova', name: 'Toyota Innova', seats: 7, price: 500, label: 'Premium', color: '#6366f1' },
    { id: 'swift', name: 'Maruti Swift', seats: 4, price: 300, label: 'Budget', color: '#10b981' },
  ];

  const validate = (data) => {
    const nextErrors = {};
    const trimmedName = data.name.trim();
    const digits = data.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');

    if (!trimmedName) {
      nextErrors.name = 'Please enter your full name.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!digits) {
      nextErrors.phone = 'Please enter your mobile number.';
    } else if (!/^[6-9]\d{9}$/.test(digits)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }

    if (data.from === data.to) {
      nextErrors.to = 'Drop city must be different from pickup city.';
    }

    if (!data.date) {
      nextErrors.date = 'Please select your travel date.';
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const chosen = new Date(`${data.date}T00:00:00`);
      if (chosen < today) {
        nextErrors.date = 'Travel date cannot be in the past.';
      }
    }

    if (!data.pickupPoint.trim()) {
      nextErrors.pickupPoint = 'Please enter a pickup landmark or area.';
    }

    return nextErrors;
  };

  const change = (e) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);
    if (errors[name] || (name === 'from' && errors.to)) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        if (name === 'from' && updated.from !== updated.to) delete copy.to;
        return copy;
      });
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setToast({
        type: 'error',
        title: 'Please check your details',
        message: 'Fix the highlighted red fields before confirming.',
        duration: 4000,
      });
      return;
    }

    setErrors({});
    setLoading(true);
    setTimeout(() => {
      const id = `AT-${Math.floor(1000 + Math.random() * 9000)}`;
      setBookingId(id);
      setSubmitted(true);
      setLoading(false);
      setToast({
        type: 'success',
        title: `Booking Confirmed (${id})`,
        message: `${form.from} → ${form.to} on ${form.date} (${form.timeSlot}).`,
        duration: 5000,
      });
    }, 800);
  };

  const car = cars.find((c) => c.id === form.car);
  const total = car ? car.price * +form.passengers * (form.tripType === 'round' ? 2 : 1) : 0;

  const whatsappReceiptUrl = `https://wa.me/919876543210?text=${encodeURIComponent(
    `Hello Aarambh Tours & Travels!\nBooking ID: ${bookingId}\nName: ${form.name}\nPhone: ${form.phone}\nRoute: ${form.from} -> ${form.to} (${form.tripType})\nDate & Time: ${form.date} at ${form.timeSlot}\nPickup: ${form.pickupPoint}\nVehicle: ${car?.name}\nPassengers: ${form.passengers}\nTotal Fare: Rs.${total}`
  )}`;

  return (
    <section id="booking" className="book">
      <Toast toast={toast} onClose={() => setToast(null)} />

      <div className="book__inner">
        {submitted ? (
          <div className="book__done">
            <div className="book__done-check">
              <CheckCircle2 size={46} strokeWidth={2} />
            </div>
            <span className="book__done-id">Booking ID: {bookingId}</span>
            <h2 className="book__done-title">Booking Confirmed!</h2>
            <p className="book__done-text">
              Thank you, <strong>{form.name}</strong>. Your ride has been reserved successfully.
            </p>
            <div className="book__done-info">
              <div className="book__done-row"><span>Route</span><span>{form.from} → {form.to} ({form.tripType === 'round' ? 'Round Trip' : 'One Way'})</span></div>
              <div className="book__done-row"><span>Date &amp; Time</span><span>{form.date} • {form.timeSlot}</span></div>
              <div className="book__done-row"><span>Pickup Landmark</span><span>{form.pickupPoint}</span></div>
              <div className="book__done-row"><span>Vehicle</span><span>{car?.name}</span></div>
              <div className="book__done-row"><span>Passengers</span><span>{form.passengers}</span></div>
              <div className="book__done-row book__done-row--total"><span>Total Fare</span><span>₹{total}</span></div>
            </div>
            <p className="book__done-note">
              Our dispatch team will call you on <strong>{form.phone}</strong> shortly to confirm driver details.
            </p>
            <div className="book__done-actions">
              <a
                href={whatsappReceiptUrl}
                target="_blank"
                rel="noreferrer"
                className="book__wa-btn"
              >
                <MessageCircle size={18} />
                <span>Send on WhatsApp</span>
              </a>
              <button
                type="button"
                className="book__submit"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ ...form, name: '', phone: '', date: '', pickupPoint: '' });
                }}
              >
                Book Another Ride
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="book__header">
              <span className="section-label" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
                <Sparkles size={14} strokeWidth={2.5} />
                Instant Reservation
              </span>
              <h2 className="section-title">Book Your Ride</h2>
              <p className="section-desc">Fill in your journey details below and lock in your seat in seconds.</p>
            </div>

            <form className={`book__form ${loading ? 'book__form--loading' : ''}`} onSubmit={submit} noValidate>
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
                  <label className="book__label" htmlFor="book-name"><User size={13} /> Full Name</label>
                  <input
                    id="book-name"
                    className={`book__input ${errors.name ? 'book__input--error' : ''}`}
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={change}
                    placeholder="Enter your full name"
                  />
                  {errors.name && <span className="book__error">{errors.name}</span>}
                </div>

                <div className="book__row">
                  <label className="book__label" htmlFor="book-phone"><PhoneCall size={13} /> Phone Number</label>
                  <input
                    id="book-phone"
                    className={`book__input ${errors.phone ? 'book__input--error' : ''}`}
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={change}
                    placeholder="9876543210"
                  />
                  {errors.phone && <span className="book__error">{errors.phone}</span>}
                </div>

                <div className="book__row">
                  <label className="book__label" htmlFor="book-from"><MapPin size={13} /> Pickup City</label>
                  <select id="book-from" className="book__input" name="from" value={form.from} onChange={change}>
                    {CITIES.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>

                <div className="book__row">
                  <label className="book__label" htmlFor="book-to"><MapPin size={13} /> Drop City</label>
                  <select
                    id="book-to"
                    className={`book__input ${errors.to ? 'book__input--error' : ''}`}
                    name="to"
                    value={form.to}
                    onChange={change}
                  >
                    {CITIES.map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                  {errors.to && <span className="book__error">{errors.to}</span>}
                </div>

                <div className="book__row">
                  <label className="book__label" htmlFor="book-date"><Calendar size={13} /> Travel Date</label>
                  <input
                    id="book-date"
                    className={`book__input ${errors.date ? 'book__input--error' : ''}`}
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={change}
                  />
                  {errors.date && <span className="book__error">{errors.date}</span>}
                </div>

                <div className="book__row">
                  <label className="book__label" htmlFor="book-time"><Clock size={13} /> Departure Time</label>
                  <select id="book-time" className="book__input" name="timeSlot" value={form.timeSlot} onChange={change}>
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>

                <div className="book__row">
                  <label className="book__label" htmlFor="book-passengers"><Users size={13} /> Passengers</label>
                  <select id="book-passengers" className="book__input" name="passengers" value={form.passengers} onChange={change}>
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>{n} Passenger{n > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>

                <div className="book__row">
                  <label className="book__label" htmlFor="book-landmark"><MapPin size={13} /> Pickup Landmark</label>
                  <input
                    id="book-landmark"
                    className={`book__input ${errors.pickupPoint ? 'book__input--error' : ''}`}
                    type="text"
                    name="pickupPoint"
                    value={form.pickupPoint}
                    onChange={change}
                    placeholder="e.g. Bus Stand, Main Road"
                  />
                  {errors.pickupPoint && <span className="book__error">{errors.pickupPoint}</span>}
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

              {/* Summary & Features */}
              <div className="book__summary">
                <div className="book__summary-row">
                  <span>{car?.name} Fare ({form.timeSlot})</span>
                  <span>₹{car?.price} × {form.passengers}</span>
                </div>
                {form.tripType === 'round' && (
                  <div className="book__summary-row">
                    <span>Round Trip Multiplier</span>
                    <span>×2</span>
                  </div>
                )}
                <div className="book__summary-row">
                  <span>Doorstep Pickup &amp; AC Cabin</span>
                  <span style={{ color: 'var(--accent-dark)', fontWeight: 700 }}>Included</span>
                </div>
                <div className="book__summary-total">
                  <span>Total Estimated Fare</span>
                  <span>₹{total}</span>
                </div>
              </div>

              <div className="book__perks">
                <span><ShieldCheck size={14} /> Free Cancellation</span>
                <span><Clock size={14} /> Instant Confirmation</span>
                <span><Car size={14} /> Verified Drivers</span>
              </div>

              <button type="submit" className="book__submit" disabled={loading}>
                {loading ? (
                  <>
                    <span className="book__spinner" />
                    <span>Confirming Ride...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm Booking</span>
                    <ArrowRight size={18} strokeWidth={2.5} />
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  );
}

export default Booking;
