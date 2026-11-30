import { Car, Hotel, Map, Plane, Briefcase, Sliders, ArrowRight, Zap } from '../Icons';
import './Services.css';

function Services() {
  const services = [
    {
      icon: Car,
      title: 'Car Rental',
      desc: 'Well-maintained sedans, SUVs, and MPVs including Maruti XL6 & Innova with verified chauffeurs.',
      color: '#ff5e1a',
      bg: '#fff1eb',
    },
    {
      icon: Hotel,
      title: 'Hotel Booking',
      desc: 'Handpicked budget to 5-star hotels and resorts at exclusive partner rates across India.',
      color: '#6366f1',
      bg: '#eef2ff',
    },
    {
      icon: Map,
      title: 'Expert Tour Guides',
      desc: 'Friendly, knowledgeable local guides fluent in English, Hindi, and Marathi for seamless trips.',
      color: '#10b981',
      bg: '#ecfdf5',
    },
    {
      icon: Plane,
      title: 'Airport Transfers',
      desc: 'Punctual Pune & Mumbai airport pickups and drops with real-time flight tracking.',
      color: '#0ea5e9',
      bg: '#f0f9ff',
    },
    {
      icon: Briefcase,
      title: 'Corporate & Group Travel',
      desc: 'Tailored transport for corporate retreats, college excursions, and family wedding events.',
      color: '#f43f5e',
      bg: '#fff1f2',
    },
    {
      icon: Sliders,
      title: 'Custom Itineraries',
      desc: 'Flexible trip planning designed around your schedule, budget, and favorite destinations.',
      color: '#f59e0b',
      bg: '#fffbeb',
    },
  ];

  return (
    <section id="services" className="services">
      <div className="services__container">
        <div className="services__header">
          <span className="section-label" style={{ background: 'var(--violet-light)', color: 'var(--violet)' }}>
            <Zap size={14} strokeWidth={2.5} />
            Our Services
          </span>
          <h2 className="section-title">Everything You Need to Travel</h2>
          <p className="section-desc">
            From daily intercity commutes to luxury holiday planning — all under one trusted roof.
          </p>
        </div>

        <div className="services__grid">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="services__card" style={{ '--card-color': s.color, '--card-bg': s.bg }}>
                <div className="services__card-icon-wrap">
                  <Icon size={26} strokeWidth={2} />
                </div>
                <h3 className="services__card-title">{s.title}</h3>
                <p className="services__card-desc">{s.desc}</p>
                <a
                  href="#contact"
                  className="services__card-link"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Enquire Now</span>
                  <ArrowRight size={15} strokeWidth={2.5} className="services__card-arrow" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
