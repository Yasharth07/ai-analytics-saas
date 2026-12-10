import React from 'react';
import { ArrowRight, Play, Sparkles, TrendingUp, Zap, Shield, CheckCircle } from 'lucide-react';

interface HeroProps {
  onOpenTrial: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTrial }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      
      {/* Glowing background blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/15 blur-[140px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Announcement Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs md:text-sm font-medium shadow-inner">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Introducing Autonomous LLM Query Engine v4.2</span>
            <span className="text-indigo-400 font-bold ml-1">→</span>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white text-center tracking-tight max-w-5xl mx-auto leading-[1.1] mb-6">
          Turn Raw Data Into <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-emerald-400 bg-clip-text text-transparent">Autonomous Growth</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-slate-300 text-center max-w-3xl mx-auto mb-10 leading-relaxed">
          CognitiveAI connects seamlessly to your data stack, predicting anomalies, uncovering hidden revenue levers, and writing custom SQL queries instantly. No data science degree required.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button 
            onClick={onOpenTrial}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-base shadow-xl shadow-indigo-600/30 transition transform hover:-translate-y-0.5"
          >
            Start 14-Day Free Trial
            <ArrowRight className="w-5 h-5" />
          </button>
          <a 
            href="#demo"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold text-base border border-slate-800 transition"
          >
            <Play className="w-4 h-4 fill-slate-200" />
            Watch Live Demo
          </a>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-slate-400 text-sm font-medium mb-16">
          <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> No credit card required</span>
          <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> Setup in under 5 minutes</span>
          <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-emerald-400" /> SOC2 Type II Certified</span>
        </div>

        {/* Floating UI Preview Card */}
        <div className="relative max-w-5xl mx-auto rounded-2xl bg-slate-900 border border-slate-800 p-3 sm:p-6 shadow-2xl shadow-indigo-950/50">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              <span className="ml-2 text-xs text-slate-400 font-mono">cognitive-ai-cluster-us-east-1</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs text-indigo-400 font-mono bg-indigo-500/10 px-3 py-1 rounded-md border border-indigo-500/20">
              <Zap className="w-3.5 h-3.5" /> Live AI Query Active (12ms)
            </div>
          </div>

          {/* Simulated Dashboard Inner Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="text-xs text-slate-400 mb-1">Predicted MRR Run Rate</div>
              <div className="text-2xl font-bold text-white flex items-baseline gap-2">
                $1,428,900
                <span className="text-xs text-emerald-400 font-medium flex items-center">
                  <TrendingUp className="w-3 h-3 mr-0.5" /> +28.4%
                </span>
              </div>
              <div className="mt-3 h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full w-4/5"></div>
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="text-xs text-slate-400 mb-1">Autonomous Optimizations</div>
              <div className="text-2xl font-bold text-white flex items-baseline gap-2">
                1,492
                <span className="text-xs text-indigo-400 font-medium">actions taken</span>
              </div>
              <div className="mt-3 text-xs text-slate-400 font-mono">
                Last action: Adjusted SQL index on orders_v2
              </div>
            </div>

            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
              <div className="text-xs text-slate-400 mb-1">Churn Probability Risk</div>
              <div className="text-2xl font-bold text-white flex items-baseline gap-2">
                1.2%
                <span className="text-xs text-emerald-400 font-medium">-0.8% this month</span>
              </div>
              <div className="mt-3 text-xs text-emerald-400 flex items-center gap-1">
                <Shield className="w-3.5 h-3.5" /> 48 accounts auto-saved
              </div>
            </div>
          </div>

          {/* Simulated Chart visual */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 relative h-48 flex items-end justify-between gap-2 sm:gap-4 px-6">
            <div className="absolute top-4 left-4 text-xs font-semibold text-slate-300">
              Revenue Forecast vs Actuals (Next 12 Months Projection)
            </div>
            {/* Bars */}
            {[35, 42, 38, 55, 62, 58, 74, 82, 79, 92, 98, 110].map((val, idx) => (
              <div key={idx} className="w-full flex flex-col items-center gap-2 h-full justify-end">
                <div 
                  className={`w-full rounded-t-md transition-all duration-500 ${
                    idx >= 8 ? 'bg-indigo-500 shadow-lg shadow-indigo-500/30' : 'bg-slate-800'
                  }`}
                  style={{ height: `${val}%` }}
                ></div>
                <span className="text-[10px] text-slate-500 font-mono">M{idx + 1}</span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};