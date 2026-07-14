import { useState, useEffect } from 'react';
import { HERO_SLIDES } from '../data';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleIndicatorClick = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <section id="home" className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden bg-nude-950">
      {/* Background Slide Container */}
      <div className="absolute inset-0 z-0">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 transform ${
              index === currentSlide 
                ? 'opacity-100 scale-100' 
                : 'opacity-0 scale-105 pointer-events-none'
            }`}
            style={{
              backgroundImage: `linear-gradient(rgba(33, 24, 21, 0.5), rgba(33, 24, 21, 0.8)), url('${slide.imageSrc}')`,
            }}
          >
            {/* Fail-safe image element for offline or thumbnail fallback loading */}
            <img 
              src={slide.imageSrc} 
              alt={slide.title}
              className="hidden"
              onError={(e) => {
                // If direct link fails, replace with thumbnail
                const target = e.target as HTMLImageElement;
                const parent = target.parentElement;
                if (parent && slide.thumbnailSrc) {
                  parent.style.backgroundImage = `linear-gradient(rgba(33, 24, 21, 0.5), rgba(33, 24, 21, 0.8)), url('${slide.thumbnailSrc}')`;
                }
              }}
            />
          </div>
        ))}
      </div>

      {/* Hero Content Overlay */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white py-16 sm:py-24">
        <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-nude-200 mb-6 bg-white/10 backdrop-blur-md py-2 px-4 rounded-full border border-white/10 animate-fade-down">
          <Sparkles className="w-3.5 h-3.5 text-goldAccent animate-pulse" />
          Elite Bridal & Celebrity Makeovers
        </span>
        
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light tracking-wide mb-6 leading-tight text-white animate-fade-up">
          {HERO_SLIDES[currentSlide].title}
        </h1>
        
        <p className="max-w-2xl mx-auto text-sm sm:text-base lg:text-lg text-nude-100 font-light tracking-wide mb-10 leading-relaxed animate-fade-up">
          Indulge in a premium, personalized luxury makeover at your own home. Catering exclusively across <span className="font-semibold text-nude-200">Karad, Satara, Sangli, Kolhapur, Pune & Mumbai</span>.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 animate-fade-up">
          <a 
            href="#portfolio" 
            className="w-full sm:w-auto bg-white text-nude-950 font-medium tracking-widest text-xs uppercase py-4 px-8 rounded-full hover:bg-nude-200 transition-colors duration-300 shadow-lg inline-flex items-center justify-center gap-2"
          >
            View Portfolio
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <a 
            href="https://wa.me/919699459863?text=Hi%20Nikita%20I%20would%20like%20to%20book%20your%20makeup%20services." 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-transparent border border-white/60 text-white font-medium tracking-widest text-xs uppercase py-4 px-8 rounded-full hover:bg-white hover:text-nude-950 transition-all duration-300 flex items-center justify-center gap-2"
          >
            {/* WhatsApp SVG Icon */}
            <svg className="w-4 h-4 fill-current text-green-400" viewBox="0 0 24 24">
              <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.76.455 3.473 1.326 4.99l-1.41 5.15 5.267-1.382c1.463.799 3.109 1.22 4.805 1.22h.004c5.506 0 9.988-4.482 9.988-9.988C22 6.482 17.518 2 12.012 2zm6.182 13.911c-.255.719-1.488 1.31-2.036 1.378-.49.061-.98.243-3.136-.622-2.756-1.107-4.536-3.913-4.673-4.098-.137-.184-1.116-1.487-1.116-2.838 0-1.35.702-2.012.951-2.28.249-.268.544-.336.725-.336.182 0 .363.003.521.011.164.007.385-.062.602.464.221.539.759 1.849.825 1.984.066.134.11.291.02.469-.091.179-.137.291-.272.449-.136.158-.285.352-.408.472-.136.13-.278.272-.119.544.159.272.705 1.16 1.511 1.879.64.57 1.177.747 1.472.89.294.143.464.12.634-.077.17-.197.725-.845.918-1.134.192-.29.385-.243.647-.146.262.097 1.666.786 1.95.927.283.142.472.211.541.329.071.12.071.691-.184 1.41z"/>
            </svg>
            WhatsApp Booking
          </a>
        </div>
      </div>

      {/* Slider Navigation Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
        {HERO_SLIDES.map((_, index) => (
          <button
            key={index}
            aria-label={`Go to slide ${index + 1}`}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              index === currentSlide ? 'bg-white w-6' : 'bg-white/40 hover:bg-white/60'
            }`}
            onClick={() => handleIndicatorClick(index)}
          ></button>
        ))}
      </div>
    </section>
  );
}
