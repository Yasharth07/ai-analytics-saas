import React, { useState } from 'react';
import { BarChart2, TrendingUp, Users, DollarSign, Activity, RefreshCw } from 'lucide-react';

export const InteractiveDemo: React.FC = () => {
  const [metric, setMetric] = useState<'revenue' | 'users' | 'conversion'>('revenue');
  const [timeframe, setTimeframe] = useState<'q1' | 'q2' | 'q3' | 'q4'>('q4');

  const dataMap = {
    revenue: {
      title: 'Projected Net Revenue',
      value: timeframe === 'q4' ? '$14,820,400' : timeframe === 'q3' ? '$11,200,000' : timeframe === 'q2' ? '$8,900,000' : '$6,400,000',
      change: '+34.2% AI Confidence',
      bars: [45, 60, 52, 70, 85, 80, 95, 100, 110, 125, 135, 148],
    },
    users: {
      title: 'Active Enterprise Users',
      value: timeframe === 'q4' ? '48,290' : timeframe === 'q3' ? '38,100' : timeframe === 'q2' ? '27,400' : '19,200',
      change: '+18.5% MoM Growth',
      bars: [30, 45, 50, 62, 70, 75, 82, 90, 96, 105, 112, 120],
    },
    conversion: {
      title: 'Trial-to-Paid Conversion',
      value: timeframe === 'q4' ? '14.8%' : timeframe === 'q3' ? '12.4%' : timeframe === 'q2' ? '10.1%' : '8.5%',
      change: '+4.3% via AI Nudges',
      bars: [25, 30, 35, 42, 50, 58, 65, 72, 80, 88, 94, 102],
    },
  };

  const current = dataMap[metric];

  return (
    <section id="demo" className="py-28 bg-[#090D16] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-800/50 text-indigo-400 text-xs font-semibold mb-4">
            <Activity className="w-4 h-4" />
            <span>Live Sandbox Preview</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Explore the CognitivePulse Dashboard
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            Test drive our real-time forecasting engine. Switch metrics and timeframes instantly.
          </p>
        </div>

        {/* Interactive Sandbox Container */}
        <div className="max-w-5xl mx-auto rounded-3xl border border-slate-800 bg-slate-950 p-6 md:p-10 shadow-2xl">
          {/* Top Controls Toolbar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-8 border-b border-slate-800">
            {/* Metric Switcher */}
            <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
              <button
                onClick={() => setMetric('revenue')}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition ${
                  metric === 'revenue'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Revenue
              </button>
              <button
                onClick={() => setMetric('users')}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition ${
                  metric === 'users'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Active Users
              </button>
              <button
                onClick={() => setMetric('conversion')}
                className={`px-4 py-2 rounded-lg text-xs font-medium transition ${
                  metric === 'conversion'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Conversion
              </button>
            </div>

            {/* Timeframe Switcher */}
            <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
              {(['q1', 'q2', 'q3', 'q4'] as const).map((q) => (
                <button
                  key={q}
                  onClick={() => setTimeframe(q)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono uppercase transition ${
                    timeframe === q
                      ? 'bg-slate-800 text-white font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Metric Header Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
            <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">{current.title}</span>
              <div className="text-3xl md:text-4xl font-extrabold text-white mt-2 mb-2">{current.value}</div>
              <div className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-semibold bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-900/40">
                <TrendingUp className="w-3.5 h-3.5" /> {current.change}
              </div>
            </div>

            <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">AI Recommendation</span>
                <p className="text-sm text-slate-200 mt-2">
                  &quot;Increasing enterprise tier ad spend by 14% will capture estimated $1.2M in unclaimed Q4 pipeline.&quot;
                </p>
              </div>
              <div className="flex items-center gap-2 mt-4 text-xs text-indigo-400 font-medium">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" /> Model updated 4m ago
              </div>
            </div>
          </div>

          {/* Interactive Chart Graph */}
          <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/80">
            <div className="flex justify-between items-center mb-6">
              <span className="text-sm font-bold text-white">12-Month Historical & Forecast Stream</span>
              <span className="text-xs text-slate-400 font-mono">Confidence Interval: 99.4%</span>
            </div>
            <div className="h-56 flex items-end justify-between gap-2 md:gap-4 px-2">
              {current.bars.map((val, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <div
                    className={`w-full rounded-t-lg transition-all duration-500 hover:brightness-125 ${
                      idx >= 8
                        ? 'bg-gradient-to-t from-emerald-600 to-emerald-400'
                        : 'bg-gradient-to-t from-indigo-600 to-violet-400'
                    }`}
                    style={{ height: `${(val / 150) * 100}%` }}
                  />
                  <span className="text-[10px] text-slate-500 font-mono">M{idx + 1}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center gap-6 mt-6 text-xs text-slate-400">
              <span className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-indigo-600" /> Historical Actuals</span>
              <span className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-emerald-500" /> AI Autonomous Forecast</span>
            </div>
          </div>
        </div>
      </div>
    </div>
</section>
  );
};
