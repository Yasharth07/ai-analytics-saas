import React from 'react';
import { ArrowRight, Play, Sparkles, TrendingUp, ShieldCheck, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Glow background effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-cyan-500/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 border border-indigo-500/30 text-indigo-400 text-xs font-semibold mb-8 shadow-inner shadow-indigo-500/20">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span>Introducing CogniPulse 3.0 Predictive Engine</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight max-w-5xl mx-auto mb-8 leading-[1.1]">
          Predict Future Revenue with <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-teal-400 bg-clip-text text-transparent">Autonomous AI Analytics</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 font-normal leading-relaxed">
          Connect your data warehouse in 1-click. Let our deep learning agents surface revenue leaks, anomaly triggers, and actionable growth levers instantly.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-base shadow-xl shadow-indigo-600/30 transition transform hover:-translate-y-0.5"
          >
            Start 14-Day Free Trial <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#dashboard"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-base border border-slate-800 transition"
          >
            <Play className="w-4 h-4 text-cyan-400 fill-cyan-400" /> Watch Interactive Demo
          </a>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-medium mb-16">
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> SOC-2 Type II Certified</span>
          <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-cyan-400" /> Setup in under 2 minutes</span>
          <span className="flex items-center gap-1.5"><TrendingUp className="w-4 h-4 text-indigo-400" /> 99.4% Predictive Accuracy</span>
        </div>

        {/* SaaS Dashboard Preview Mockup */}
        <div id="dashboard" className="max-w-5xl mx-auto rounded-2xl bg-slate-900/90 border border-slate-800 p-3 sm:p-6 shadow-2xl shadow-indigo-950/50 backdrop-blur">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="ml-4 text-xs font-mono text-slate-400">cognipulse-ai://production-cluster-04</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Live Streaming
              </span>
            </div>
          </div>

          {/* Mockup Dashboard Body */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="text-slate-400 text-xs font-medium">Predicted Q4 Revenue</div>
              <div className="text-2xl font-bold text-white mt-1">$4,289,500</div>
              <div className="flex items-center gap-1 text-emerald-400 text-xs mt-2">
                <TrendingUp className="w-3 h-3" /> +28.4% vs last quarter
              </div>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="text-slate-400 text-xs font-medium">Churn Risk Alert</div>
              <div className="text-2xl font-bold text-white mt-1">14 Accounts</div>
              <div className="flex items-center gap-1 text-amber-400 text-xs mt-2">
                <span>Action recommended by AI agent</span>
              </div>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="text-slate-400 text-xs font-medium">Data Health Score</div>
              <div className="text-2xl font-bold text-white mt-1">99.8%</div>
              <div className="flex items-center gap-1 text-cyan-400 text-xs mt-2">
                <span>All pipelines operational</span>
              </div>
            </div>
          </div>

          {/* Mockup chart visualization bar representation */}
          <div className="mt-6 bg-slate-950 p-6 rounded-xl border border-slate-800">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-semibold text-white">Autonomous Forecast Modeling</span>
              <span className="text-xs text-indigo-400 font-mono">Confidence interval: 95%</span>
            </div>
            <div className="h-32 flex items-end gap-2 sm:gap-4 pt-4">
              {[40, 55, 48, 65, 72, 60, 85, 90, 82, 95, 100, 115].map((val, i) => (
                <div key={i} className="flex-1 bg-slate-900 rounded-t-md relative group flex flex-col justify-end">
                  <div
                    style={{ height: `${val}%` }}
                    className={`w-full rounded-t-md transition-all duration-500 ${
                      i >= 9 ? 'bg-gradient-to-t from-indigo-600 to-cyan-400' : 'bg-slate-800 group-hover:bg-slate-700'
                    }`}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-2">
              <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span>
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