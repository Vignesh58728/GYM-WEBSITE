import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80; // Offset for sticky header
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 h-20 ${
      scrolled 
        ? 'bg-background/90 backdrop-blur-md border-b border-surface-variant shadow-[0_2px_15px_rgba(255,87,28,0.15)]' 
        : 'bg-transparent border-b border-white/5'
    }`}>
      <div className="flex justify-between items-center px-margin-mobile md:px-gutter max-w-container-max mx-auto h-full w-full">
        {/* Brand Logo */}
        <a 
          href="#" 
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="font-headline-md text-headline-md text-primary-container italic tracking-tighter cursor-pointer hover:opacity-90 transition-opacity"
        >
          FITCORE
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <a 
            href="#programs" 
            onClick={(e) => handleLinkClick(e, 'programs')}
            className="font-label-bold text-label-bold uppercase tracking-widest text-on-background hover:text-primary-container transition-colors"
          >
            Programs
          </a>
          <a 
            href="#schedule" 
            onClick={(e) => handleLinkClick(e, 'schedule')}
            className="font-label-bold text-label-bold uppercase tracking-widest text-on-background hover:text-primary-container transition-colors"
          >
            Schedule
          </a>
          <a 
            href="#trainers" 
            onClick={(e) => handleLinkClick(e, 'trainers')}
            className="font-label-bold text-label-bold uppercase tracking-widest text-on-background hover:text-primary-container transition-colors"
          >
            About
          </a>
          <button 
            onClick={(e) => handleLinkClick(e, 'pricing')}
            className="bg-primary-container text-on-primary-container px-6 py-2.5 uppercase font-label-bold text-label-bold hard-shadow-primary hover:scale-105 transition-all duration-200 active:translate-y-0.5 active:translate-x-0.5 active:shadow-none"
          >
            Join Now
          </button>
        </div>

        {/* Mobile Toggle Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-primary-container hover:scale-110 active:scale-95 transition-transform flex items-center justify-center p-2"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-3xl">
            {isOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Slide-Down Menu Overlay */}
      <div className={`fixed inset-x-0 top-20 bg-background/95 backdrop-blur-lg border-b border-surface-variant z-40 transition-all duration-300 overflow-hidden md:hidden ${
        isOpen ? 'max-h-96 opacity-100 py-6' : 'max-h-0 opacity-0 py-0 pointer-events-none'
      }`}>
        <div className="flex flex-col items-center gap-6 px-margin-mobile">
          <a 
            href="#programs" 
            onClick={(e) => handleLinkClick(e, 'programs')}
            className="font-label-bold text-lg uppercase tracking-widest text-on-background hover:text-primary-container transition-colors"
          >
            Programs
          </a>
          <a 
            href="#schedule" 
            onClick={(e) => handleLinkClick(e, 'schedule')}
            className="font-label-bold text-lg uppercase tracking-widest text-on-background hover:text-primary-container transition-colors"
          >
            Schedule
          </a>
          <a 
            href="#trainers" 
            onClick={(e) => handleLinkClick(e, 'trainers')}
            className="font-label-bold text-lg uppercase tracking-widest text-on-background hover:text-primary-container transition-colors"
          >
            About
          </a>
          <button 
            onClick={(e) => handleLinkClick(e, 'pricing')}
            className="w-full bg-primary-container text-on-primary-container py-3 uppercase font-label-bold text-label-bold hard-shadow-primary hover:scale-102 transition-transform duration-200"
          >
            Join Now
          </button>
        </div>
      </div>
    </nav>
  );
}
