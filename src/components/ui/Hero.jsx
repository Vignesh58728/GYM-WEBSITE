export default function Hero() {
  const handleScrollToPricing = () => {
    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToPrograms = () => {
    const programsSection = document.getElementById('programs');
    if (programsSection) {
      programsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black">
      
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 z-0 flex justify-end items-center">
          <img 
            alt="Athletes training" 
            className="h-full w-full object-cover object-center md:object-right opacity-60" 
            src="https://lh3.googleusercontent.com/aida/ADBb0uieDAmbMKKxSZaYw__79dYGlFlAug3c77Bd9AuYxLBQPA8o9Z8br6eP3_EkCN4tCa8vwNCa58GRC_6Fay2kIkDSCHUGKDphJoNflh5SV5DUomjDdHPzA0irc9JPvsDxefgja-N1K0r_OiBBCThqTysbUYYTsvdSSiN_hJABfSr7GPIWrKZmUaYdPQBsm_bGrwZ7DsDgiVDJ-k96QHc1LVkJzQzp6leYg6Y_myK9dRaJEHDzvBp_BPKcCYoV" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        </div>
      </div>

      {/* Hero Text Panel Container */}
      <div className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-gutter w-full">
        <div className="max-w-3xl relative">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-1 bg-primary-container"></div>
            <span className="font-label-bold text-label-bold uppercase tracking-[0.3em] text-primary">
              Est. 2026
            </span>
          </div>

          <h1 className="font-display-xl text-[60px] md:text-display-xl uppercase mb-6 leading-[0.85] text-glow font-bold text-white">
            UNLEASH YOUR <br />
            <span className="text-primary-container">POTENTIAL</span>
          </h1>

          <p className="font-body-lg text-body-lg text-secondary mb-10 max-w-xl leading-relaxed">
            Join a community where goals are crushed, strength is built, and potential becomes power. We don't just train; we transform the elite.
          </p>

          <div className="flex flex-wrap gap-6">
            <button 
              onClick={handleScrollToPricing}
              className="bg-primary-container text-on-primary-container px-10 py-4 uppercase font-label-bold text-label-bold hard-shadow-primary hover:scale-105 active:scale-95 transition-all duration-200"
            >
              Get Started
            </button>
            <button 
              onClick={handleScrollToPrograms}
              className="border-2 border-on-background text-on-background px-10 py-4 uppercase font-label-bold text-label-bold hard-shadow-white hover:bg-on-background hover:text-background active:scale-95 transition-all duration-200"
            >
              Explore More
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
