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
  Car,
  X,
} from '../Icons';
import goaImg from '../../assets/packages/goa.jpg';
import goaFortImg from '../../assets/packages/goa-fort.jpg';
import mahabaleshwarImg from '../../assets/packages/mahabaleshwar.jpg';
import mahabaleshwarLakeImg from '../../assets/packages/mahabaleshwar-lake.jpg';
import shirdiImg from '../../assets/packages/shirdi.jpg';
import shirdiCourtyardImg from '../../assets/packages/shirdi-courtyard.jpg';
import kashmirImg from '../../assets/packages/kashmir.jpg';
import kashmirGulmargImg from '../../assets/packages/kashmir-gulmarg.jpg';
import lonavalaImg from '../../assets/packages/lonavala.jpg';
import lonavalaTigerImg from '../../assets/packages/lonavala-tiger.jpg';
import rajasthanImg from '../../assets/packages/rajasthan.jpg';
import rajasthanHawaImg from '../../assets/packages/rajasthan-hawamahal.jpg';
import keralaImg from '../../assets/packages/kerala.jpg';
import './Packages.css';

function Packages() {
  const [tab, setTab] = useState('all');
  const [activeGallery, setActiveGallery] = useState(null);
  const [activeSpotIdx, setActiveSpotIdx] = useState(0);

  const packages = [
    {
      id: 1,
      name: 'Goa Beach Getaway',
      region: 'West India',
      location: 'Baga, Calangute & Fort Aguada',
      category: 'premium',
      duration: '3 Days / 2 Nights',
      price: 8999,
      was: 12999,
      rating: 4.8,
      reviews: 245,
      tag: 'Bestseller',
      accent: '#0ea5e9',
      image: goaImg,
      fallback: goaImg,
      spots: [
        { name: 'Baga & Calangute Beach', img: goaImg, fallback: goaImg, desc: 'Golden sunset sands, water sports & palm-lined shacks.' },
        { name: 'Fort Aguada Lighthouse', img: goaFortImg, fallback: goaFortImg, desc: '17th-century Portuguese sea fort overlooking the Arabian Sea.' },
      ],
      features: ['Beachfront Hotel', 'Breakfast Included', 'Sightseeing Tours', 'AC Transport'],
    },
    {
      id: 2,
      name: 'Mahabaleshwar Hills',
      region: 'West India',
      location: 'Arthur Seat, Venna Lake & Panchgani',
      category: 'family',
      duration: '2 Days / 1 Night',
      price: 4999,
      was: 6999,
      rating: 4.6,
      reviews: 189,
      tag: 'Family Pick',
      accent: '#10b981',
      image: mahabaleshwarImg,
      fallback: mahabaleshwarImg,
      spots: [
        { name: 'Arthur Seat & Valley View', img: mahabaleshwarImg, fallback: mahabaleshwarImg, desc: 'Misty Sahyadri cliffs & panoramic sunrise viewpoints.' },
        { name: 'Venna Lake Boating', img: mahabaleshwarLakeImg, fallback: mahabaleshwarLakeImg, desc: 'Peaceful rowboat rides surrounded by lush green hills.' },
      ],
      features: ['Hill Resort Stay', 'All Meals', 'Guided Tours', 'AC Vehicle'],
    },
    {
      id: 3,
      name: 'Shirdi Pilgrimage',
      region: 'West India',
      location: 'Sai Baba Mandir & Shani Shingnapur',
      category: 'pilgrimage',
      duration: '1 Day Trip',
      price: 1499,
      was: 2499,
      rating: 4.9,
      reviews: 512,
      tag: 'Top Rated',
      accent: '#f59e0b',
      image: shirdiImg,
      fallback: shirdiImg,
      spots: [
        { name: 'Sai Baba Samadhi Mandir', img: shirdiImg, fallback: shirdiImg, desc: 'Peaceful darshan & morning aarti at Shirdi temple complex.' },
        { name: 'Shani Shingnapur & Courtyard', img: shirdiCourtyardImg, fallback: shirdiCourtyardImg, desc: 'Sacred stone courtyard & evening diya darshan.' },
      ],
      features: ['AC XL6 Ride', 'VIP Darshan', 'Prasad Included', 'Tour Guide'],
    },
    {
      id: 4,
      name: 'Kashmir Valley Dream',
      region: 'North India',
      location: 'Srinagar Dal Lake, Gulmarg & Pahalgam',
      category: 'premium',
      duration: '5 Days / 4 Nights',
      price: 24999,
      was: 34999,
      rating: 4.9,
      reviews: 98,
      tag: 'Luxury',
      accent: '#6366f1',
      image: kashmirImg,
      fallback: kashmirImg,
      spots: [
        { name: 'Srinagar Dal Lake Shikara', img: kashmirImg, fallback: kashmirImg, desc: 'Traditional wooden shikara ride & cedar houseboat stay.' },
        { name: 'Gulmarg Snow Gondola', img: kashmirGulmargImg, fallback: kashmirGulmargImg, desc: 'Snow-capped Himalayan peaks & iconic cable car ride.' },
      ],
      features: ['Flights Included', 'Luxury Hotel', 'All Meals', 'Houseboat Stay'],
    },
    {
      id: 5,
      name: 'Lonavala Adventure',
      region: 'West India',
      location: 'Tiger Point, Bhushi Dam & Karla Caves',
      category: 'adventure',
      duration: '2 Days / 1 Night',
      price: 3499,
      was: 4999,
      rating: 4.5,
      reviews: 320,
      tag: 'Adventure',
      accent: '#14b8a6',
      image: lonavalaImg,
      fallback: lonavalaImg,
      spots: [
        { name: 'Bhushi Dam & Waterfalls', img: lonavalaImg, fallback: lonavalaImg, desc: 'Lush monsoon cliffs, cascading falls & ghat drives.' },
        { name: 'Tiger Point Cliff', img: lonavalaTigerImg, fallback: lonavalaTigerImg, desc: 'Dramatic cloud-kissed valley drop & sunset point.' },
      ],
      features: ['Resort Stay', 'Guided Trekking', 'Valley Points', 'AC Transport'],
    },
    {
      id: 6,
      name: 'Royal Rajasthan',
      region: 'North-West India',
      location: 'Jaipur Hawa Mahal, Udaipur & Jodhpur',
      category: 'premium',
      duration: '7 Days / 6 Nights',
      price: 29999,
      was: 44999,
      rating: 4.7,
      reviews: 156,
      tag: 'Heritage',
      accent: '#f43f5e',
      image: rajasthanImg,
      fallback: rajasthanImg,
      spots: [
        { name: 'Udaipur Lake Palace', img: rajasthanImg, fallback: rajasthanImg, desc: 'Royal sandstone palaces reflecting over Lake Pichola.' },
        { name: 'Jaipur Hawa Mahal', img: rajasthanHawaImg, fallback: rajasthanHawaImg, desc: 'Iconic pink sandstone Palace of Winds in Jaipur.' },
      ],
      features: ['Heritage Hotels', 'All Meals', 'Private Car', 'Expert Guide'],
    },
    {
      id: 7,
      name: 'Kerala Backwaters',
      region: 'South India',
      location: 'Alleppey Houseboat, Munnar & Kochi',
      category: 'family',
      duration: '5 Days / 4 Nights',
      price: 18999,
      was: 25999,
      rating: 4.9,
      reviews: 214,
      tag: "God's Own Country",
      accent: '#10b981',
      image: keralaImg,
      fallback: keralaImg,
      spots: [
        { name: 'Alleppey Houseboat Cruise', img: keralaImg, fallback: keralaImg, desc: 'Private AC houseboat sailing through palm-fringed backwaters.' },
        { name: 'Munnar Tea Estates', img: mahabaleshwarImg, fallback: mahabaleshwarImg, desc: 'Rolling emerald tea plantations & misty Nilgiri hills.' },
      ],
      features: ['Houseboat Stay', 'Munnar Resort', 'All Meals', 'AC Cab'],
    },
    {
      id: 8,
      name: 'Manali & Solang Valley',
      region: 'North India',
      location: 'Solang Snow Point, Atal Tunnel & Kasol',
      category: 'adventure',
      duration: '5 Days / 4 Nights',
      price: 15999,
      was: 22999,
      rating: 4.8,
      reviews: 278,
      tag: 'Snow Escape',
      accent: '#0ea5e9',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80',
      fallback: kashmirGulmargImg,
      spots: [
        { name: 'Solang Valley Snow', img: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80', fallback: kashmirGulmargImg, desc: 'Paragliding, snow skiing & panoramic Himachal peaks.' },
        { name: 'Hadimba Pine Forest', img: kashmirImg, fallback: kashmirImg, desc: 'Cedar woods, ancient wooden temple & riverside cafes.' },
      ],
      features: ['Mountain Resort', 'Volvo / Flight', 'Breakfast & Dinner', 'Sightseeing'],
    },
    {
      id: 9,
      name: 'Varanasi & Ayodhya',
      region: 'North India',
      location: 'Kashi Vishwanath, Ganga Aarti & Ram Mandir',
      category: 'pilgrimage',
      duration: '4 Days / 3 Nights',
      price: 12999,
      was: 17999,
      rating: 4.9,
      reviews: 410,
      tag: 'Sacred Yatra',
      accent: '#f59e0b',
      image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80',
      fallback: shirdiCourtyardImg,
      spots: [
        { name: 'Dashashwamedh Ganga Aarti', img: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=900&q=80', fallback: shirdiCourtyardImg, desc: 'Mesmerizing evening Ganga Aarti & sunrise boat ride.' },
        { name: 'Ayodhya Ram Mandir', img: shirdiImg, fallback: shirdiImg, desc: 'Guided spiritual darshan at Ayodhya & Saryu Ghat.' },
      ],
      features: ['AC Hotel Stay', 'Ganga Boat Ride', 'VIP Darshan', 'Local Guide'],
    },
    {
      id: 10,
      name: 'Leh Ladakh Expedition',
      region: 'Himalayas',
      location: 'Pangong Tso, Nubra Valley & Khardung La',
      category: 'adventure',
      duration: '6 Days / 5 Nights',
      price: 27999,
      was: 37999,
      rating: 4.9,
      reviews: 142,
      tag: 'Bucket List',
      accent: '#6366f1',
      image: 'https://images.unsplash.com/photo-1589793907316-f94025b46850?auto=format&fit=crop&w=900&q=80',
      fallback: kashmirImg,
      spots: [
        { name: 'Pangong Tso Lake', img: 'https://images.unsplash.com/photo-1589793907316-f94025b46850?auto=format&fit=crop&w=900&q=80', fallback: kashmirImg, desc: 'Crystal-clear high-altitude turquoise lake in Ladakh.' },
        { name: 'Khardung La & Nubra', img: kashmirGulmargImg, fallback: kashmirGulmargImg, desc: 'World-famous mountain pass & double-humped camel dunes.' },
      ],
      features: ['Oxygen-Equipped SUV', 'Camp & Hotel', 'All Meals', 'Inner Line Permits'],
    },
    {
      id: 11,
      name: 'Andaman Island Escape',
      region: 'Bay of Bengal',
      location: 'Havelock Radhanagar, Neil Island & Port Blair',
      category: 'premium',
      duration: '5 Days / 4 Nights',
      price: 26999,
      was: 35999,
      rating: 4.8,
      reviews: 164,
      tag: 'Island Luxury',
      accent: '#0ea5e9',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
      fallback: goaImg,
      spots: [
        { name: 'Radhanagar Beach', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80', fallback: goaImg, desc: 'Asia’s finest white-sand beach & turquoise coral waters.' },
        { name: 'Elephant Beach Snorkeling', img: goaFortImg, fallback: goaFortImg, desc: 'Vibrant coral reefs, scuba & glass-bottom boat rides.' },
      ],
      features: ['Beach Resort', 'Cruise Transfers', 'Scuba / Snorkel', 'Breakfast Included'],
    },
    {
      id: 12,
      name: 'Darjeeling & Gangtok',
      region: 'Northeast India',
      location: 'Tiger Hill, Tsomgo Lake & MG Marg',
      category: 'family',
      duration: '5 Days / 4 Nights',
      price: 19999,
      was: 27999,
      rating: 4.7,
      reviews: 132,
      tag: 'Himalayan East',
      accent: '#14b8a6',
      image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80',
      fallback: lonavalaTigerImg,
      spots: [
        { name: 'Kanchenjunga & Tea Hills', img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80', fallback: lonavalaTigerImg, desc: 'Golden Tiger Hill sunrise & lush Darjeeling tea estates.' },
        { name: 'Tsomgo Glacial Lake', img: mahabaleshwarLakeImg, fallback: mahabaleshwarLakeImg, desc: 'High-altitude Sikkim mountain lake & yak rides.' },
      ],
      features: ['Boutique Hotels', 'Toy Train Ride', 'All Sightseeing', 'Dedicated SUV'],
    },
  ];

  const tabs = [
    { id: 'all', label: 'All India (12)', icon: Sparkles },
    { id: 'premium', label: 'Premium', icon: Crown },
    { id: 'family', label: 'Family', icon: Users },
    { id: 'adventure', label: 'Adventure', icon: Compass },
    { id: 'pilgrimage', label: 'Pilgrimage', icon: Landmark },
  ];

  const list = tab === 'all' ? packages : packages.filter((p) => p.category === tab);

  const openGallery = (pkg, spotIdx = 0) => {
    setActiveGallery(pkg);
    setActiveSpotIdx(spotIdx);
  };

  return (
    <section id="packages" className="pkg">
      <div className="pkg__inner">
        <div className="pkg__header">
          <span className="section-label" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
            <Sparkles size={14} strokeWidth={2.5} />
            All-India Tour Packages
          </span>
          <h2 className="section-title">Explore Our Premium Packages</h2>
          <p className="section-desc">
            Handcrafted tours across North, South, East &amp; West India — click any spot photo to preview.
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
            const discount = Math.round((1 - p.price / p.was) * 100);
            return (
              <div key={p.id} className="pkg__card" style={{ '--pkg-accent': p.accent }}>
                <div
                  className="pkg__card-top"
                  onClick={() => openGallery(p, 0)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && openGallery(p, 0)}
                >
                  <img
                    src={p.image}
                    alt={`${p.name} — ${p.location}`}
                    className="pkg__card-img"
                    loading="lazy"
                    onError={(e) => {
                      if (e.currentTarget.src !== p.fallback) {
                        e.currentTarget.src = p.fallback;
                      }
                    }}
                  />
                  <div className="pkg__card-scrim" />
                  <span className="pkg__card-tag" style={{ background: p.accent }}>{p.tag}</span>
                  <span className="pkg__card-region">{p.region}</span>
                  <span className="pkg__card-dur">{p.duration}</span>
                </div>

                <div className="pkg__card-body">
                  <h3 className="pkg__card-name">{p.name}</h3>
                  <div className="pkg__card-spot">
                    <MapPin size={13} strokeWidth={2.3} />
                    <span>{p.location}</span>
                  </div>

                  {/* Tourist Spots Photo Strip */}
                  <div className="pkg__spots">
                    <span className="pkg__spots-label">Tourist Spots Covered</span>
                    <div className="pkg__spots-grid">
                      {p.spots.map((spot, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className="pkg__spot-thumb"
                          onClick={() => openGallery(p, idx)}
                        >
                          <img
                            src={spot.img}
                            alt={spot.name}
                            loading="lazy"
                            onError={(e) => {
                              if (e.currentTarget.src !== spot.fallback) {
                                e.currentTarget.src = spot.fallback;
                              }
                            }}
                          />
                          <span className="pkg__spot-name">{spot.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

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

      {/* Interactive Spot Photo Gallery Modal */}
      {activeGallery && (
        <div className="pkg-modal" onClick={() => setActiveGallery(null)} role="dialog" aria-modal="true">
          <div className="pkg-modal__box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pkg-modal__close"
              onClick={() => setActiveGallery(null)}
              aria-label="Close spot gallery"
            >
              <X size={18} strokeWidth={2.5} />
            </button>

            <div className="pkg-modal__hero">
              <img
                src={activeGallery.spots[activeSpotIdx].img}
                alt={activeGallery.spots[activeSpotIdx].name}
                onError={(e) => {
                  const fb = activeGallery.spots[activeSpotIdx].fallback;
                  if (fb && e.currentTarget.src !== fb) {
                    e.currentTarget.src = fb;
                  }
                }}
              />
              <span className="pkg-modal__badge" style={{ background: activeGallery.accent }}>
                {activeGallery.name} • {activeGallery.region}
              </span>
            </div>

            <div className="pkg-modal__content">
              <h3 className="pkg-modal__spot-title">{activeGallery.spots[activeSpotIdx].name}</h3>
              <p className="pkg-modal__spot-desc">{activeGallery.spots[activeSpotIdx].desc}</p>

              <div className="pkg-modal__thumbs">
                {activeGallery.spots.map((spot, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`pkg-modal__thumb ${idx === activeSpotIdx ? 'pkg-modal__thumb--on' : ''}`}
                    onClick={() => setActiveSpotIdx(idx)}
                  >
                    <img
                      src={spot.img}
                      alt={spot.name}
                      onError={(e) => {
                        if (spot.fallback && e.currentTarget.src !== spot.fallback) {
                          e.currentTarget.src = spot.fallback;
                        }
                      }}
                    />
                    <span>{spot.name}</span>
                  </button>
                ))}
              </div>

              <a
                href="#booking"
                className="pkg__card-btn"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveGallery(null);
                  document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Book {activeGallery.name} — ₹{activeGallery.price.toLocaleString()}</span>
                <ArrowRight size={15} strokeWidth={2.5} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Packages;
