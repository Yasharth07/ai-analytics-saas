import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Zap, TrendingUp, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Glowing background gradient elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-indigo-600/30 to-pink-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Announcement Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 shadow-inner backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-pink-500 animate-pulse" />
            <span className="text-xs font-medium text-slate-300">
              Introducing Nexus 3.0 with Predictive AI Copilot
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
          </div>
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
            Turn Raw Data Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-500">Instant Revenue</span> With AI
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Stop wrestling with complex spreadsheets and SQL queries. Ask Nexus anything in plain English and watch autonomous AI forecast trends, churn, and growth.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a 
              href="#demo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-semibold text-base shadow-xl shadow-indigo-600/30 transition transform hover:-translate-y-0.5"
            >
              <Sparkles className="w-5 h-5 text-indigo-200" />
              Explore Live AI Sandbox
            </a>
            <a 
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold text-base border border-slate-700 transition"
            >
              <Play className="w-4 h-4 text-slate-400" />
              Watch 2-Min Demo
            </a>
          </div>

          {/* Feature Tickers */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs md:text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>SOC-2 Type II Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Setup in under 5 minutes</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-400" />
              <span>99.8% Prediction Accuracy</span>
            </div>
          </div>
        </div>

        {/* Hero Dashboard Preview Card */}
        <div className="mt-16 max-w-5xl mx-auto relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-2xl blur-xl opacity-30 animate-pulse" />
          <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl">
            
            {/* Mock Header */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-2 text-xs font-mono text-slate-400">nexus-analytics-workspace.ai/query</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> Live Stream Connected
                </span>
              </div>
            </div>

            {/* Mock Dashboard Body */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/50">
                <div className="text-xs text-slate-400 mb-1">Projected ARR (Q4)</div>
                <div className="text-2xl font-bold text-white flex items-center justify-between">
                  $4,285,920
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">+34.2%</span>
                </div>
                <div className="mt-3 h-10 flex items-end gap-1">
                  {[35, 42, 38, 55, 68, 85, 96].map((h, i) => (
                    <div key={i} style={{ height: `${h}%` }} className="flex-1 bg-indigo-500/60 rounded-t" />
                  ))}
                </div>
              </div>

              <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/50">
                <div className="text-xs text-slate-400 mb-1">Customer Churn Risk</div>
                <div className="text-2xl font-bold text-white flex items-center justify-between">
                  1.42%
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">-0.8%</span>
                </div>
                <div className="mt-3 text-xs text-slate-300 bg-slate-900/50 p-2 rounded border border-slate-700/40">
                  💡 AI flagged 14 high-risk enterprise accounts. Automated retention playbook sent.
                </div>
              </div>

              <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/50">
                <div className="text-xs text-slate-400 mb-1">AI Query Copilot</div>
                <div className="text-xs font-mono text-indigo-300 bg-indigo-950/50 p-2.5 rounded border border-indigo-800/50 mb-2">
                  &quot;Show me top 3 features driving trial conversions this month&quot;
                </div>
                <div className="text-xs text-slate-300">
                  ✨ <strong className="text-white">Insight:</strong> One-click PDF exports &amp; live custom dashboards drove 68% of upgrades.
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
</div>
</section>
  );
}
