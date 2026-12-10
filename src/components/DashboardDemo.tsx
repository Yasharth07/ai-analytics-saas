import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, DollarSign, Activity, Filter, RefreshCw, Download } from 'lucide-react';

export default function DashboardDemo() {
  const [timeframe, setTimeframe] = useState<'30d' | '90d' | '12m'>('90d');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  return (
    <section id="demo" className="py-24 bg-slate-900/60 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-4">
            <Activity className="w-3.5 h-3.5" />
            <span>Live Interactive Preview</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Experience the Power of Nexus Interface
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Test drive our interactive analytics dashboard below. Toggle timeframes and refresh real-time metrics instantly.
          </p>
        </div>

        {/* Dashboard Container */}
        <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl max-w-6xl mx-auto">
          
          {/* Top Control Toolbar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h4 className="text-white font-bold text-base">Executive Growth Console</h4>
                <p className="text-xs text-slate-400">Real-time AI telemetry feed connected</p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <div className="bg-slate-900 p-1 rounded-xl border border-slate-800 flex items-center">
                {(['30d', '90d', '12m'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTimeframe(t)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                      timeframe === t
                        ? 'bg-indigo-600 text-white shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {t.toUpperCase()}
                  </button>
                ))}
              </div>

              <button
                onClick={handleRefresh}
                className={`p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition ${isRefreshing ? 'animate-spin' : ''}`}
                title="Refresh metrics"
              >
                <RefreshCw className="w-4 h-4" />
              </button>

              <button className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-medium transition">
                <Download className="w-4 h-4" /> Export
              </button>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-400">Monthly Recurring Revenue</span>
                <DollarSign className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {timeframe === '30d' ? '$124,500' : timeframe === '90d' ? '$389,400' : '$1,420,000'}
              </div>
              <div className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> +18.4% vs previous period
              </div>
            </div>

            <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-400">Active Paying Customers</span>
                <Users className="w-4 h-4 text-indigo-400" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {timeframe === '30d' ? '1,240' : timeframe === '90d' ? '3,890' : '12,450'}
              </div>
              <div className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> +12.1% net additions
              </div>
            </div>

            <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-400">AI Churn Prediction Rate</span>
                <Activity className="w-4 h-4 text-purple-400" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                1.2%
              </div>
              <div className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> -2.4% industry benchmark
              </div>
            </div>

            <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-400">Net Revenue Retention</span>
                <Filter className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                128.4%
              </div>
              <div className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> Top 5% quartile
              </div>
            </div>
          </div>

          {/* Interactive Chart Visual */}
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h5 className="text-white font-semibold text-sm">Revenue & Forecast Projection ({timeframe})</h5>
                <p className="text-xs text-slate-400">Generated autonomously by Nexus Neural Net v3.2</p>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-3 h-3 rounded-full bg-indigo-500" /> Historical
                </div>
                <div className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-3 h-3 rounded-full bg-emerald-400" /> AI Predicted
                </div>
              </div>
            </div>

            {/* Bar chart simulation */}
            <div className="h-56 flex items-end justify-between gap-3 pt-8">
              {[40, 55, 48, 62, 70, 68, 82, 90, 88, 95, 110, 128].map((val, i) => (
                <div key={i} className="w-full flex flex-col items-center gap-2 group">
                  <div className="w-full bg-slate-950 rounded-t-lg h-48 flex items-end p-1">
                    <div
                      className={`w-full rounded-t-md transition-all duration-500 ${
                        i > 8
                          ? 'bg-gradient-to-t from-emerald-600 to-emerald-400'
                          : 'bg-gradient-to-t from-indigo-600 to-indigo-400'
                      }`}
                      style={{ height: `${val}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">M{i + 1}</span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </div>
</section>
  );
}