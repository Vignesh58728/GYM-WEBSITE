
const PROGRAMS_DATA = [
  {
    id: 1,
    title: "Personal Training",
    description: "One-on-one coaching tailored to your unique goals and schedule.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCIZ2EPVdfKJGCcCCacRhx3W8YzNxxd2qKqJcVMyj4t9vHNMnEaEW0eerk5sGbIxqxc6Y3orE9eYtA_jJAjtPm01RFLtxd9ObUNQfmLyW9g9UlNRNkmB7kRBq1iFvF_Hcmhc-5qcrv0aCdprhZY_nUPOo9BmAXgK8H8ab4kYUYBH1TXarl9hbKj6F-nZic32VKPDomX0NLH0sPcpsbst6AiMLfmyw0OsAPzEg23xqBravnQnhkHmivT4r2kJT0Wc60CX8ya187DuEN",
    alt: "A focused male athlete performing intense strength training exercises with heavy dumbbells in a dark, atmospheric industrial gym environment with cinematic lighting."
  },
  {
    id: 2,
    title: "Strength Training",
    description: "Build muscle, increase power, and transform your physique.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnIRHhfiFAIHsAFqxu6VgZwckjnfhFI0Hk7FldJlHYnVGdrfF3Gp0ahjR0NXGSY2guP2xYEMO8skFJa3-33z0QhxFuqr9p7DKcvdjoVq53r-e2P1Ccjm6qg7yh_LY8oxGXJSe9t_IffHU-ZDzceRzwLL4JFmxSBvacavkkK8Hp1bwacMbY33oqa-W_6kQusJuSuRS4kdXgPrFDXmRkoUUmCU3PvOBhVLlj-oh1hDwaBEJ6qSxeT1K1krcYsjH6haQ3Xr9lBJttOM7Y",
    alt: "A close-up shot of heavy steel barbells in a dimly lit warehouse fitness facility with electric orange neon highlights, emphasizing a gritty, high-performance atmosphere."
  },
  {
    id: 3,
    title: "HIIT Classes",
    description: "High-intensity interval training that burns calories and builds endurance.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAupbriPFFt9QdPTa8xIsRaeGWaxFuqZdadI-nMxRX8k6kPMGpHt7dXQBLLoYtS07NcvJytrVoE26lBUAuJwqhXL1AbJfwP_JHqFgGIcQ1TTNwVexoh6TM8Y_TQwNbmBna-aGGWXQCThVxTHHWP-cj8yAM8WsS5jaNs7qDYK-to0B_qHplyfYRO9koutanEWgtZuefZFjuxsO7e0INhZEqvWC62lRZL3uOI2c1FylJSMvKeWnqxWujxIhwdNxx4yd1CURz7lubxlv3z",
    alt: "A dynamic group fitness class performing high-intensity interval training, captured with motion blur to convey high energy and speed in a modern fitness center."
  },
  {
    id: 4,
    title: "Fitness Training",
    description: "Comprehensive training plans to reach your peak performance.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAd7_HLkHgr6D4qEZA9U_ZNezkKKloXOAnYExNX4n1EuBWuThjzT8L5cX81OlRyKR6F33bAHAolfjbEpAsXME6yZzFjhv8FAykHIKxlMKOzdLM_8A8OTep8wGv9nWxdbfJTjZkZ5l8qDRc_lycNhNgrOUDMz4wW_oqXtgCyOnc0C7TTuq_kVC5Wps1PMHzbHZi8M9fg5PPfKMpeF9YWGeQZXJ5QqQZUJYQDjIxmYSdu3SXBymdcFQ3UcWAtSnPyOKfULhsCud8o4Ci3",
    alt: "A woman in vibrant pink athletic wear performing a deadlift with perfect form in a professional training facility, emphasizing precision and performance through dramatic lighting."
  }
];

export default function Programs() {
  const handleCardClick = () => {
    // Scroll smoothly to pricing section
    const pricing = document.getElementById('pricing');
    if (pricing) {
      pricing.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="programs" className="py-section-gap max-w-container-max mx-auto px-margin-mobile md:px-gutter reveal-element opacity-0 translate-y-10">
      <div className="text-center mb-16">
        <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase mb-4 tracking-wider">
          OUR PROGRAMS
        </h2>
        <div className="w-16 h-1 bg-primary-container mx-auto mb-4"></div>
        <p className="font-body-md text-body-md text-secondary max-w-2xl mx-auto">
          Discover the perfect programs to match your goals and fitness level.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {PROGRAMS_DATA.map((prog) => (
          <div 
            key={prog.id}
            onClick={handleCardClick}
            className="group relative aspect-[3/4] overflow-hidden bg-surface-container border border-surface-variant hover:border-primary-container transition-colors duration-300 cursor-pointer"
          >
            {/* Background Image with hover filters */}
            <img 
              className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale group-hover:scale-110 group-hover:grayscale-0 transition-all duration-700" 
              src={prog.image} 
              alt={prog.alt}
              loading="lazy"
            />
            {/* Bottom shadow overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
            
            {/* Details Panel */}
            <div className="absolute bottom-0 p-6 w-full flex flex-col justify-end min-h-[50%]">
              <h3 className="font-headline-md text-headline-md uppercase mb-2 group-hover:text-primary-container transition-colors">
                {prog.title}
              </h3>
              
              {/* Slide-out description */}
              <p className="font-body-md text-body-md text-secondary mb-4 opacity-0 max-h-0 group-hover:max-h-20 group-hover:opacity-100 transition-all duration-300 overflow-hidden leading-relaxed">
                {prog.description}
              </p>

              {/* Dynamic CTA */}
              <div className="flex items-center justify-between mt-2">
                <span className="font-label-bold text-label-bold uppercase text-primary-container group-hover:tracking-wider transition-all duration-300">
                  Join Now
                </span>
                <div className="bg-primary-container p-2 rounded-full group-hover:translate-x-2 transition-transform duration-300 flex items-center justify-center">
                  <span className="material-symbols-outlined text-on-primary-container text-sm leading-none">
                    arrow_forward
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
