import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MetricsTicker from './components/MetricsTicker';
import Features from './components/Features';
import LiveDemo from './components/LiveDemo';
import RoiCalculator from './components/RoiCalculator';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <MetricsTicker />
        <Features />
        <LiveDemo />
        <RoiCalculator />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;
