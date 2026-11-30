import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Booking from './components/Booking/Booking';
import DailyBooking from './components/DailyBooking/DailyBooking';
import Packages from './components/Packages/Packages';
import InstagramFeed from './components/InstagramFeed/InstagramFeed';
import Reviews from './components/Reviews/Reviews';
import Services from './components/Services/Services';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import MouseEffect from './components/MouseEffect/MouseEffect';
import { MessageCircle, ArrowUp } from './components/Icons';
import './App.css';

function App() {
  return (
    <>
      <MouseEffect />
      <Navbar />
      <Hero />
      <DailyBooking />
      <Packages />
      <InstagramFeed />
      <Reviews />
      <Booking />
      <Services />
      <About />
      <Contact />
      <Footer />

      <a
        href="https://wa.me/919876543210?text=Hi!%20I%20would%20like%20to%20book%20a%20ride%20with%20Aarambh%20Tours."
        className="whatsapp-float"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={26} strokeWidth={2.2} />
      </a>

      <button
        type="button"
        className="scroll-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} strokeWidth={2.5} />
      </button>
    </>
  );
}

export default App;
