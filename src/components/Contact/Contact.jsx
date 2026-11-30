import { useState } from 'react';
import { PhoneCall, MessageCircle, Mail, MapPin, Send, CheckCircle2, Instagram } from '../Icons';
import './Contact.css';

function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
    setForm({ name: '', phone: '', message: '' });
  };

  const contactInfo = [
    {
      icon: PhoneCall,
      label: 'Call Us 24/7',
      value: '+91 98765 43210',
      href: 'tel:+919876543210',
      color: '#ff5e1a',
      bg: '#fff1eb',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp Booking',
      value: '+91 98765 43210',
      href: 'https://wa.me/919876543210',
      color: '#10b981',
      bg: '#ecfdf5',
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: '@aarambh_tours_and_travels_',
      href: 'https://www.instagram.com/aarambh_tours_and_travels_?fqnt=MXczdjF0YjI2ZG43Yw==',
      color: '#e1306c',
      bg: '#fff1f5',
    },
    {
      icon: Mail,
      label: 'Email Support',
      value: 'info@aarambhtours.com',
      href: 'mailto:info@aarambhtours.com',
      color: '#6366f1',
      bg: '#eef2ff',
    },
    {
      icon: MapPin,
      label: 'Head Office',
      value: 'Main Road, Sangamner, Maharashtra 422605',
      href: '#',
      color: '#0ea5e9',
      bg: '#f0f9ff',
    },
  ];

  return (
    <section id="contact" className="contact">
      <div className="contact__container">
        <div className="contact__header">
          <span className="section-label" style={{ background: 'var(--accent-light)', color: 'var(--accent-dark)' }}>
            <PhoneCall size={14} strokeWidth={2.5} />
            Get In Touch
          </span>
          <h2 className="section-title">Contact Us Anytime</h2>
          <p className="section-desc">
            Have a question or need a custom quote? Our team is ready to help 24/7.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__info">
            <div className="contact__info-list">
              {contactInfo.map((info, i) => {
                const Icon = info.icon;
                return (
                  <a
                    key={i}
                    href={info.href}
                    className="contact__info-item"
                    style={{ '--info-color': info.color }}
                    target={info.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                  >
                    <div className="contact__info-icon" style={{ color: info.color, background: info.bg }}>
                      <Icon size={21} strokeWidth={2.2} />
                    </div>
                    <div>
                      <span className="contact__info-label">{info.label}</span>
                      <span className="contact__info-value">{info.value}</span>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="contact__map">
              <div className="contact__map-icon">
                <MapPin size={28} strokeWidth={2} />
              </div>
              <div>
                <strong>Sangamner, Ahmednagar</strong>
                <span>Maharashtra, India — 422605</span>
              </div>
            </div>
          </div>

          <div className="contact__form-wrap">
            <h3 className="contact__form-title">Send Us a Message</h3>
            {sent ? (
              <div className="contact__sent">
                <CheckCircle2 size={26} strokeWidth={2.2} />
                <span>Message sent successfully! We will get back to you shortly.</span>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <div className="contact__field">
                  <label>Your Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div className="contact__field">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>
                <div className="contact__field">
                  <label>Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your travel plans..."
                    rows={4}
                    required
                  />
                </div>
                <button type="submit" className="contact__submit">
                  <span>Send Message</span>
                  <Send size={16} strokeWidth={2.3} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
