import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
// TODO(owner): replace with a PSR kitchen video or photo
import heroVideo from '../assets/images/hero-video.mp4';
import heroMobileBg from '../assets/product/island-suites-new-side-a.webp';

const slides = [
  { lineOne: "Manufacturer of", lineTwo: "Commercial Kitchen Equipment" },
  { lineOne: "Complete Kitchen", lineTwo: "Planning & Installation" },
  { lineOne: "Durable, Reliable &", lineTwo: "Custom-Built" },
  { lineOne: "For Hotels, Hospitals", lineTwo: "& Restaurants" },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden pt-24 pb-10 sm:pt-28 sm:pb-12">
      {/* Background Media Layer: static kitchen image on mobile, video on desktop */}
      <div className="absolute inset-0 z-0 bg-[#08386E]">
        {isDesktop ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={heroVideo} type="video/mp4" />
          </video>
        ) : (
          <img
            src={heroMobileBg}
            alt=""
            aria-hidden="true"
            decoding="async"
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Gradient Overlay Layer */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background: isDesktop
            ? 'linear-gradient(to top, rgba(8, 56, 110, 0.84) 0%, rgba(15, 23, 42, 0.66) 100%)'
            : 'linear-gradient(to top, rgba(8, 56, 110, 0.92) 0%, rgba(15, 23, 42, 0.78) 100%)',
        }}
      />

      {/* Content Layer */}
      <div className="container-custom relative z-20 w-full my-auto">
        <div className="max-w-4xl mx-auto text-center">
          {/* Rotating Headline */}
          <div className="min-h-[108px] sm:min-h-[140px] md:min-h-[180px] flex flex-col justify-center mb-4 sm:mb-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="flex flex-col items-center justify-center"
              >
                <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold leading-tight tracking-tight drop-shadow-sm">
                  <span className="block text-white mb-1 sm:mb-2">{slides[currentSlide].lineOne}</span>
                  <span className="block text-[#F58220]">{slides[currentSlide].lineTwo}</span>
                </h1>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-base sm:text-lg md:text-xl text-white/95 max-w-3xl mx-auto mb-8 sm:mb-10 leading-relaxed font-medium"
          >
            From cooking ranges and trolleys to island kitchens, exhaust systems and LPG pipelines — we design, build and install complete commercial kitchens.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4"
          >
            <Link
              to="/contact"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-3.5 bg-[#F58220] hover:bg-[#D66C0F] text-[#08386E] font-bold rounded-md text-base sm:text-lg transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#08386E]"
            >
              Get a Quote
            </Link>
            <Link
              to="/products"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-3.5 border-2 border-white text-white hover:bg-white hover:text-[#08386E] font-bold rounded-md text-base sm:text-lg transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#08386E]"
            >
              View Products
            </Link>
          </motion.div>

          {/* Slide Indicators - dedicated flow block below buttons so they never overlap */}
          <div className="mt-6 sm:mt-8 flex justify-center items-center gap-1" role="tablist" aria-label="Hero slides">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center"
                aria-label={`Go to slide ${idx + 1}`}
                aria-pressed={idx === currentSlide}
              >
                <span
                  className={`block h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentSlide ? 'bg-[#F58220] w-8' : 'bg-white/55 hover:bg-white/85 w-2.5'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-20 mt-4 flex justify-center">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center text-white/75"
          aria-hidden="true"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </div>
    </section>
  );
}
