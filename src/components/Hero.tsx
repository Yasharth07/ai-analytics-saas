import React from 'react';
import { Sparkles, ArrowRight, Play, ShieldCheck, Zap, TrendingUp, BarChart3 } from 'lucide-react';

interface HeroProps {
  onOpenDemo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDemo }) => {
  return (
    <section className="relative overflow-hidden pt-20 pb-32 bg-slate-950 text-white">
      {/* Glowing background gradient mesh */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-indigo-600/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-pink-600/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-indigo-400 text-xs sm:text-sm font-medium mb-8 shadow-inner">
            <Sparkles className="w-4 h-4 text-pink-400" />
            <span>Introducing NexusAI 3.0 &bull; Natural Language Business Intelligence</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
            Turn complex data into <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              instant AI insights
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Stop wrestling with complex SQL queries and rigid dashboards. Chat with your business data, predict revenue bottlenecks, and automate anomaly detection in real-time.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={onOpenDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-lg shadow-xl shadow-indigo-600/30 transition transform hover:-scale-105"
            >
              <span>Start 14-Day Free Trial</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="#demo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-lg border border-slate-800 transition"
            >
              <Play className="w-5 h-5 text-indigo-400 fill-indigo-400/20" />
              <span>Watch Live Simulator</span>
            </a>
          </div>

          {/* Trust points */}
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
              <TrendingUp className="w-4 h-4 text-indigo-400" />
              <span>No credit card required</span>
            </div>
          </div>
        </div>

        {/* Interactive Preview Dashboard Card */}
        <div className="mt-16 relative max-w-5xl mx-auto rounded-3xl p-2 bg-gradient-to-b from-indigo-500/30 to-slate-800/50 border border-slate-700/50 shadow-2xl">
          <div className="bg-slate-900 rounded-2xl p-4 sm:p-8 overflow-hidden">
            {/* Mock Window Header */}
            <div className="flex items-center justify-between pb-6 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-4 text-xs font-mono text-slate-400">nexus-ai-workspace://prod-analytics</span>
              </div>
              <div className="hidden sm:flex items-center gap-2 bg-slate-800/80 px-3 py-1 rounded-lg text-xs text-indigo-300">
                <BarChart3 className="w-3.5 h-3.5" />
                <span>Live Model v3.4 Active</span>
              </div>
            </div>

            {/* Mock Dashboard Content */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
              <div className="bg-slate-950/60 p-5 rounded-xl border border-slate-800">
                <p className="text-xs text-slate-400 font-medium">Predicted MRR (Q3)</p>
                <div className="flex items-baseline justify-between mt-2">
                  <span className="text-2xl sm:text-3xl font-bold text-white">$1,248,500</span>
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded">+24.8%</span>
                </div>
                <div className="mt-4 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 w-[78%]" />
                </div>
              </div>

              <div className="bg-slate-950/60 p-5 rounded-xl border border-slate-800">
                <p className="text-xs text-slate-400 font-medium">Customer Churn Risk</p>
                <div className="flex items-baseline justify-between mt-2">
                  <span className="text-2xl sm:text-3xl font-bold text-white">1.42%</span>
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded">-0.6%</span>
                </div>
                <div className="mt-4 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-pink-500 to-indigo-500 w-[35%]" />
                </div>
              </div>

              <div className="bg-slate-950/60 p-5 rounded-xl border border-slate-800">
                <p className="text-xs text-slate-400 font-medium">AI Query Latency</p>
                <div className="flex items-baseline justify-between mt-2">
                  <span className="text-2xl sm:text-3xl font-bold text-white">124ms</span>
                  <span className="text-xs font-semibold text-indigo-400 bg-indigo-950/50 px-2 py-0.5 rounded">Optimal</span>
                </div>
                <div className="mt-4 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 w-[90%]" />
                </div>
              </div>
            </div>

            {/* Graph Visual Mock */}
            <div className="mt-6 bg-slate-950/60 p-5 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-slate-200">Revenue Growth & AI Trend Projection</span>
                <span className="text-xs text-indigo-400 font-mono">Updated 2 mins ago</span>
              </div>
              <div className="h-36 sm:h-44 w-full flex items-end justify-between gap-2 pt-6 px-2">
                {[40, 55, 48, 65, 72, 60, 85, 92, 88, 95, 110, 130].map((val, idx) => (
                  <div key={idx} className="w-full flex flex-col items-center gap-2">
                    <div 
                      style={{ height: `${val}%` }}
                      className={`w-full rounded-t-md transition-all duration-500 ${
                        idx >= 9 
                          ? 'bg-gradient-to-t from-pink-600 to-indigo-500 shadow-lg shadow-pink-500/20' 
                          : 'bg-indigo-600/60 hover:bg-indigo-500'
                      }`}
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
</div>
</div>
</div>
</div>
</div>
</section>
  );
};