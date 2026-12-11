import React, { useState } from 'react';
import { ArrowRight, Sparkles, TrendingUp, Zap, CheckCircle2, ShieldCheck } from 'lucide-react';

export const Hero: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden bg-gradient-to-b from-[#090D16] via-slate-900 to-[#090D16]">
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-950/80 border border-indigo-800/60 text-indigo-300 text-xs md:text-sm font-semibold mb-8 shadow-lg shadow-indigo-950/50">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <span>Introducing Autonomous AI BI 2.0</span>
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight max-w-5xl mx-auto mb-8 leading-[1.1]">
          Turn Raw Data Into <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-emerald-400 bg-clip-text text-transparent">Autonomous Revenue Growth</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          CognitivePulse connects your data stack in seconds, deploying predictive deep learning models to reveal hidden profit drivers and automate business intelligence.
        </p>

        {/* CTA Form */}
        <div className="max-w-md mx-auto mb-12">
          {submitted ? (
            <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800/80 text-emerald-300 flex items-center justify-center gap-2 font-medium">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Success! Check your inbox for instant access.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your work email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-4 py-3.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 shadow-inner text-sm"
              />
              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 whitespace-nowrap"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
          <div className="flex items-center justify-center gap-6 mt-4 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> SOC2 Type II Certified
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" /> 14-day free trial
            </span>
          </div>
        </div>

        {/* Hero Visual Dashboard Mock */}
        <div className="relative max-w-5xl mx-auto mt-8 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 md:p-6 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-3 text-xs font-mono text-slate-400">cognitivepulse.ai/workspace/live-stream</span>
            </div>
            <div className="flex items-center gap-2 text-xs bg-emerald-950/60 text-emerald-400 px-3 py-1 rounded-full border border-emerald-800/40">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Model Sync: Active</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 text-left">
              <span className="text-xs text-slate-400">Predicted ARR (Q4)</span>
              <div className="text-2xl font-bold text-white mt-1">$14.8M</div>
              <span className="text-xs text-emerald-400 flex items-center gap-1 mt-1 font-medium">
                <TrendingUp className="w-3 h-3" /> +34.2% vs baseline
              </span>
            </div>
            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 text-left">
              <span className="text-xs text-slate-400">Customer Churn Risk</span>
              <div className="text-2xl font-bold text-white mt-1">1.82%</div>
              <span className="text-xs text-emerald-400 flex items-center gap-1 mt-1 font-medium">
                <TrendingUp className="w-3 h-3" /> -4.1% reduction
              </span>
            </div>
            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 text-left">
              <span className="text-xs text-slate-400">AI Confidence Score</span>
              <div className="text-2xl font-bold text-white mt-1">99.4%</div>
              <span className="text-xs text-indigo-400 flex items-center gap-1 mt-1 font-medium">
                <Sparkles className="w-3 h-3" /> Real-time neural weights
              </span>
            </div>
          </div>

          {/* Mock Graph Bars */}
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800/80 h-40 flex items-end justify-between gap-2 md:gap-4 px-6">
            {[40, 55, 48, 68, 75, 70, 85, 92, 88, 95, 100, 115].map((val, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <div
                  className="w-full bg-gradient-to-t from-indigo-600 to-violet-400 rounded-t-lg transition-all duration-500 hover:brightness-125"
                  style={{ height: `${val}%` }}
                />
                <span className="text-[10px] text-slate-500 font-mono">M{idx + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
</div>
</div>
</div>
</div>
</div>
</section>
  );
};
