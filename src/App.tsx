import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { Features } from './components/Features';
import { InteractiveDemo } from './components/InteractiveDemo';
import { RoiCalculator } from './components/RoiCalculator';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { Faq } from './components/Faq';
import { Cta } from './components/Cta';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#090D16] text-[#F8FAFC] selection:bg-indigo-500 selection:text-white">
      <Navbar />
      <Hero />
      <SocialProof />
      <Features />
      <InteractiveDemo />
      <RoiCalculator />
      <Testimonials />
      <Pricing />
      <Faq />
      <Cta />
      <Footer />
    </div>
  );
}

export default App;
