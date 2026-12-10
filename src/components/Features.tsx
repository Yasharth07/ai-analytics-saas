import React, { useState } from 'react';
import { Brain, Cpu, Zap, Search, ShieldAlert, Workflow, ArrowRight, CheckCircle2 } from 'lucide-react';

export const Features: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      title: 'Autonomous Queries',
      icon: Brain,
      heading: 'Ask questions in plain English, get instant SQL & charts',
      description: 'Our conversational LLM is trained on your data warehouse schema. No more waiting on data engineering tickets for routine metric requests.',
      points: [
        'Natural language to optimized SQL in 200ms',
        'Auto-generates optimal visualizations',
        'Context-aware memory across sessions'
      ],
      badge: 'Conversational AI'
    },
    {
      title: 'Predictive Anomalies',
      icon: ShieldAlert,
      heading: 'Catch revenue drops and server spikes before they happen',
      description: 'Unsupervised machine learning models continuously baseline your core KPIs, alerting you instantly to anomalous departures from normal variance.',
      points: [
        'Zero false positive tuning required',
        'Instant webhook & Slack alerting',
        'Root cause attribution breakdown'
      ],
      badge: 'Early Warning'
    },
    {
      title: 'Deep Forecasting',
      icon: Workflow,
      heading: 'Simulate 12-month business outcomes under variable scenarios',
      description: 'Run Monte Carlo simulations across your historical transactional data to forecast cash flow, user retention, and inventory bottlenecks.',
      points: [
        'Scenario what-if modeling',
        'Confidence interval bounds',
        'Automated board deck export'
      ],
      badge: 'Scenario Planning'
    },
  ];

  const current = tabs[activeTab];
  const CurrentIcon = current.icon;

  return (
    <section id="features" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/80 border border-cyan-800 px-3.5 py-1.5 rounded-full">
            Next-Gen Architecture
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-6">
            Engineered for high-velocity analytics teams
          </h2>
          <p className="text-lg text-slate-300">
            Everything you need to transform raw telemetry into automated predictive intelligence.
          </p>
        </div>

        {/* Interactive Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map((tab, idx) => {
            const Icon = tab.icon;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`flex items-center gap-2.5 px-6 py-3 rounded-xl font-medium text-sm transition ${
                  activeTab === idx
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.title}
              </button>
            );
          })}
        </div>

        {/* Tab Content Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-indigo-400 bg-indigo-950/80 border border-indigo-800 px-3 py-1 rounded-md">
              {current.badge}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
              {current.heading}
            </h3>
            <p className="text-slate-300 text-base leading-relaxed">
              {current.description}
            </p>
            <div className="space-y-3 pt-2">
              {current.points.map((pt, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm text-slate-200 font-medium">{pt}</span>
                </div>
              ))}
            </div>
            <div className="pt-4">
              <a 
                href="#demo"
                className="inline-flex items-center gap-2 text-cyan-400 font-semibold hover:text-cyan-300 transition"
              >
                Test this feature in playground <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Visual representation card */}
          <div className="lg:col-span-6 bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-indigo-600/25 text-indigo-400">
                  <CurrentIcon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white">{current.title} Simulation</div>
                  <div className="text-xs text-slate-400">Real-time inference engine</div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-800">
                Ready
              </span>
            </div>

            {/* Simulated UI inside feature box */}
            <div className="space-y-4">
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-300">
                <span className="text-indigo-400">&gt;</span> cognitive-query --model=&quot;enterprise-v4&quot; --stream
                <div className="text-slate-400 mt-2">
                  [INFO] Ingesting 48,290 records... OK.<br />
                  [SUCCESS] Anomaly score: 0.012 (Nominal).<br />
                  [RESULT] Projected growth trajectory verified.
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                  <div className="text-xs text-slate-400 mb-1">Latency</div>
                  <div className="text-xl font-bold text-cyan-400 font-mono">142 ms</div>
                </div>
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                  <div className="text-xs text-slate-400 mb-1">Accuracy Index</div>
                  <div className="text-xl font-bold text-emerald-400 font-mono">99.8%</div>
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