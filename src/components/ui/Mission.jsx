export default function Mission() {
  const handleScrollToPrograms = () => {
    const programsSec = document.getElementById('programs');
    if (programsSec) {
      programsSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="bg-surface-container-lowest py-section-gap overflow-hidden reveal-element opacity-0 translate-y-10">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter grid grid-cols-1 md:grid-cols-2 items-center gap-16">
        
        {/* Left Column: Image and Badges */}
        <div className="relative group max-w-lg mx-auto md:mx-0 w-full">
          <div className="absolute -top-6 -left-6 w-32 h-32 border-l-4 border-t-4 border-primary-container/30 pointer-events-none"></div>
          
          <div className="relative overflow-hidden border border-surface-variant p-4 bg-background">
            <img 
              className="w-full grayscale filter contrast-125 group-hover:scale-102 transition-transform duration-500" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBB89Kc76DxlafhEuzZsWOQuyNMnc9oEhWpShbc18QgE1h_2CwWtKpIPVsY4Z4e4c4-jAXu0x9-L-Cjuf4I2ckhG_BlY5D-D2FOh5r3mValDiS2TEuF14ICmPTxFXTa0fI-X7DEcRj2FyGRbb3Tko9Wk010aWYUYicyc2GIgyCuu8N6bRIStamU95XOB0AglB-VuHMOLh8aMPczo5pmEw6gcxHY4fIuZFrVQDZ8P6f4UC0yp_kqyhK0cUcaZUMsj6oOu6NHGdoj54Qu" 
              alt="A striking black and white profile portrait of a female fitness enthusiast with focused intensity, her silhouette highlighted by a strong backlight against a dark void."
              loading="lazy"
            />
          </div>
          
          {/* Floating Stamp */}
          <div className="absolute -bottom-6 -right-4 bg-primary-container px-6 py-4 md:px-8 md:py-6 hard-shadow-primary group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300">
            <div className="font-headline-md text-headline-md text-on-primary-container leading-none">15+ YEARS</div>
            <div className="font-label-bold text-label-bold text-on-primary-container/80 uppercase tracking-widest mt-1">
              EXCELLENCE
            </div>
          </div>
        </div>

        {/* Right Column: Mission Content */}
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-0.5 bg-primary-container"></div>
            <span className="font-label-bold text-label-bold text-primary-container uppercase tracking-widest">Our Mission</span>
          </div>

          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase mb-8 leading-tight">
            GIVE SHAPE TO <br />
            <span className="text-primary-container">YOUR BODY</span>
          </h2>
          
          <p className="font-body-lg text-body-lg text-on-background mb-6 leading-relaxed">
            At <span className="text-primary-container font-bold">FITCORE</span>, we help you build strength, confidence, and lasting habits. With expert coaches and proven programs, we guide you toward your best shape ever.
          </p>
          
          <p className="font-body-md text-body-md text-secondary mb-10 leading-relaxed max-w-xl">
            Our methodology combines biomechanical precision with raw intensity. We don't believe in shortcuts, only results that speak for themselves in the mirror and in your performance.
          </p>
          
          <button 
            onClick={handleScrollToPrograms}
            className="bg-primary-container text-on-primary-container px-12 py-5 uppercase font-label-bold text-label-bold hard-shadow-primary hover:scale-105 active:scale-95 transition-all duration-200"
          >
            Explore More
          </button>
        </div>

      </div>
    </section>
  );
}
