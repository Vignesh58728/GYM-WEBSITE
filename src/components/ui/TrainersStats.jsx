import { useState, useEffect, useRef } from 'react';

export default function TrainersStats() {
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const currentSection = sectionRef.current;
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
        }
      },
      { threshold: 0.2 }
    );

    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, []);

  return (
    <section 
      id="trainers" 
      ref={sectionRef}
      className="bg-surface-container-low py-section-gap reveal-element opacity-0 translate-y-10"
    >
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-gutter grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Left Side: Images with Offset Borders */}
        <div className="relative group max-w-xl mx-auto lg:mx-0 w-full">
          <div className="absolute inset-0 bg-primary-container translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300"></div>
          <img 
            className="relative z-10 w-full grayscale contrast-150 group-hover:grayscale-0 transition-all duration-700" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIobYH6EDY7rHjhvMI_3s-MOwAYqqrXw8Kamx09_GmC_LJ_mgQNx78kcNdYp_1I1rrYy_lgyIU4MKyWZIxKgYHhCK0AMtydbWLo0Jifhk_rGdBPfJcewH6xoX9hmMJMiVENd3e3S4BgvgXg860ZRVit8hcHahL3z0uVOK35TjV02ddopTw4Q3d2j9ddRFep2z9f9kJn_o7hESCYfI_pyOpVBBI6BwZThVXkdlB5WZYavcaDcndCowjdy8Scib1Wm8cav41sTTm0rVQ" 
            alt="Dynamic wide-angle shot of a high-tech gym interior with multiple world-class personal trainers working with clients across various strength machines, all under moody cinematic lighting with orange accents."
            loading="lazy"
          />
        </div>

        {/* Right Side: Copy and Stats Bars */}
        <div className="flex flex-col">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-0.5 bg-primary-container"></div>
            <span className="font-label-bold text-label-bold text-primary-container uppercase tracking-widest">Our Expertise</span>
          </div>

          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase mb-12 leading-tight">
            GET STRONGER AND FITTER WITH OUR <br />
            <span className="text-primary-container">EXPERIENCED TRAINERS</span>
          </h2>

          <div className="space-y-10">
            {/* Stat 1 - Fitness Training */}
            <div>
              <div className="flex justify-between font-label-bold text-label-bold uppercase mb-3">
                <span className="tracking-wider">Fitness Training</span>
                <span className="text-primary-container font-headline-md tracking-wider">84%</span>
              </div>
              <div className="h-2.5 bg-background border border-surface-variant overflow-hidden rounded-full">
                <div 
                  className="h-full bg-primary-container rounded-full transition-all duration-[1.5s] ease-out" 
                  style={{ width: animate ? '84%' : '0%' }}
                ></div>
              </div>
            </div>

            {/* Stat 2 - Muscle Building */}
            <div>
              <div className="flex justify-between font-label-bold text-label-bold uppercase mb-3">
                <span className="tracking-wider">Muscle Building</span>
                <span className="text-primary-container font-headline-md tracking-wider">92%</span>
              </div>
              <div className="h-2.5 bg-background border border-surface-variant overflow-hidden rounded-full">
                <div 
                  className="h-full bg-primary-container rounded-full transition-all duration-[1.5s] ease-out" 
                  style={{ width: animate ? '92%' : '0%' }}
                ></div>
              </div>
            </div>

            {/* Stat 3 - Body Sculpting */}
            <div>
              <div className="flex justify-between font-label-bold text-label-bold uppercase mb-3">
                <span className="tracking-wider">Body Sculpting</span>
                <span className="text-primary-container font-headline-md tracking-wider">78%</span>
              </div>
              <div className="h-2.5 bg-background border border-surface-variant overflow-hidden rounded-full">
                <div 
                  className="h-full bg-primary-container rounded-full transition-all duration-[1.5s] ease-out" 
                  style={{ width: animate ? '78%' : '0%' }}
                ></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
