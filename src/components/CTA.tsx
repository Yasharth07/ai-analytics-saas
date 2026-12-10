import React from 'react';
import { Sparkles, ArrowRight, Zap, ShieldCheck } from 'lucide-react';

export const CTA: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900 relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 p-8 sm:p-16 rounded-3xl border border-indigo-500/30 shadow-2xl text-center relative overflow-hidden">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-950 border border-indigo-800 text-indigo-300 text-xs font-semibold mb-6">
            <Sparkles className="w-3.5 h-3.5" /> Start Your 14-Day Free Trial
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6 leading-tight">
            Transform your data telemetry into <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Autonomous Intelligence</span>
          </h2>

          <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10">
            Join over 500+ data-driven companies predicting revenue trends and eliminating data bottlenecks in real time.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a
              href="#demo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:opacity-95 text-white font-semibold text-base shadow-xl shadow-indigo-600/35 transition transform hover:-translate-y-0.5"
            >
              <Zap className="w-5 h-5" />
              Get Started Free Now
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-base transition"
            >
              Schedule Enterprise Demo
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> No credit card required
            </span>
            <span>•</span>
            <span>Setup in 2 minutes</span>
            <span>•</span>
            <span>Cancel anytime</span>
          </div>

        </div>
      </div>
    </div>
</section>
  );
};