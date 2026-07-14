import { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Services', href: '#services' },
    { label: 'About Nikita', href: '#about' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        isScrolled 
          ? 'bg-nude-50/95 backdrop-blur-md shadow-sm border-nude-100 py-3' 
          : 'bg-nude-50/85 backdrop-blur-sm border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#home" className="flex flex-col items-start select-none group">
          <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-wider text-nude-950 leading-none group-hover:text-goldAccent transition-colors">
            NK
          </span>
          <span className="text-[9px] sm:text-[10px] tracking-[0.3em] font-light uppercase text-nude-400 mt-1">
            Professional MUA
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.href}
              href={link.href} 
              className="text-xs uppercase tracking-widest text-nude-950 hover:text-goldAccent transition-all font-medium relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-goldAccent hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Actions */}
        <div className="hidden sm:flex items-center space-x-4">
          <a 
            href="#booking" 
            className="bg-nude-950 text-white text-xs font-semibold tracking-widest uppercase py-3 px-6 rounded-full hover:bg-goldAccent transition-all duration-300 shadow-md flex items-center gap-2"
          >
            <Sparkles className="w-3 h-3 text-goldBright animate-pulse" />
            Book Now
          </a>
        </div>

        {/* Mobile Hamburger Menu Button */}
        <button 
          onClick={toggleMenu}
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 focus:outline-none text-nude-950 hover:text-goldAccent transition-colors"
          aria-label="Toggle Menu"
          id="mobile-menu-btn"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation Drawer */}
      {isOpen && (
        <div className="md:hidden absolute left-0 w-full bg-nude-50 border-b border-nude-100 flex flex-col px-6 py-6 space-y-4 shadow-lg animate-fadeIn">
          {navLinks.map((link) => (
            <a 
              key={link.href}
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="text-sm uppercase tracking-widest text-nude-950 font-medium py-1 hover:text-goldAccent transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a 
            href="#booking" 
            onClick={() => setIsOpen(false)}
            className="bg-nude-950 text-white text-center text-xs font-semibold tracking-widest uppercase py-3 px-6 rounded-full block"
          >
            Book Appointment
          </a>
        </div>
      )}
    </header>
  );
}
