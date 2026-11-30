import { useState, useEffect, useRef } from 'react';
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
  Snowflake,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowLeftRight,
} from '../Icons';
import Toast from '../Toast/Toast';
import './Booking.css';

const TIME_SLOTS = [
  { time: '06:00 AM', period: 'Morning' },
  { time: '08:30 AM', period: 'Morning' },
  { time: '11:00 AM', period: 'Morning' },
  { time: '02:00 PM', period: 'Afternoon' },
  { time: '05:00 PM', period: 'Evening' },
  { time: '08:00 PM', period: 'Night' },
];

const CITIES = [
  'Sangamner',
  'Pune',
  'Mumbai',
  'Nashik',
  'Shirdi',
  'Ahmednagar',
  'Chhatrapati Sambhajinagar',
  'Thane',
  'Navi Mumbai',
];

const XL6_PRICE = 400;
const XL6_NAME = 'Maruti Suzuki XL6';
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

function toIsoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatDisplayDate(iso) {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function addDaysIso(offset) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + offset);
  return toIsoDate(d);
}

function Booking() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    from: 'Sangamner',
    to: 'Pune',
    date: addDaysIso(0),
    timeSlot: '08:30 AM',
    passengers: '1',
    pickupPoint: '',
    tripType: 'one-way',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  // Interactive pickers state
  const [openPicker, setOpenPicker] = useState(null); // 'from' | 'to' | 'date' | null
  const [customTimeMode, setCustomTimeMode] = useState(false);
  const [calMonth, setCalMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const formRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (!e.target.closest('.book__combo') && !e.target.closest('.book__date-wrap')) {
        setOpenPicker(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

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

    if (!data.from.trim()) {
      nextErrors.from = 'Please enter or select pickup city.';
    }

    if (!data.to.trim()) {
      nextErrors.to = 'Please enter or select drop city.';
    } else if (data.from.trim().toLowerCase() === data.to.trim().toLowerCase()) {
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

    if (!data.timeSlot.trim()) {
      nextErrors.timeSlot = 'Please select or enter a departure time.';
    }

    if (!data.pickupPoint.trim()) {
      nextErrors.pickupPoint = 'Please enter a pickup landmark or area.';
    }

    return nextErrors;
  };

  const updateField = (name, value) => {
    const updated = { ...form, [name]: value };
    setForm(updated);
    if (errors[name] || (name === 'from' && errors.to)) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        if (name === 'from' && updated.from.trim().toLowerCase() !== updated.to.trim().toLowerCase()) {
          delete copy.to;
        }
        return copy;
      });
    }
  };

  const change = (e) => updateField(e.target.name, e.target.value);

  const swapCities = () => {
    setForm((prev) => ({ ...prev, from: prev.to, to: prev.from }));
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.from;
      delete copy.to;
      return copy;
    });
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
        message: `${form.from} → ${form.to} on ${formatDisplayDate(form.date)} (${form.timeSlot}).`,
        duration: 5000,
      });
    }, 750);
  };

  const total = XL6_PRICE * +form.passengers * (form.tripType === 'round' ? 2 : 1);

  const whatsappReceiptUrl = `https://wa.me/919876543210?text=${encodeURIComponent(
    `Hello Aarambh Tours & Travels!\nBooking ID: ${bookingId}\nName: ${form.name}\nPhone: ${form.phone}\nRoute: ${form.from} -> ${form.to} (${form.tripType})\nDate & Time: ${formatDisplayDate(form.date)} at ${form.timeSlot}\nPickup: ${form.pickupPoint}\nVehicle: ${XL6_NAME}\nPassengers: ${form.passengers}\nTotal Fare: Rs.${total}`
  )}`;

  // Calendar grid days
  const todayIso = addDaysIso(0);
  const tomorrowIso = addDaysIso(1);
  const dayAfterIso = addDaysIso(2);

  const firstDayIdx = calMonth.getDay();
  const daysInMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() + 1, 0).getDate();
  const calendarCells = [];
  for (let i = 0; i < firstDayIdx; i++) calendarCells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    const dt = new Date(calMonth.getFullYear(), calMonth.getMonth(), d);
    calendarCells.push({ day: d, iso: toIsoDate(dt) });
  }

  const filterCities = (query) => {
    const q = query.trim().toLowerCase();
    if (!q || CITIES.some((c) => c.toLowerCase() === q)) return CITIES;
    const matches = CITIES.filter((c) => c.toLowerCase().includes(q));
    return matches.length > 0 ? matches : CITIES;
  };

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
              Thank you, <strong>{form.name}</strong>. Your XL6 ride has been reserved successfully.
            </p>
            <div className="book__done-info">
              <div className="book__done-row"><span>Route</span><span>{form.from} → {form.to} ({form.tripType === 'round' ? 'Round Trip' : 'One Way'})</span></div>
              <div className="book__done-row"><span>Date &amp; Time</span><span>{formatDisplayDate(form.date)} • {form.timeSlot}</span></div>
              <div className="book__done-row"><span>Pickup Landmark</span><span>{form.pickupPoint}</span></div>
              <div className="book__done-row"><span>Vehicle</span><span>{XL6_NAME} (AC)</span></div>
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
                  setForm({ ...form, name: '', phone: '', pickupPoint: '' });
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
              <h2 className="section-title">Book Your XL6 Ride</h2>
              <p className="section-desc">Fill in your journey details below and lock in your seat in seconds.</p>
            </div>

            <form ref={formRef} className={`book__form ${loading ? 'book__form--loading' : ''}`} onSubmit={submit} noValidate>
              {/* Fixed Vehicle Strip (XL6 Only) */}
              <div className="book__xl6-banner">
                <div className="book__xl6-left">
                  <div className="book__xl6-icon">
                    <Car size={22} strokeWidth={2} />
                  </div>
                  <div>
                    <strong className="book__xl6-name">{XL6_NAME}</strong>
                    <span className="book__xl6-meta">
                      <Snowflake size={12} /> AC 6-Seater • Door-to-Door Pickup
                    </span>
                  </div>
                </div>
                <div className="book__xl6-price">
                  <strong>₹{XL6_PRICE}</strong>
                  <span>/ seat</span>
                </div>
              </div>

              {/* Trip Type */}
              <div className="book__row book__row--full">
                <span className="book__label">Trip Type</span>
                <div className="book__toggle">
                  {[['one-way', 'One Way'], ['round', 'Round Trip']].map(([v, l]) => (
                    <button
                      key={v}
                      type="button"
                      className={`book__toggle-btn ${form.tripType === v ? 'book__toggle-btn--on' : ''}`}
                      onClick={() => updateField('tripType', v)}
                    >
                      {l}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name & Phone */}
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
              </div>

              {/* Pickup & Drop City Comboboxes (Dropdown + Custom Type) */}
              <div className="book__route-grid">
                <div className="book__row book__combo">
                  <label className="book__label" htmlFor="book-from"><MapPin size={13} /> Pickup City (Select or Type)</label>
                  <div className="book__combo-wrap">
                    <input
                      id="book-from"
                      type="text"
                      name="from"
                      className={`book__input book__input--combo ${errors.from ? 'book__input--error' : ''}`}
                      value={form.from}
                      onFocus={() => setOpenPicker('from')}
                      onChange={(e) => {
                        updateField('from', e.target.value);
                        setOpenPicker('from');
                      }}
                      placeholder="Select or type pickup city"
                      autoComplete="off"
                    />
                    <button
                      type="button"
                      className="book__combo-toggle"
                      onClick={() => setOpenPicker(openPicker === 'from' ? null : 'from')}
                      aria-label="Toggle pickup cities"
                    >
                      <ChevronDown size={16} />
                    </button>
                  </div>
                  {openPicker === 'from' && (
                    <div className="book__combo-menu">
                      {filterCities(form.from).map((city) => (
                        <button
                          key={city}
                          type="button"
                          className={`book__combo-opt ${form.from === city ? 'book__combo-opt--on' : ''}`}
                          onClick={() => {
                            updateField('from', city);
                            setOpenPicker(null);
                          }}
                        >
                          <MapPin size={13} />
                          <span>{city}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  {errors.from && <span className="book__error">{errors.from}</span>}
                </div>

                <button
                  type="button"
                  className="book__swap-btn"
                  onClick={swapCities}
                  title="Swap Pickup & Drop"
                  aria-label="Swap Pickup and Drop cities"
                >
                  <ArrowLeftRight size={16} />
                </button>

                <div className="book__row book__combo">
                  <label className="book__label" htmlFor="book-to"><MapPin size={13} /> Drop City (Select or Type)</label>
                  <div className="book__combo-wrap">
                    <input
                      id="book-to"
                      type="text"
                      name="to"
                      className={`book__input book__input--combo ${errors.to ? 'book__input--error' : ''}`}
                      value={form.to}
                      onFocus={() => setOpenPicker('to')}
                      onChange={(e) => {
                        updateField('to', e.target.value);
                        setOpenPicker('to');
                      }}
                      placeholder="Select or type drop city"
                      autoComplete="off"
                    />
                    <button
                      type="button"
                      className="book__combo-toggle"
                      onClick={() => setOpenPicker(openPicker === 'to' ? null : 'to')}
                      aria-label="Toggle drop cities"
                    >
                      <ChevronDown size={16} />
                    </button>
                  </div>
                  {openPicker === 'to' && (
                    <div className="book__combo-menu">
                      {filterCities(form.to).map((city) => (
                        <button
                          key={city}
                          type="button"
                          className={`book__combo-opt ${form.to === city ? 'book__combo-opt--on' : ''}`}
                          onClick={() => {
                            updateField('to', city);
                            setOpenPicker(null);
                          }}
                        >
                          <MapPin size={13} />
                          <span>{city}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  {errors.to && <span className="book__error">{errors.to}</span>}
                </div>
              </div>

              {/* Custom Styled Date Picker */}
              <div className="book__row book__row--full book__date-wrap">
                <div className="book__date-head">
                  <span className="book__label"><Calendar size={13} /> Travel Date</span>
                  <div className="book__quick-dates">
                    {[
                      ['Today', todayIso],
                      ['Tomorrow', tomorrowIso],
                      ['Day After', dayAfterIso],
                    ].map(([label, iso]) => (
                      <button
                        key={label}
                        type="button"
                        className={`book__quick-chip ${form.date === iso ? 'book__quick-chip--on' : ''}`}
                        onClick={() => {
                          updateField('date', iso);
                          setOpenPicker(null);
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  className={`book__date-trigger ${errors.date ? 'book__input--error' : ''} ${openPicker === 'date' ? 'book__date-trigger--open' : ''}`}
                  onClick={() => setOpenPicker(openPicker === 'date' ? null : 'date')}
                >
                  <span className="book__date-val">
                    <Calendar size={17} />
                    <span>{form.date ? formatDisplayDate(form.date) : 'Choose travel date'}</span>
                  </span>
                  <ChevronDown size={16} />
                </button>

                {openPicker === 'date' && (
                  <div className="book__cal">
                    <div className="book__cal-nav">
                      <button
                        type="button"
                        className="book__cal-arrow"
                        onClick={() => setCalMonth(new Date(calMonth.getFullYear(), calMonth.getMonth() - 1, 1))}
                        aria-label="Previous month"
                      >
                        <ChevronLeft size={16} />
                      </button>
                      <strong>{MONTHS[calMonth.getMonth()]} {calMonth.getFullYear()}</strong>
                      <button
                        type="button"
                        className="book__cal-arrow"
                        onClick={() => setCalMonth(new Date(calMonth.getFullYear(), calMonth.getMonth() + 1, 1))}
                        aria-label="Next month"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>

                    <div className="book__cal-weekdays">
                      {WEEKDAYS.map((w) => <span key={w}>{w}</span>)}
                    </div>

                    <div className="book__cal-days">
                      {calendarCells.map((cell, idx) => {
                        if (!cell) return <span key={`e-${idx}`} />;
                        const isPast = cell.iso < todayIso;
                        const isSelected = cell.iso === form.date;
                        const isToday = cell.iso === todayIso;
                        return (
                          <button
                            key={cell.iso}
                            type="button"
                            disabled={isPast}
                            className={`book__cal-day ${isSelected ? 'book__cal-day--on' : ''} ${isToday ? 'book__cal-day--today' : ''}`}
                            onClick={() => {
                              updateField('date', cell.iso);
                              setOpenPicker(null);
                            }}
                          >
                            {cell.day}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
                {errors.date && <span className="book__error">{errors.date}</span>}
              </div>

              {/* Custom Styled Time Picker */}
              <div className="book__row book__row--full">
                <div className="book__date-head">
                  <span className="book__label"><Clock size={13} /> Departure Time</span>
                  <button
                    type="button"
                    className={`book__quick-chip ${customTimeMode ? 'book__quick-chip--on' : ''}`}
                    onClick={() => setCustomTimeMode((prev) => !prev)}
                  >
                    {customTimeMode ? 'Use Preset Slots' : '+ Custom Time'}
                  </button>
                </div>

                {customTimeMode ? (
                  <input
                    type="text"
                    name="timeSlot"
                    className={`book__input ${errors.timeSlot ? 'book__input--error' : ''}`}
                    value={form.timeSlot}
                    onChange={change}
                    placeholder="e.g. 07:15 AM"
                  />
                ) : (
                  <div className="book__time-grid">
                    {TIME_SLOTS.map((slot) => {
                      const active = form.timeSlot === slot.time;
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          className={`book__time-pill ${active ? 'book__time-pill--on' : ''}`}
                          onClick={() => updateField('timeSlot', slot.time)}
                        >
                          <strong>{slot.time}</strong>
                          <span>{slot.period}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
                {errors.timeSlot && <span className="book__error">{errors.timeSlot}</span>}
              </div>

              {/* Passengers & Pickup Landmark */}
              <div className="book__fields">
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

              {/* Summary & Features */}
              <div className="book__summary">
                <div className="book__summary-row">
                  <span>{XL6_NAME} ({form.timeSlot})</span>
                  <span>₹{XL6_PRICE} × {form.passengers}</span>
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
                <span><Car size={14} /> Verified XL6 Drivers</span>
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
