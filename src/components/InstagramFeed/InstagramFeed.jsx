import { useState, useEffect } from 'react';
import { Instagram, ExternalLink, RefreshCw, X, Sparkles } from '../Icons';
import goaImg from '../../assets/packages/goa.jpg';
import kashmirImg from '../../assets/packages/kashmir.jpg';
import lonavalaImg from '../../assets/packages/lonavala.jpg';
import shirdiImg from '../../assets/packages/shirdi.jpg';
import './InstagramFeed.css';

const IG_PROFILE_URL = 'https://www.instagram.com/aarambh_tours_and_travels_?fqnt=MXczdjF0YjI2ZG43Yw==';
const IG_HANDLE = '@aarambh_tours_and_travels_';
const STORAGE_KEY = 'aarambh_ig_reels_v1';

const DEFAULT_HIGHLIGHTS = [
  {
    id: 'ig-1',
    title: 'Sangamner ↔ Pune Daily XL6 Comfort',
    caption: 'Smooth morning AC ride in our Maruti Suzuki XL6 — ₹400/seat.',
    thumb: lonavalaImg,
    url: IG_PROFILE_URL,
    embedUrl: '',
  },
  {
    id: 'ig-2',
    title: 'Goa Beach Getaway Highlights',
    caption: 'Sunset beaches, Fort Aguada & group tour memories.',
    thumb: goaImg,
    url: IG_PROFILE_URL,
    embedUrl: '',
  },
  {
    id: 'ig-3',
    title: 'Shirdi Sai Darshan Yatra',
    caption: 'Peaceful family pilgrimage trips from Sangamner.',
    thumb: shirdiImg,
    url: IG_PROFILE_URL,
    embedUrl: '',
  },
  {
    id: 'ig-4',
    title: 'Kashmir Dal Lake & Snow Peaks',
    caption: 'All-India luxury holiday packages with guided sightseeing.',
    thumb: kashmirImg,
    url: IG_PROFILE_URL,
    embedUrl: '',
  },
];

function extractEmbedUrl(rawUrl) {
  const match = rawUrl.match(/instagram\.com\/(?:reel|p|tv)\/([A-Za-z0-9_-]+)/i);
  if (!match) return '';
  return `https://www.instagram.com/reel/${match[1]}/embed/`;
}

