import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Play, ShieldCheck, Zap, TrendingUp, BarChart3, Activity } from 'lucide-react';

export const Hero: React.FC = () => {
  const [activeMetric, setActiveMetric] = useState(0);
  const metrics = [
    { label: 'Predicted MRR Growth', value: '+34.8%', sub: 'AI Confidence: 99.2%', color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { label: 'Customer Churn Risk', value: '-62.4%', sub: 'Mitigated in real-time', color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    { label: 'Data Ingestion Speed', value: '4.2 TB/s', sub: 'Zero latency streaming', color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveMetric((prev) => (prev + 1) % metrics.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [metrics.length]);

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top pill badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 border border-slate-700/80 shadow-inner backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">CognitivePulse 4.0 Released</span>
            <span className="text-slate-500">|</span>
            <a href="#demo" className="text-xs font-medium text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
              Explore AI Copilot <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white text-center tracking-tight max-w-5xl mx-auto mb-8 leading-[1.1]">
          Predict the future of your business with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-teal-300">Autonomous AI Analytics</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-slate-300 text-center max-w-3xl mx-auto mb-10 leading-relaxed">
          Stop looking backward at static dashboards. Our neural engine streams live telemetry, auto-detects revenue anomalies, and simulates strategic outcomes in milliseconds.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#demo"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:opacity-95 text-white font-semibold text-base shadow-xl shadow-indigo-600/35 transition transform hover:-translate-y-0.5"
          >
            <Zap className="w-5 h-5" />
            Start 14-Day Free Trial
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#demo"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-base transition"
          >
            <Play className="w-4 h-4 text-cyan-400 fill-cyan-400" />
            Watch Live Demo (2 min)
          </a>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 mb-16">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> SOC-2 Type II Certified
          </span>
          <span className="hidden sm:inline text-slate-700">•</span>
          <span className="flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-cyan-400" /> No credit card required
          </span>
          <span className="hidden sm:inline text-slate-700">•</span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-indigo-400" /> 2-minute setup time
          </span>
        </div>

        {/* Interactive AI Preview Dashboard Card */}
        <div className="max-w-5xl mx-auto rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl p-4 sm:p-6 backdrop-blur-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-xs font-mono text-slate-400 bg-slate-950 px-3 py-1 rounded-md border border-slate-800">
                pulse://tenant-enterprise-prod-v2
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 bg-emerald-950/50 border border-emerald-800/50 px-3 py-1 rounded-full">
                <Activity className="w-3.5 h-3.5 animate-pulse" /> Live Neural Stream Active
              </span>
            </div>
          </div>

          {/* Live Metric Cards Carousel Header */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {metrics.map((m, idx) => (
              <div 
                key={idx}
                onClick={() => setActiveMetric(idx)}
                className={`p-4 rounded-xl border transition cursor-pointer ${
                  activeMetric === idx 
                    ? 'bg-slate-800/90 border-cyan-500/50 shadow-lg shadow-cyan-500/10' 
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="text-xs text-slate-400 mb-1 flex items-center justify-between">
                  <span>{m.label}</span>
                  <TrendingUp className={`w-3.5 h-3.5 ${m.color}`} />
                </div>
                <div className={`text-2xl font-bold ${m.color} mb-0.5`}>{m.value}</div>
                <div className="text-[11px] text-slate-400">{m.sub}</div>
              </div>
            ))}
          </div>

          {/* Simulated Chart visual */}
          <div className="bg-slate-950 rounded-xl p-6 border border-slate-800 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-cyan-400" />
                <span className="text-sm font-semibold text-white">Predictive Revenue Trajectory (Next 12 Months)</span>
              </div>
              <span className="text-xs text-indigo-400 font-mono">Model v4.2-ensemble</span>
            </div>

            {/* SVG Wave Chart Simulation */}
            <div className="h-40 w-full flex items-end justify-between gap-1 pt-6">
              {[40, 55, 48, 62, 70, 68, 78, 85, 82, 90, 95, 100].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <div 
                    className={`w-full rounded-t transition-all duration-500 ${
                      i >= 8 
                        ? 'bg-gradient-to-t from-cyan-600 to-indigo-500 shadow-lg shadow-cyan-500/20' 
                        : 'bg-slate-800 group-hover:bg-slate-700'
                    }`}
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-[10px] text-slate-500 font-mono">M{i + 1}</span>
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
</section>
  );
};