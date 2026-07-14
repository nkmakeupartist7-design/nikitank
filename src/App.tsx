import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Badges from './components/Badges';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Metrics from './components/Metrics';
import About from './components/About';
import Reviews from './components/Reviews';
import BookingForm from './components/BookingForm';
import FAQ from './components/FAQ';
import InstagramFeed from './components/Instagram';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Palette, X, RotateCcw, Check } from 'lucide-react';

export default function App() {
  // Studio Aesthetic background color customizer state
  const [studioColor, setStudioColor] = useState('#FDFBF9'); // Default is nude-50: #FDFBF9
  const [showCustomizer, setShowCustomizer] = useState(false);

  // Preset luxury cosmetic color options
  const PRESET_HUES = [
    { name: 'Royal Nude', hex: '#FDFBF9' },
    { name: 'Champagne Gold', hex: '#EBD3C8' },
    { name: 'Peach Velvet', hex: '#F7EBE6' },
    { name: 'Gilded Ochre', hex: '#DFBAA9' },
    { name: 'Soft Sage', hex: '#E3E6E1' },
    { name: 'Cosmic Smoke', hex: '#F1EFEB' }
  ];

  // Apply the custom color background to the document body or container
  useEffect(() => {
    document.body.style.backgroundColor = studioColor;
  }, [studioColor]);

  const handleResetColor = () => {
    setStudioColor('#FDFBF9');
  };

  return (
    <div className="min-h-screen relative transition-colors duration-500 overflow-x-hidden">
      {/* GLOBAL NOTIFICATION BANNER */}
      <div className="bg-nude-950 text-nude-100 py-2.5 px-4 text-center text-[10px] sm:text-xs tracking-[0.15em] font-semibold uppercase relative z-50">
        ✨ Premium Bridal Home Services across Karad, Satara, Pune & Mumbai • Bookings Open
      </div>

      {/* CORE COMPONENTS */}
      <Header />
      <Hero />
      <Badges />
      <Portfolio />
      <Services />
      <Metrics />
      <About />
      <Reviews />
      <BookingForm />
      <FAQ />
      <InstagramFeed />
      <Contact />
      <Footer />

      {/* FLOATING STUDIO AESTHETIC CUSTOMIZER CONTROLLER */}
      <div className="fixed bottom-6 right-6 z-50">
        {!showCustomizer ? (
          <button
            onClick={() => setShowCustomizer(true)}
            className="w-12 h-12 rounded-full bg-nude-950 text-white hover:bg-goldAccent hover:scale-105 transition-all shadow-xl flex items-center justify-center border border-white/10"
            title="Customize Studio Aesthetic"
          >
            <Palette className="w-5 h-5 text-goldBright animate-spin-slow" />
          </button>
        ) : (
          <div className="w-72 bg-white rounded-3xl p-6 shadow-2xl border border-nude-100 animate-slideUp">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h4 className="font-serif text-lg text-nude-950 font-medium">Studio Aesthetic</h4>
                <p className="text-[10px] uppercase tracking-widest text-nude-400 font-semibold">Workspace Hue Customizer</p>
              </div>
              <button 
                onClick={() => setShowCustomizer(false)}
                className="text-nude-400 hover:text-nude-950 p-1"
                aria-label="Close customizer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Color picker */}
              <div className="flex items-center justify-between bg-nude-50 p-3 rounded-2xl">
                <span className="text-xs text-nude-800 font-medium">Custom Hue Pick</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-nude-400 uppercase">{studioColor}</span>
                  <input 
                    type="color" 
                    value={studioColor}
                    onChange={(e) => setStudioColor(e.target.value)}
                    className="w-10 h-8 cursor-pointer rounded-lg border border-nude-200 bg-transparent overflow-hidden"
                  />
                </div>
              </div>

              {/* Preset buttons */}
              <div>
                <span className="text-[10px] uppercase tracking-widest text-nude-400 font-semibold block mb-2">Preset Hues</span>
                <div className="grid grid-cols-3 gap-2">
                  {PRESET_HUES.map((preset) => (
                    <button
                      key={preset.hex}
                      onClick={() => setStudioColor(preset.hex)}
                      style={{ backgroundColor: preset.hex }}
                      className="h-10 rounded-xl border border-nude-200/50 hover:border-goldAccent relative group transition-all"
                      title={preset.name}
                    >
                      {studioColor.toLowerCase() === preset.hex.toLowerCase() && (
                        <Check className="w-4 h-4 text-nude-950 absolute inset-0 m-auto" />
                      )}
                      <span className="absolute bottom-full left-1/2 transform -translate-x-1/2 bg-nude-950 text-white text-[9px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-all whitespace-nowrap z-50">
                        {preset.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Action and Reset */}
              <div className="flex gap-2 pt-2 border-t border-nude-100">
                <button
                  onClick={handleResetColor}
                  className="flex-1 border border-nude-200 text-nude-800 hover:bg-nude-50 text-xs py-2 rounded-xl flex items-center justify-center gap-1 font-medium transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
                <button
                  onClick={() => setShowCustomizer(false)}
                  className="flex-1 bg-nude-950 text-white hover:bg-goldAccent text-xs py-2 rounded-xl font-semibold tracking-wide transition-all"
                >
                  Apply
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
