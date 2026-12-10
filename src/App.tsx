import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import InteractiveDemo from './components/InteractiveDemo';
import Features from './components/Features';
import ROICalculator from './components/ROICalculator';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC] font-sans selection:bg-indigo-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <InteractiveDemo />
        <Features />
        <ROICalculator />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
