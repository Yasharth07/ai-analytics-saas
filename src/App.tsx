import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Metrics } from './components/Metrics';
import { InteractiveDemo } from './components/InteractiveDemo';
import { Features } from './components/Features';
import { RoiCalculator } from './components/RoiCalculator';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { Faq } from './components/Faq';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { X, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';

export function App() {
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  const handleTrialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* Navbar */}
      <Navbar onOpenTrial={() => setTrialModalOpen(true)} />

      {/* Hero */}
      <Hero onOpenTrial={() => setTrialModalOpen(true)} />

      {/* Metrics Strip */}
      <Metrics />

      {/* Interactive Demo Sandbox */}
      <InteractiveDemo />

      {/* Features Grid */}
      <Features />

      {/* ROI Calculator */}
      <RoiCalculator onOpenTrial={() => setTrialModalOpen(true)} />

      {/* Testimonials */}
      <Testimonials />

      {/* Pricing */}
      <Pricing onOpenTrial={() => setTrialModalOpen(true)} />

      {/* FAQ */}
      <Faq />

      {/* Bottom CTA Banner */}
      <CtaBanner onOpenTrial={() => setTrialModalOpen(true)} />

      {/* Footer */}
      <Footer />

      {/* Free Trial Modal Dialog */}
      {trialModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
            <button 
              onClick={() => { setTrialModalOpen(false); setSubmitted(false); setEmailInput(''); }}
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Check your inbox!</h3>
                <p className="text-slate-300 text-sm">
                  We have sent your instant access login link to <span className="font-semibold text-indigo-400">{emailInput}</span>.
                </p>
                <button 
                  onClick={() => { setTrialModalOpen(false); setSubmitted(false); setEmailInput(''); }}
                  className="w-full py-3 rounded-xl bg-indigo-600 text-white font-medium text-sm mt-4"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-medium w-fit mb-4">
                  <Sparkles className="w-3.5 h-3.5" /> 14-Day Free Trial
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Get Started in 60 Seconds</h3>
                <p className="text-slate-400 text-xs sm:text-sm mb-6">
                  No credit card required. Instant connection to your data warehouse.
                </p>

                <form onSubmit={handleTrialSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Work Email Address</label>
                    <input 
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="name@company.com"
                      required
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition"
                  >
                    Start My Free Trial
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

export default App;