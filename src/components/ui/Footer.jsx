import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 5000); // Reset state after 5s
    }
  };

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface-container-lowest w-full py-section-gap border-t border-surface-variant/40 mt-12 relative z-10">
      
      {/* Upper Grid Layout */}
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        
        {/* Brand Summary Column */}
        <div className="flex flex-col items-start">
          <a 
            href="#" 
            onClick={handleScrollToTop}
            className="font-headline-lg text-headline-lg text-primary-container mb-4 italic tracking-tighter hover:opacity-90 transition-opacity"
          >
            FITCORE
          </a>
          <p className="font-body-md text-body-md text-secondary mb-6 leading-relaxed">
            The sanctuary for elite performers. Push your limits and redefine what is possible with the most aggressive training ecosystem in the world.
          </p>
          <div className="flex gap-4">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 border border-surface-variant flex items-center justify-center hover:border-primary-container hover:text-primary-container transition-all cursor-pointer rounded-full"
            >
              <span className="material-symbols-outlined text-sm">social_leaderboard</span>
            </a>
            <a 
              href="https://dribbble.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 border border-surface-variant flex items-center justify-center hover:border-primary-container hover:text-primary-container transition-all cursor-pointer rounded-full"
            >
              <span className="material-symbols-outlined text-sm">sports_basketball</span>
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 border border-surface-variant flex items-center justify-center hover:border-primary-container hover:text-primary-container transition-all cursor-pointer rounded-full"
            >
              <span className="material-symbols-outlined text-sm">camera</span>
            </a>
          </div>
        </div>

        {/* Explore Links Column */}
        <div>
          <h4 className="font-label-bold text-label-bold uppercase text-on-background mb-6 tracking-widest border-l-2 border-primary-container pl-3">
            Explore
          </h4>
          <ul className="space-y-4 font-body-md text-body-md">
            <li>
              <a className="text-secondary hover:text-primary-container transition-colors tracking-wide" href="#programs">
                Programs
              </a>
            </li>
            <li>
              <a className="text-secondary hover:text-primary-container transition-colors tracking-wide" href="#schedule">
                Class Schedule
              </a>
            </li>
            <li>
              <a className="text-secondary hover:text-primary-container transition-colors tracking-wide" href="#trainers">
                Personal Training
              </a>
            </li>
            <li>
              <a className="text-secondary hover:text-primary-container transition-colors tracking-wide" href="#pricing">
                Success Stories
              </a>
            </li>
          </ul>
        </div>

        {/* Support Links Column */}
        <div>
          <h4 className="font-label-bold text-label-bold uppercase text-on-background mb-6 tracking-widest border-l-2 border-primary-container pl-3">
            Support
          </h4>
          <ul className="space-y-4 font-body-md text-body-md">
            <li>
              <a className="text-secondary hover:text-primary-container transition-colors tracking-wide" href="#">
                Privacy Policy
              </a>
            </li>
            <li>
              <a className="text-secondary hover:text-primary-container transition-colors tracking-wide" href="#">
                Terms of Service
              </a>
            </li>
            <li>
              <a className="text-secondary hover:text-primary-container transition-colors tracking-wide" href="#pricing">
                Contact Us
              </a>
            </li>
            <li>
              <a className="text-secondary hover:text-primary-container transition-colors tracking-wide" href="#">
                Careers
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter Subscription Column */}
        <div>
          <h4 className="font-label-bold text-label-bold uppercase text-on-background mb-6 tracking-widest border-l-2 border-primary-container pl-3">
            Newsletter
          </h4>
          <p className="font-body-md text-body-md text-secondary mb-6 leading-relaxed">
            Join our elite list for training tips and exclusive offers.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-4">
            <input 
              className="bg-background border border-surface-variant p-4 text-on-background focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-colors w-full"
              placeholder="Your Email" 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={subscribed}
            />
            <button 
              type="submit"
              className={`py-4 font-label-bold text-label-bold uppercase hard-shadow-primary transition-all duration-300 ${
                subscribed 
                  ? 'bg-green-600 text-white hard-shadow-none scale-98' 
                  : 'bg-primary-container text-on-primary-container hover:scale-[1.02]'
              }`}
              disabled={subscribed}
            >
              {subscribed ? 'Subscribed ✓' : 'Subscribe'}
            </button>
          </form>
        </div>

      </div>

      {/* Lower Terms / Payment Row */}
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter mt-20 pt-8 border-t border-surface-variant/20 flex flex-col md:flex-row justify-between items-center gap-6">
        <span className="font-body-md text-body-md text-secondary text-center md:text-left tracking-wide">
          © 2026 FITCORE ELITE PERFORMANCE. ALL RIGHTS RESERVED.
        </span>
        <div className="flex gap-8">
          <span className="material-symbols-outlined text-secondary hover:text-primary-container transition-colors cursor-pointer text-2xl" data-icon="credit_card">
            credit_card
          </span>
          <span className="material-symbols-outlined text-secondary hover:text-primary-container transition-colors cursor-pointer text-2xl" data-icon="account_balance">
            account_balance
          </span>
        </div>
      </div>
    </footer>
  );
}