function InstagramFeed() {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_HIGHLIGHTS;
  });

  const [showAdd, setShowAdd] = useState(false);
  const [reelInput, setReelInput] = useState({ title: '', url: '' });
  const [inputErr, setInputErr] = useState('');
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  useEffect(() => {
    const feedUrl = import.meta.env.VITE_INSTAGRAM_FEED_URL;
    if (!feedUrl) return;
    let cancelled = false;
    fetch(feedUrl)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        const list = Array.isArray(data) ? data : data.data;
        if (Array.isArray(list) && list.length > 0) {
          const mapped = list.slice(0, 4).map((post, idx) => ({
            id: post.id || `live-${idx}`,
            title: post.caption ? post.caption.slice(0, 48) : 'Aarambh Travel Reel',
            caption: post.caption || '',
            thumb: post.thumbnail_url || post.media_url || lonavalaImg,
            url: post.permalink || IG_PROFILE_URL,
            embedUrl: post.permalink ? extractEmbedUrl(post.permalink) : '',
          }));
          setItems(mapped);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const handleAddReel = (e) => {
    e.preventDefault();
    const embed = extractEmbedUrl(reelInput.url.trim());
    if (!embed) {
      setInputErr('Please paste a valid Instagram Reel or Post link (e.g. instagram.com/reel/...)');
      return;
    }
    setInputErr('');
    const newItem = {
      id: `reel-${Date.now()}`,
      title: reelInput.title.trim() || 'Aarambh Travel Reel',
      caption: 'Watch directly from our Instagram @aarambh_tours_and_travels_',
      thumb: lonavalaImg,
      url: reelInput.url.trim(),
      embedUrl: embed,
    };
    setItems((prev) => [newItem, ...prev.slice(0, 3)]);
    setReelInput({ title: '', url: '' });
    setShowAdd(false);
  };

  const handleRemove = (id) => {
    setItems((prev) => {
      const next = prev.filter((it) => it.id !== id);
      return next.length > 0 ? next : DEFAULT_HIGHLIGHTS;
    });
  };

  const handleRefresh = () => {
    const feedUrl = import.meta.env.VITE_INSTAGRAM_FEED_URL;
    setSyncing(true);
    if (!feedUrl) {
      setTimeout(() => setSyncing(false), 500);
      return;
    }
    fetch(feedUrl)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.data;
        if (Array.isArray(list) && list.length > 0) {
          const mapped = list.slice(0, 4).map((post, idx) => ({
            id: post.id || `live-${idx}`,
            title: post.caption ? post.caption.slice(0, 48) : 'Aarambh Travel Reel',
            caption: post.caption || '',
            thumb: post.thumbnail_url || post.media_url || lonavalaImg,
            url: post.permalink || IG_PROFILE_URL,
            embedUrl: post.permalink ? extractEmbedUrl(post.permalink) : '',
          }));
          setItems(mapped);
        }
      })
      .finally(() => setSyncing(false));
  };

  return (
    <section id="instagram" className="ig">
      <div className="ig__inner">
        <div className="ig__header">
          <span className="section-label ig__label">
            <Instagram size={14} strokeWidth={2.4} />
            Instagram Reels &amp; Videos
          </span>
          <h2 className="section-title">Watch Our Latest Journeys</h2>
          <p className="section-desc">
            Follow <strong>{IG_HANDLE}</strong> for daily Sangamner–Pune XL6 updates, tour reels &amp; happy traveler moments.
          </p>
        </div>

        <div className="ig__toolbar">
          <div className="ig__profile-chip">
            <span className="ig__profile-icon">
              <Instagram size={18} />
            </span>
            <div>
              <strong>{IG_HANDLE}</strong>
              <span>Official Reels &amp; Travel Stories</span>
            </div>
          </div>

          <div className="ig__toolbar-actions">
            <button
              type="button"
              className="ig__btn ig__btn--ghost"
              onClick={handleRefresh}
              disabled={syncing}
            >
              <RefreshCw size={14} className={syncing ? 'ig__spin' : ''} />
              <span>{syncing ? 'Syncing...' : 'Refresh'}</span>
            </button>
            <button
              type="button"
              className="ig__btn ig__btn--dark"
              onClick={() => setShowAdd((p) => !p)}
            >
              <Sparkles size={14} />
              <span>{showAdd ? 'Close' : '+ Embed Reel Video'}</span>
            </button>
            <a
              href={IG_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="ig__btn ig__btn--brand"
            >
              <Instagram size={15} />
              <span>Follow {IG_HANDLE}</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>

        {showAdd && (
          <form className="ig__form" onSubmit={handleAddReel}>
            <div className="ig__form-fields">
              <input
                type="text"
                placeholder="Reel title (e.g. Sangamner to Pune Morning Ride)"
                value={reelInput.title}
                onChange={(e) => setReelInput({ ...reelInput, title: e.target.value })}
              />
              <input
                type="url"
                placeholder="Paste Instagram Reel URL (https://www.instagram.com/reel/...)"
                value={reelInput.url}
                onChange={(e) => {
                  setReelInput({ ...reelInput, url: e.target.value });
                  if (inputErr) setInputErr('');
                }}
                required
              />
              <button type="submit" className="ig__form-submit">
                Add Video
              </button>
            </div>
            {inputErr && <span className="ig__form-err">{inputErr}</span>}
          </form>
        )}

        <div className="ig__grid">
          {items.map((item) => (
            <article key={item.id} className="ig__card">
              {item.embedUrl ? (
                <div className="ig__embed-wrap">
                  <button
                    type="button"
                    className="ig__remove"
                    onClick={() => handleRemove(item.id)}
                    aria-label="Remove reel"
                  >
                    <X size={14} />
                  </button>
                  <iframe
                    src={item.embedUrl}
                    title={item.title}
                    className="ig__iframe"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    loading="lazy"
                  />
                </div>
              ) : (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="ig__card-link"
                >
                  <div className="ig__thumb-wrap">
                    <img src={item.thumb} alt={item.title} className="ig__thumb" loading="lazy" />
                    <div className="ig__scrim" />
                    <span className="ig__reel-badge">
                      <Instagram size={13} />
                      <span>Reel</span>
                    </span>
                    <div className="ig__play-circle" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="6 4 20 12 6 20 6 4" />
                      </svg>
                    </div>
                  </div>
                  <div className="ig__card-body">
                    <h3 className="ig__card-title">{item.title}</h3>
                    <p className="ig__card-cap">{item.caption}</p>
                    <span className="ig__watch-cta">
                      <span>Watch on Instagram</span>
                      <ExternalLink size={13} />
                    </span>
                  </div>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default InstagramFeed;
