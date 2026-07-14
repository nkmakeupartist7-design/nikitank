import { Instagram, ArrowUp, Heart, Sparkles } from 'lucide-react';

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-nude-950 text-white py-16 sm:py-20 border-t border-nude-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          {/* Logo & Brand Info */}
          <div className="md:col-span-5">
            <a href="#home" className="flex flex-col items-start select-none mb-6">
              <span className="font-serif text-3xl font-semibold tracking-wider text-white leading-none">
                NK
              </span>
              <span className="text-[10px] tracking-[0.3em] font-light uppercase text-nude-200 mt-1">
                Professional MUA
              </span>
            </a>
            <p className="text-xs text-nude-200 font-light leading-relaxed max-w-sm mb-6">
              Bringing ultra-definition glamour directly to the serenity of your wedding or home venue across Satara, Karad, Sangli, Kolhapur, Pune, and Mumbai. Only high-end global standards.
            </p>
            
            <div className="flex space-x-3">
              <a 
                href="https://www.instagram.com/nk_professional_makeupartist/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-white hover:text-nude-950 flex items-center justify-center transition-all"
                aria-label="Instagram Link"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://wa.me/919699459863" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-white hover:text-nude-950 flex items-center justify-center transition-all"
                aria-label="WhatsApp Link"
              >
                {/* WhatsApp Icon */}
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.76.455 3.473 1.326 4.99l-1.41 5.15 5.267-1.382c1.463.799 3.109 1.22 4.805 1.22h.004c5.506 0 9.988-4.482 9.988-9.988C22 6.482 17.518 2 12.012 2zm6.182 13.911c-.255.719-1.488 1.31-2.036 1.378-.49.061-.98.243-3.136-.622-2.756-1.107-4.536-3.913-4.673-4.098-.137-.184-1.116-1.487-1.116-2.838 0-1.35.702-2.012.951-2.28.249-.268.544-.336.725-.336.182 0 .363.003.521.011.164.007.385-.062.602.464.221.539.759 1.849.825 1.984.066.134.11.291.02.469-.091.179-.137.291-.272.449-.136.158-.285.352-.408.472-.136.13-.278.272-.119.544.159.272.705 1.16 1.511 1.879.64.57 1.177.747 1.472.89.294.143.464.12.634-.077.17-.197.725-.845.918-1.134.192-.29.385-.243.647-.146.262.097 1.666.786 1.95.927.283.142.472.211.541.329.071.12.071.691-.184 1.41z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-widest text-goldAccent font-semibold mb-6">
              Navigation
            </h4>
            <ul className="space-y-3.5">
              <li>
                <a href="#home" className="text-xs text-nude-200 hover:text-white transition-colors">
                  Home Base
                </a>
              </li>
              <li>
                <a href="#portfolio" className="text-xs text-nude-200 hover:text-white transition-colors">
                  Bridal Portfolio
                </a>
              </li>
              <li>
                <a href="#services" className="text-xs text-nude-200 hover:text-white transition-colors">
                  Services & Pricing
                </a>
              </li>
              <li>
                <a href="#about" className="text-xs text-nude-200 hover:text-white transition-colors">
                  About Nikita
                </a>
              </li>
            </ul>
          </div>

          {/* Safety Standards */}
          <div className="md:col-span-4">
            <h4 className="text-xs uppercase tracking-widest text-goldAccent font-semibold mb-6">
              Our Safety Standards
            </h4>
            <p className="text-xs text-nude-200 font-light leading-relaxed mb-4">
              We strictly follow sanitized beauty routines. All makeup kits, dynamic brush sets, and sponge applicators are chemically sterilized with absolute safety standards before every client session.
            </p>
            <div className="inline-flex items-center gap-1 text-[10px] uppercase text-goldAccent font-semibold bg-white/5 px-2.5 py-1 rounded-md">
              <Sparkles className="w-3 h-3 text-goldAccent" />
              100% Hygienic Service
            </div>
          </div>

        </div>

        {/* Footer Baseline */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-nude-200/60 font-light">
          <p>
            &copy; {new Date().getFullYear()} NK Professional Makeup Artist. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 mt-4 sm:mt-0">
            <span className="flex items-center gap-1">
              Designed with 
              <Heart className="w-3 h-3 text-red-400 fill-red-400" /> 
              by Nikita
            </span>
            <button 
              onClick={handleScrollTop}
              className="hover:text-white transition-all flex items-center gap-1 focus:outline-none"
            >
              Back to top 
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
