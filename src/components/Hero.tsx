import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Zap, TrendingUp, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden bg-slate-950">
      {/* Ambient background glowing orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[300px] bg-violet-600/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-indigo-500/30 text-indigo-300 text-xs sm:text-sm font-medium mb-8 shadow-inner shadow-indigo-500/10">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Introducing Nexus 3.0: Autonomous Predictive Analytics</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>

          {/* Main Hero Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
            Turn Raw Data Into <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 bg-clip-text text-transparent">
              Autonomous Growth
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Stop guessing with your KPIs. Our AI analytics platform continuously scans your data streams, predicts churn before it happens, and uncovers hidden revenue streams instantly.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-xl shadow-indigo-600/30 hover:scale-[1.02] transition"
            >
              <span>Start 14-Day Free Trial</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#demo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold border border-slate-800 transition"
            >
              <Play className="w-4 h-4 text-indigo-400 fill-indigo-400" />
              <span>Watch Interactive Demo</span>
            </a>
          </div>

          {/* Trust bullet points */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-indigo-400" />
              <span>5-minute lightning setup</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-purple-400" />
              <span>SOC-2 & GDPR Certified</span>
            </div>
          </div>

        </div>

        {/* Hero Dashboard Preview Card */}
        <div className="mt-16 relative max-w-5xl mx-auto">
          <div className="absolute -inset-1.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur-xl opacity-30 animate-pulse" />
          <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl">
            {/* Mock Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 text-xs text-slate-400 font-mono">nexus-analytics-v3.0.ai</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> Live AI Stream
                </span>
              </div>
            </div>

            {/* Mock Dashboard Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400 mb-1">Predicted MRR Growth</div>
                <div className="text-2xl font-bold text-white flex items-center gap-2">
                  $148,290 <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">+34.2%</span>
                </div>
              </div>
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400 mb-1">AI Churn Mitigation</div>
                <div className="text-2xl font-bold text-white flex items-center gap-2">
                  99.4% <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">-12.8%</span>
                </div>
              </div>
              <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400 mb-1">Autonomous Insights</div>
                <div className="text-2xl font-bold text-white flex items-center gap-2">
                  1,429 <span className="text-xs font-medium text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded">Ready</span>
                </div>
              </div>
            </div>

            {/* Mock Chart Waveform */}
            <div className="bg-slate-950/90 rounded-xl p-6 border border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-slate-200">Revenue Velocity & Machine Learning Forecast</span>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span> Actual</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span> AI Forecast</span>
                </div>
              </div>
              <div className="h-40 flex items-end justify-between gap-2 pt-6">
                {[35, 42, 48, 45, 58, 65, 60, 72, 85, 82, 94, 110, 125].map((val, idx) => (
                  <div key={idx} className="w-full flex flex-col items-center gap-2 group">
                    <div className="w-full bg-slate-900 rounded-t-md h-32 flex items-end">
                      <div 
                        className={`w-full rounded-t-md transition-all duration-500 ${idx > 9 ? 'bg-gradient-to-t from-emerald-600 to-emerald-400' : 'bg-gradient-to-t from-indigo-600 to-indigo-400'}`}
                        style={{ height: `${val}%` }}
                      />
                    </div>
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