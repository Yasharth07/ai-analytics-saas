import React from 'react';
import { ArrowRight, Sparkles, CheckCircle } from 'lucide-react';

interface CtaBannerProps {
  onOpenTrial: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onOpenTrial }) => {
  return (
    <section className="py-20 bg-slate-950 relative overflow-hidden">
      
      {/* Glowing background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-600/20 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-tr from-indigo-950 via-slate-900 to-slate-950 rounded-3xl border border-indigo-500/30 p-8 sm:p-16 text-center shadow-2xl shadow-indigo-950/80">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-medium mb-6">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            Start Your Autonomous Analytics Journey
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
            Ready to Uncover Your Next <span className="bg-gradient-to-r from-indigo-400 to-emerald-400 bg-clip-text text-transparent">$1M Growth Lever</span>?
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-10">
            Join over 4,500 data teams using CognitiveAI to query warehouses instantly and predict churn before it happens.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <button 
              onClick={onOpenTrial}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-base shadow-xl shadow-indigo-600/30 transition transform hover:-translate-y-0.5"
            >
              Start 14-Day Free Trial
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-slate-400 text-xs font-medium">
            <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-400" /> Instant 5-min setup</span>
            <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-400" /> No credit card required</span>
            <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-emerald-400" /> Cancel anytime</span>
          </div>

        </div>
      </div>
    </section>
  );
};