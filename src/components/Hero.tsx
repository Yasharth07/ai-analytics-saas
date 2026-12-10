import React from 'react';
import { Sparkles, ArrowRight, Play, TrendingUp, ShieldCheck, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden bg-gradient-to-b from-[#020617] via-slate-900 to-[#020617]">
      {/* Glowing background light spots */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-indigo-600/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[200px] bg-sky-500/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-8 animate-pulse">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Introducing OmniPulse 3.0 with Predictive AI Analytics</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
            Turn Raw Data Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-sky-300 to-indigo-200">Instant Revenue Growth</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Stop guessing what drives churn and sales. Our autonomous AI business intelligence agent analyzes billions of data points in real-time, predicting outcomes before they happen.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-base shadow-xl shadow-indigo-600/30 hover:shadow-indigo-500/50 transition-all duration-200"
            >
              <span>Start 14-Day Free Trial</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#demo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-base border border-slate-700/80 transition"
            >
              <Play className="w-4 h-4 text-indigo-400 fill-indigo-400" />
              <span>Watch Live Demo</span>
            </a>
          </div>

          {/* Micro trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>SOC-2 Type II Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Setup in under 5 minutes</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-sky-400" />
              <span>No credit card required</span>
            </div>
          </div>

        </div>

        {/* Interactive Hero Dashboard Mockup Preview */}
        <div className="mt-16 relative max-w-5xl mx-auto">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-sky-500 rounded-2xl blur-xl opacity-30 animate-pulse-slow" />
          <div className="relative bg-slate-900/90 rounded-2xl border border-slate-800 p-4 sm:p-6 shadow-2xl backdrop-blur-xl">
            
            {/* Top Bar inside mockup */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-4 text-xs font-mono text-slate-400">omnipulse.ai/workspace/analytics-core</span>
              </div>
              <div className="flex items-center gap-2 text-xs bg-indigo-500/10 text-indigo-300 px-3 py-1 rounded-lg border border-indigo-500/20">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>AI Model: Active (99.8% Accuracy)</span>
              </div>
            </div>

            {/* Mockup Grid Body */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                <p className="text-xs text-slate-400 mb-1">Predicted MRR Growth</p>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-bold text-white">$482,900</span>
                  <span className="text-xs font-semibold text-emerald-400 flex items-center">+28.4%</span>
                </div>
                <div className="mt-3 h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-indigo-500 to-sky-400 h-full w-[78%]"></div>
                </div>
              </div>

              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                <p className="text-xs text-slate-400 mb-1">AI Churn Prevention</p>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-bold text-white">94.2%</span>
                  <span className="text-xs font-semibold text-emerald-400 flex items-center">-4.1% Churn</span>
                </div>
                <div className="mt-3 h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-indigo-500 to-sky-400 h-full w-[94%]"></div>
                </div>
              </div>

              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                <p className="text-xs text-slate-400 mb-1">Automated Insights Generated</p>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-bold text-white">1,429</span>
                  <span className="text-xs font-semibold text-sky-400 flex items-center">Real-time</span>
                </div>
                <div className="mt-3 h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-indigo-500 to-sky-400 h-full w-[88%]"></div>
                </div>
              </div>
            </div>

            {/* Big Mock Graph area */}
            <div className="bg-slate-800/30 p-4 rounded-xl border border-slate-700/40 h-48 flex items-end justify-between gap-2 sm:gap-4 px-6 pt-8">
              {[40, 55, 48, 65, 78, 85, 72, 88, 94, 110, 105, 128].map((val, idx) => (
                <div key={idx} className="w-full bg-slate-700/40 rounded-t-md relative group flex flex-col justify-end h-full">
                  <div 
                    className="w-full bg-gradient-to-t from-indigo-600 to-sky-400 rounded-t-md transition-all duration-500 group-hover:brightness-125"
                    style={{ height: `${(val / 130) * 100}%` }}
                  />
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
</div>
</div>
</div>
</section>
  );
}