import { getDriveUrl, getThumbnailUrl } from '../data';
import { Sparkles, Check } from 'lucide-react';

export default function About() {
  const portraitUrl = getDriveUrl('1oLAoyZ46r8zjKFYU3I9iiFDyILD1kfMl');
  const thumbUrl = getThumbnailUrl('1oLAoyZ46r8zjKFYU3I9iiFDyILD1kfMl');

  const TRUSTS = [
    {
      title: 'Experienced Artistry',
      description: 'Custom makeup structures engineered for every Indian skin type, undertone, and age group.'
    },
    {
      title: 'Global Luxury Brands',
      description: 'Using only top-tier authentic pigments from MAC, Huda Beauty, NARS, and Charlotte Tilbury.'
    },
    {
      title: 'Punctual & Devoted',
      description: 'Arriving precisely at your home, hotel, or venue for worry-free, seamless styling sessions.'
    },
    {
      title: 'Sanitized Protocols',
      description: '100% chemically sterilized brushes, makeup setups, palettes, and face applicators.'
    }
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-nude-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Image grid with luxury design accents */}
          <div className="lg:col-span-5 relative">
            {/* Elegant background accent borders */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-nude-200 rounded-3xl z-0 pointer-events-none"></div>
            
            {/* Portrait image */}
            <div className="relative z-10 overflow-hidden rounded-3xl bg-nude-200 shadow-xl aspect-[4/5] group">
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-103" 
                src={portraitUrl} 
                alt="Nikita professional makeup artist portrait"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (target.src !== thumbUrl) {
                    target.src = thumbUrl;
                  }
                }}
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                <span className="text-[10px] uppercase tracking-widest text-nude-400 font-semibold block mb-0.5">Founder & Artist</span>
                <span className="font-serif text-lg text-nude-950 font-medium">Nikita Shinde</span>
              </div>
            </div>
          </div>

          {/* Right text content */}
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-widest text-nude-400 font-semibold block mb-2">
              Artistic Visionary
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-nude-950 mb-6 leading-tight">
              Hi, I'm Nikita, Founder & Lead Artist
            </h2>
            <p className="text-sm text-nude-800 font-light leading-relaxed mb-6">
              Welcome to NK Professional Makeup Artist. I believe beauty is an intensely personal expression of confidence, poise, and elegance. My goal has always been to construct a seamless, modern, and glowing transformation that remains authentic to your unique personality on the absolute grandest milestones of your life.
            </p>
            <p className="text-sm text-nude-800 font-light leading-relaxed mb-8">
              Whether you are dreaming of a heavy royal traditional bridal look or a chic westernized evening cocktail glow, I customize every single layer. Every brushstroke, every shade match, and every hair wave is calculated precisely to keep you comfortable, radiant, and photogenic all day and night.
            </p>

            {/* Trust Cards list */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {TRUSTS.map((trust, idx) => (
                <div key={idx} className="flex gap-4 items-start group">
                  <div className="w-6 h-6 rounded-full bg-nude-200 text-nude-950 flex items-center justify-center text-xs font-semibold shrink-0 group-hover:bg-goldAccent group-hover:text-white transition-colors duration-300">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-nude-950 mb-1 font-medium">
                      {trust.title}
                    </h4>
                    <p className="text-xs text-nude-400 font-light leading-relaxed">
                      {trust.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
