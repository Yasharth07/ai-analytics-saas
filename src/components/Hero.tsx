import React from 'react';
import { Sparkles, ArrowRight, Play, ShieldCheck, Zap, TrendingUp, BarChart2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-gradient-to-b from-[#030712] via-[#090D16] to-[#030712]">
      {/* Glowing background effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 border border-indigo-500/30 text-indigo-300 text-xs md:text-sm font-medium shadow-lg shadow-indigo-950/50">
            <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
            <span>Introducing CognitiveAI v4.0 with Predictive LLMs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-center text-white tracking-tight max-w-5xl mx-auto mb-6 leading-tight">
          Turn Raw Enterprise Data Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-emerald-400">Instant AI Intelligence</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-slate-300 text-center max-w-3xl mx-auto mb-10 leading-relaxed">
          Stop building complex dashboards. Ask questions in plain English and let our autonomous AI agents instantly generate predictive insights, models, and real-time BI reports.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-base shadow-xl shadow-indigo-600/30 transition transform hover:-translate-y-0.5"
          >
            <span>Start 14-Day Free Trial</span>
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#demo"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-semibold text-base transition"
          >
            <Play className="w-4 h-4 text-indigo-400 fill-indigo-400" />
            <span>Watch Interactive Demo</span>
          </a>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-slate-400 text-sm mb-16">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>SOC2 Type II Certified</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-indigo-400" />
            <span>Setup in under 5 minutes</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span>No credit card required</span>
          </div>
        </div>

        {/* Dashboard Preview Graphic */}
        <div className="relative max-w-5xl mx-auto rounded-2xl p-2 bg-gradient-to-b from-indigo-500/20 via-slate-800/40 to-slate-900/80 border border-slate-800/80 shadow-2xl backdrop-blur-xl">
          <div className="rounded-xl bg-slate-950 p-4 md:p-6 border border-slate-800/60 overflow-hidden">
            {/* Top Bar inside Mockup */}
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800/80">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 text-xs text-slate-400 font-mono">cognitive-ai-workspace.io/analytics/live</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Live Data Stream Active
              </div>
            </div>

            {/* Mockup Body Content */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl">
                <div className="text-slate-400 text-xs mb-1">Predicted Q3 Revenue</div>
                <div className="text-2xl font-bold text-white flex items-center justify-between">
                  $4.82M
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">+34.2%</span>
                </div>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl">
                <div className="text-slate-400 text-xs mb-1">Customer Churn Risk</div>
                <div className="text-2xl font-bold text-white flex items-center justify-between">
                  1.4%
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">-0.8%</span>
                </div>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 p-4 rounded-xl">
                <div className="text-slate-400 text-xs mb-1">AI Confidence Score</div>
                <div className="text-2xl font-bold text-white flex items-center justify-between">
                  99.4%
                  <span className="text-xs font-semibold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">Stable</span>
                </div>
              </div>
            </div>

            {/* Large Chart Visual Representation */}
            <div className="bg-slate-900/50 border border-slate-800 p-5 rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-sm font-semibold text-white">Autonomous Revenue Forecast</div>
                  <div className="text-xs text-slate-400">Generated in 0.42 seconds using GPT-4o Analytics Model</div>
                </div>
                <div className="flex gap-2">
                  <span className="text-xs px-2.5 py-1 rounded bg-indigo-600 text-white font-medium">Monthly</span>
                  <span className="text-xs px-2.5 py-1 rounded bg-slate-800 text-slate-400">Quarterly</span>
                </div>
              </div>
              <div className="h-40 flex items-end gap-2 pt-4 border-b border-slate-800/80 pb-2">
                {[35, 42, 58, 51, 64, 78, 85, 82, 94, 110, 125, 142].map((height, i) => (
                  <div key={i} className="flex-1 bg-slate-800/80 hover:bg-indigo-600 rounded-t transition-all duration-300 relative group" style={{ height: `${height}%` }}>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap border border-slate-700">
                      ${height * 34}k
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-slate-400 pt-3">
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
