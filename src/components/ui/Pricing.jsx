import { useState } from 'react';

const PLANS_DATA = [
  {
    name: "Basic Plan",
    price: "299",
    features: [
      { text: "2 Hours Of Training", active: true },
      { text: "Free Fitness Consultation", active: true },
      { text: "Standard Gym Access", active: true },
      { text: "Basic Equipment Use", active: true },
      { text: "Customized Nutrition Plan", active: false }
    ],
    highlight: false,
    btnClass: "border-2 border-on-background text-on-background hover:bg-on-background hover:text-background"
  },
  {
    name: "Regular Plan",
    price: "399",
    features: [
      { text: "5 Hours Of Training", active: true },
      { text: "Premium Fitness Support", active: true },
      { text: "All Gym Access", active: true },
      { text: "Advanced Equipment Use", active: true },
      { text: "Nutrition & Supplement Plan", active: true }
    ],
    highlight: true,
    btnClass: "bg-primary-container text-on-primary-container hard-shadow-primary hover:scale-[1.03]"
  },
  {
    name: "Premium Plan",
    price: "599",
    features: [
      { text: "Unlimited Training", active: true },
      { text: "Private Coach Access", active: true },
      { text: "VIP Gym Area Access", active: true },
      { text: "Recovery & Massage Therapy", active: true },
      { text: "Complete Performance Kit", active: true }
    ],
    highlight: false,
    btnClass: "border-2 border-on-background text-on-background hover:bg-on-background hover:text-background"
  }
];

export default function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState(null);

  const handleSelectPlan = (planName) => {
    setSelectedPlan(planName);
    setTimeout(() => {
      setSelectedPlan(null);
    }, 4500); // Clear notification after 4.5s
  };

  return (
    <section id="pricing" className="py-section-gap max-w-container-max mx-auto px-margin-mobile md:px-gutter reveal-element opacity-0 translate-y-10 relative">
      
      {/* Toast Alert Dialog for interaction feedback */}
      {selectedPlan && (
        <div className="fixed bottom-6 right-6 z-50 bg-surface-container border-2 border-primary-container p-6 rounded-lg hard-shadow-primary max-w-sm animate-bounce">
          <div className="flex gap-3">
            <span className="material-symbols-outlined text-primary-container text-2xl">check_circle</span>
            <div>
              <h4 className="font-headline-md text-md uppercase text-on-background">EXCELLENT CHOICE!</h4>
              <p className="font-body-md text-sm text-secondary mt-1 leading-relaxed">
                You selected the <strong className="text-primary-container">{selectedPlan}</strong>. Our head coach will contact you within 2 hours to set up your profile and metrics dashboard. Welcome to the elite!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Pricing Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-8">
        <div className="max-w-xl">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-0.5 bg-primary-container"></div>
            <span className="font-label-bold text-label-bold text-primary-container uppercase tracking-widest">Choose Your Package</span>
          </div>
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase mb-4 leading-[1.1] tracking-wider">
            START YOUR BODY GOAL FROM
          </h2>
          <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg uppercase text-primary-container leading-[1.1] tracking-wider">
            CHOOSING OUR PACKAGE
          </h2>
        </div>
        <p className="font-body-md text-body-md text-secondary max-w-sm leading-relaxed">
          Kickstart your transformation journey with a package tailored to your needs. Whether you are aiming to build strength, lose weight, or improve overall wellness, we are ready for you.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {PLANS_DATA.map((plan, idx) => (
          <div 
            key={idx}
            className={`p-10 flex flex-col items-center text-center transition-all duration-300 relative ${
              plan.highlight 
                ? 'border-2 border-primary-container bg-surface-container transform md:-translate-y-4 shadow-[0_20px_40px_rgba(255,87,28,0.15)] z-10' 
                : 'border border-surface-variant bg-surface-container/30 hover:border-on-background'
            }`}
          >
            {/* "Most Popular" ribbon */}
            {plan.highlight && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-container px-6 py-1 font-label-bold text-label-bold text-on-primary-container uppercase tracking-widest text-xs">
                Most Popular
              </div>
            )}

            <h3 className="font-headline-md text-headline-md uppercase mb-2 mt-2">
              {plan.name}
            </h3>
            
            <div className="font-display-xl text-[48px] text-primary-container mb-8 font-bold">
              ${plan.price}
              <span className="text-body-md text-secondary font-label-bold tracking-wider ml-1">/MO</span>
            </div>
            
            <ul className={`space-y-4 mb-12 uppercase text-sm font-label-bold tracking-wide w-full ${
              plan.highlight ? 'text-on-background' : 'text-secondary'
            }`}>
              {plan.features.map((feat, fIdx) => (
                <li 
                  key={fIdx} 
                  className={`flex items-center justify-center gap-2 ${!feat.active ? 'line-through opacity-30' : ''}`}
                >
                  <span className={`material-symbols-outlined text-[18px] ${
                    !feat.active 
                      ? 'text-red-500' 
                      : plan.highlight 
                        ? 'text-primary-container' 
                        : 'text-on-background'
                  }`}>
                    {feat.active ? 'check' : 'close'}
                  </span>
                  {feat.text}
                </li>
              ))}
            </ul>

            <button 
              onClick={() => handleSelectPlan(plan.name)}
              className={`w-full py-4 uppercase font-label-bold text-label-bold tracking-wider transition-all duration-200 ${plan.btnClass}`}
            >
              Select Plan
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
