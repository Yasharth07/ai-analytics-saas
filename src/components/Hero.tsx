import React from 'react';
import { ArrowRight, Sparkles, Play, TrendingUp, ShieldCheck, Zap, BarChart3, Users, DollarSign } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32 bg-slate-955">
      {/* Background glow and grids */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.15),rgba(255,255,255,0))]" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Announcement Badge */}
        <div className="flex justify-center mb-6">
          <a
            href="#demo"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium hover:bg-indigo-500/20 transition"
          >
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Introducing CognitiveAI 3.0 with Predictive Forecasting</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Main Headline */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
            Turn Complex Data Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400">Instant Revenue Insights</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            Stop wrestling with SQL queries and messy dashboards. Ask your enterprise data anything in plain English and let autonomous AI uncover hidden growth levers.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#pricing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-xl shadow-indigo-600/30 transition transform hover:-translate-y-0.5"
          >
            <span>Start 14-Day Free Trial</span>
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#demo"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white font-semibold transition"
          >
            <Play className="w-4 h-4 fill-indigo-400 text-indigo-400" />
            <span>Watch Interactive Demo</span>
          </a>
        </div>

        {/* Trust Badges under CTA */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-400 mb-20">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>SOC2 Type II Certified</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Setup in under 5 minutes</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-indigo-400" />
            <span>No credit card required</span>
          </div>
        </div>

        {/* Interactive Analytics Preview Graphic */}
        <div className="max-w-5xl mx-auto rounded-2xl bg-slate-900 border border-slate-800 p-2 sm:p-4 shadow-2xl shadow-indigo-950/50">
          <div className="rounded-xl bg-slate-950 border border-slate-800/80 overflow-hidden">
            
            {/* Mock Header Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900/50 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-3 text-xs font-mono text-slate-400">workspace://enterprise-q3-forecast</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                AI Synced Live
              </div>
            </div>

            {/* Mock Dashboard Content */}
            <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Stat Card 1 */}
              <div className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-4">
                <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
                  <span>Predicted ARR</span>
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl font-bold text-white mb-1">$14.8M</div>
                <div className="text-xs text-emerald-400 font-medium">+34.2% vs last quarter</div>
              </div>

              {/* Stat Card 2 */}
              <div className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-4">
                <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
                  <span>Customer Retention</span>
                  <Users className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="text-2xl font-bold text-white mb-1">98.4%</div>
                <div className="text-xs text-indigo-400 font-medium">Top 1% industry benchmark</div>
              </div>

              {/* Stat Card 3 */}
              <div className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-4">
                <div className="flex items-center justify-between text-slate-400 text-xs mb-2">
                  <span>Query Velocity</span>
                  <Zap className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl font-bold text-white mb-1">0.14s</div>
                <div className="text-xs text-amber-400 font-medium">Zero latency indexing</div>
              </div>

            </div>

            {/* Graph Visual Area */}
            <div className="px-4 pb-6 sm:px-6">
              <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-sm font-semibold text-white">Revenue Growth & Autonomous Anomaly Detection</h3>
                    <p className="text-xs text-slate-400">AI identified 3 conversion spikes driven by organic social campaigns.</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 text-xs rounded bg-indigo-500/10 text-indigo-300 font-medium">12M Forecast</span>
                    <span className="px-2 py-1 text-xs rounded bg-slate-800 text-slate-400">Actuals</span>
                  </div>
                </div>

                {/* CSS Bar Chart Simulation */}
                <div className="h-36 sm:h-48 flex items-end justify-between gap-2 sm:gap-4 pt-4 border-b border-slate-800">
                  {[
                    { month: 'Jan', h: '40%' },
                    { month: 'Feb', h: '55%' },
                    { month: 'Mar', h: '48%' },
                    { month: 'Apr', h: '70%' },
                    { month: 'May', h: '65%' },
                    { month: 'Jun', h: '85%' },
                    { month: 'Jul', h: '92%' },
                    { month: 'Aug', h: '88%' },
                    { month: 'Sep', h: '95%' },
                    { month: 'Oct', h: '100%', highlight: true },
                  ].map((bar, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                      <div 
                        style={{ height: bar.h }}
                        className={`w-full rounded-t-md transition-all duration-500 group-hover:brightness-125 ${
                          bar.highlight 
                            ? 'bg-gradient-to-t from-indigo-600 to-cyan-400 shadow-lg shadow-indigo-500/30' 
                            : 'bg-indigo-950/80 border border-indigo-800/50'
                        }`}
                      />
                      <span className="text-[10px] text-slate-500 font-mono">{bar.month}</span>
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
