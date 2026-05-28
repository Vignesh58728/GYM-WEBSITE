import { useEffect } from 'react';
import Navbar from './components/ui/Navbar';
import Hero from './components/ui/Hero';
import Programs from './components/ui/Programs';
import Mission from './components/ui/Mission';
import Schedule from './components/ui/Schedule';
import TrainersStats from './components/ui/TrainersStats';
import Pricing from './components/ui/Pricing';
import Footer from './components/ui/Footer';


function App() {
  useEffect(() => {
    // Set up standard high-performance IntersectionObserver for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10');
          }
        });
      },
      { threshold: 0.08 }
    );

    // Track all sections/components with the reveal-element class
    const revealSections = document.querySelectorAll('.reveal-element');
    revealSections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      revealSections.forEach((section) => {
        observer.unobserve(section);
      });
    };
  }, []);

  return (
    <>

      {/* Header and Core Section Layout Layers */}
      <div className="relative z-10 w-full flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow w-full">
          <Hero />
          <Programs />
          <Mission />
          <Schedule />
          <TrainersStats />
          <Pricing />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;

