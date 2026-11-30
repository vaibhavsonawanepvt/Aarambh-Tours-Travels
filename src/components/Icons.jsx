const base = (size, strokeWidth, className, style, children) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const Compass = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </>
  ));

export const ChevronDown = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, <path d="m6 9 6 6 6-6" />);

export const ArrowRight = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </>
  ));

export const ArrowUp = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="m5 12 7-7 7 7" />
      <path d="M12 19V5" />
    </>
  ));

export const Crown = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
      <path d="M5 21h14" />
    </>
  ));

export const Car = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-2-2.2-3.3C13 5.6 11.9 5 10.8 5H5.6c-.8 0-1.6.4-2 1L1.9 9.3c-.6.8-.9 1.8-.9 2.8V16c0 .6.4 1 1 1h1" />
      <circle cx="7" cy="17" r="2" />
      <path d="M9 17h6" />
      <circle cx="17" cy="17" r="2" />
    </>
  ));

export const Users = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ));

export const User = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ));

export const Landmark = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <line x1="3" x2="21" y1="22" y2="22" />
      <line x1="6" x2="6" y1="18" y2="11" />
      <line x1="10" x2="10" y1="18" y2="11" />
      <line x1="14" x2="14" y1="18" y2="11" />
      <line x1="18" x2="18" y1="18" y2="11" />
      <polygon points="12 2 20 7 4 7" />
    </>
  ));

export const Hotel = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M10 22v-6.57" />
      <path d="M12 11h.01" />
      <path d="M12 7h.01" />
      <path d="M14 15.43V22" />
      <path d="M15 16a5 5 0 0 0-6 0" />
      <path d="M16 11h.01" />
      <path d="M16 7h.01" />
      <path d="M8 11h.01" />
      <path d="M8 7h.01" />
      <rect x="4" y="2" width="16" height="20" rx="2" />
    </>
  ));

export const Map = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
      <path d="M15 5.764v15" />
      <path d="M9 3.236v15" />
    </>
  ));

export const Plane = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
  ));

export const Award = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
      <circle cx="12" cy="8" r="6" />
    </>
  ));

export const Headphones = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
  ));

export const ShieldCheck = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ));

export const Sparkles = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
      <path d="M20 3v4" />
      <path d="M22 5h-4" />
    </>
  ));

export const Snowflake = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <line x1="2" x2="22" y1="12" y2="12" />
      <line x1="12" x2="12" y1="2" y2="22" />
      <path d="m20 16-4-4 4-4" />
      <path d="m4 8 4 4-4 4" />
      <path d="m16 4-4 4-4-4" />
      <path d="m8 20 4-4 4 4" />
    </>
  ));

export const Check = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, <path d="M20 6 9 17l-5-5" />);

export const X = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ));

export const Clock = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </>
  ));

export const PhoneCall = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      <path d="M14.05 2a9 9 0 0 1 8 7.94" />
      <path d="M14.05 6A5 5 0 0 1 18 10" />
    </>
  ));

export const MapPin = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </>
  ));

export const Star = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor" />
  ));

export const Calendar = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </>
  ));

export const MessageCircle = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
  ));

export const Mail = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </>
  ));

export const Send = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
      <path d="m21.854 2.147-10.94 10.939" />
    </>
  ));

export const CheckCircle2 = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </>
  ));

export const Briefcase = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      <rect width="20" height="14" x="2" y="6" rx="2" />
    </>
  ));

export const Sliders = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <line x1="4" x2="4" y1="21" y2="14" />
      <line x1="4" x2="4" y1="10" y2="3" />
      <line x1="12" x2="12" y1="21" y2="12" />
      <line x1="12" x2="12" y1="8" y2="3" />
      <line x1="20" x2="20" y1="21" y2="16" />
      <line x1="20" x2="20" y1="12" y2="3" />
      <line x1="2" x2="6" y1="14" y2="14" />
      <line x1="10" x2="14" y1="8" y2="8" />
      <line x1="18" x2="22" y1="16" y2="16" />
    </>
  ));

export const Zap = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
  ));

export const Music = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </>
  ));

export const Luggage = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2" />
      <path d="M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14" />
      <path d="M10 20h4" />
      <circle cx="16" cy="20" r="2" />
      <circle cx="8" cy="20" r="2" />
    </>
  ));

export const Navigation = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <polygon points="3 11 22 2 13 21 11 13 3 11" />
  ));

export const Instagram = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </>
  ));

export const ExternalLink = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </>
  ));

export const RefreshCw = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </>
  ));

export const Quote = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
      <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
    </>
  ));

export const ChevronLeft = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, <path d="m15 18-6-6 6-6" />);

export const ChevronRight = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, <path d="m9 18 6-6-6-6" />);

export const ArrowLeftRight = ({ size = 20, strokeWidth = 2, className = '', style }) =>
  base(size, strokeWidth, className, style, (
    <>
      <path d="M8 3 4 7l4 4" />
      <path d="M4 7h16" />
      <path d="m16 21 4-4-4-4" />
      <path d="M20 17H4" />
    </>
  ));
