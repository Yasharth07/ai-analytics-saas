import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

export const Cta: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-[#090D16] to-slate-950 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-indigo-600/20 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        <div className="bg-gradient-to-br from-indigo-950/90 via-slate-900 to-slate-950 border border-indigo-500/30 p-10 md:p-16 rounded-3xl shadow-2xl relative overflow-hidden">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-900/60 border border-indigo-700/50 text-indigo-300 text-xs font-semibold mb-6">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Start Your 14-Day Free Trial</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
            Ready to Unlock Autonomous AI BI for Your Team?
          </h2>

          <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto mb-10">
            Connect your data warehouse in minutes and experience real-time neural forecasting instantly. No credit card required.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#pricing"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-base transition flex items-center justify-center gap-2 shadow-xl shadow-indigo-600/30"
            >
              Start Free Trial Now
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#demo"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-base transition border border-slate-700"
            >
              Explore Live Demo
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 mt-8 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> SOC2 Type II Compliant
            </span>
            <span>•</span>
            <span>Setup in 3 minutes</span>
            <span>•</span>
            <span>Cancel anytime</span>
          </div>
        </div>
      </div>
    </div>
</section>
  );
};
