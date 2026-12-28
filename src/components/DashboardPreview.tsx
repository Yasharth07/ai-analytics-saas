import React, { useState } from 'react';
import { Activity, BarChart3, AlertTriangle, CheckCircle2, RefreshCw, Cpu, Users, DollarSign } from 'lucide-react';

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState<'overview' | 'predictions' | 'anomalies'>('overview');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  return (
    <section className="py-24 bg-slate-900 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-3">Interactive Simulator</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Experience the CogniPulse Workspace
            </p>
          </div>
          
          {/* Tabs */}
          <div className="mt-6 md:mt-0 flex items-center bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                activeTab === 'overview' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('predictions')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                activeTab === 'predictions' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              AI Predictions
            </button>
            <button
              onClick={() => setActiveTab('anomalies')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                activeTab === 'anomalies' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Anomaly Radar
            </button>
          </div>
        </div>

        {/* Simulator Box */}
        <div className="bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl p-6 sm:p-8 relative">
          
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-rose-500 animate-pulse" />
              <span className="text-sm font-bold text-white">Live Production Environment</span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                v3.8.2
              </span>
            </div>
            <button
              onClick={handleRefresh}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-medium border border-slate-800 transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} /> Sync Now
            </button>
          </div>

          {/* Tab Content 1: Overview */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
                    <span>Monthly Recurring Revenue</span>
                    <DollarSign className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-2xl font-bold text-white">$842,500</div>
                  <div className="text-xs text-emerald-400 mt-2 font-medium">+12.4% vs last month</div>
                </div>
                <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
                    <span>Active AI Agents</span>
                    <Cpu className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div className="text-2xl font-bold text-white">64/64</div>
                  <div className="text-xs text-indigo-400 mt-2 font-medium">100% operational</div>
                </div>
                <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
                    <span>Predicted Churn Rate</span>
                    <Users className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="text-2xl font-bold text-white">1.18%</div>
                  <div className="text-xs text-cyan-400 mt-2 font-medium">-0.4% improvement</div>
                </div>
                <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
                  <div className="flex items-center justify-between text-slate-400 text-xs font-medium mb-2">
                    <span>API Success Rate</span>
                    <Activity className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-2xl font-bold text-white">99.99%</div>
                  <div className="text-xs text-emerald-400 mt-2 font-medium">Zero dropped packets</div>
                </div>
              </div>

              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-base font-bold text-white">Revenue Growth Trajectory</div>
                    <div className="text-xs text-slate-400">Actual vs. AI Predicted Trend</div>
                  </div>
                  <div className="flex items-center gap-4 text-xs font-medium">
                    <span className="flex items-center gap-1.5 text-indigo-400"><div className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> Actual</span>
                    <span className="flex items-center gap-1.5 text-cyan-400"><div className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> AI Forecast</span>
                  </div>
                </div>
                <div className="h-48 flex items-end gap-3 pt-6 border-b border-slate-800">
                  {[30, 45, 42, 60, 75, 70, 88, 95, 110, 125, 135, 150].map((h, i) => (
                    <div key={i} className="flex-1 flex gap-1 items-end h-full">
                      <div style={{ height: `${h * 0.7}%` }} className="w-1/2 bg-indigo-600 rounded-t" />
                      <div style={{ height: `${h * 0.75}%` }} className="w-1/2 bg-cyan-400 rounded-t opacity-80" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab Content 2: Predictions */}
          {activeTab === 'predictions' && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <div>
                    <div className="text-sm font-bold text-white">Q3 Upmarket Expansion Forecast</div>
                    <div className="text-xs text-slate-400">Probability score: 94% based on pipeline velocity</div>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-semibold">+$340K ARR</span>
              </div>
              <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <div>
                    <div className="text-sm font-bold text-white">Enterprise Tier Adoption Surge</div>
                    <div className="text-xs text-slate-400">Probability score: 88% in retail vertical</div>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-semibold">+$180K ARR</span>
              </div>
              <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <div>
                    <div className="text-sm font-bold text-white">Self-Serve Conversion Optimization</div>
                    <div className="text-xs text-slate-400">Recommended pricing adjustment on Pro Tier</div>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 text-xs font-semibold">+14% Lift</span>
              </div>
            </div>
          )}

          {/* Tab Content 3: Anomalies */}
          {activeTab === 'anomalies' && (
            <div className="space-y-4 animate-in fade-in duration-300">
              <div className="p-4 bg-slate-900 rounded-xl border border-rose-500/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-rose-400" />
                  <div>
                    <div className="text-sm font-bold text-white">API Spike Detected in EU-West Cluster</div>
                    <div className="text-xs text-rose-300">Traffic increased by 310% over baseline. Auto-scaled successfully.</div>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-lg bg-rose-500/10 text-rose-400 text-xs font-semibold">Resolved</span>
              </div>
              <div className="p-4 bg-slate-900 rounded-xl border border-amber-500/30 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                  <div>
                    <div className="text-sm font-bold text-white">Unusual Churn Warning in Account #4492</div>
                    <div className="text-xs text-amber-300">Login frequency dropped by 75% in last 14 days. Customer Success alerted.</div>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-lg bg-amber-500/10 text-amber-400 text-xs font-semibold">Pending Review</span>
              </div>
            </div>
          )}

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