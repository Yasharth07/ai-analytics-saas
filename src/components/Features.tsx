import React, { useState } from 'react';
import { Brain, Cpu, LineChart, ShieldAlert, Sparkles, Zap, CheckCircle2 } from 'lucide-react';

export default function Features() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      title: 'Predictive Churn AI',
      icon: Brain,
      badge: 'ML Powered',
      headline: 'Stop churn before it happens with 94.8% accuracy',
      description: 'Our proprietary recurrent neural networks analyze user behavior patterns, support ticket sentiment, and app engagement frequency to flag at-risk accounts 30 days in advance.',
      metrics: ['94.8% Prediction Accuracy', '3.4x Higher Retention', 'Automated Playbooks'],
      imageColor: 'from-indigo-600/30 to-violet-600/30'
    },
    {
      title: 'Autonomous SQL Gen',
      icon: Cpu,
      badge: 'Natural Language',
      headline: 'Ask complex data questions in plain English',
      description: 'No more waiting on data engineering backlogs. Type questions like &quot;Show me cohort retention by acquisition channel for Q3&quot; and receive instant, publication-ready charts.',
      metrics: ['Sub-second Response', 'Zero SQL Required', 'Export to PDF/CSV'],
      imageColor: 'from-purple-600/30 to-pink-600/30'
    },
    {
      title: 'Real-time Anomaly Ops',
      icon: ShieldAlert,
      badge: 'Instant Alerts',
      headline: 'Instant detection of metric spikes & anomalies',
      description: 'Never get caught off guard by sudden traffic drops or billing discrepancies. Nexus AI monitors billions of data points in real time and alerts your team via Slack or PagerDuty.',
      metrics: ['< 30s Alert Latency', 'Smart Noise Filtering', 'Slack & Teams Sync'],
      imageColor: 'from-blue-600/30 to-cyan-600/30'
    },
    {
      title: 'Unified Data Sync',
      icon: LineChart,
      badge: '100+ Integrations',
      headline: 'Connect your entire tech stack in 1-click',
      description: 'Seamlessly ingest data from Snowflake, BigQuery, PostgreSQL, Stripe, HubSpot, and Mixpanel without writing custom ETL pipelines or maintaining fragile scripts.',
      metrics: ['100+ Native Connectors', 'End-to-End Encryption', 'Automatic Schema Mapping'],
      imageColor: 'from-emerald-600/30 to-teal-600/30'
    }
  ];

  return (
    <section id="features" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Advanced Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Engineered for Modern Data Teams
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Everything you need to transform reactive reporting into proactive, AI-driven business intelligence.
          </p>
        </div>

        {/* Interactive Tabs Nav */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {tabs.map((tab, idx) => {
            const Icon = tab.icon;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                  activeTab === idx
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${tabs[activeTab].imageColor} blur-[100px] rounded-full pointer-events-none`} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <span className="inline-block px-3 py-1 rounded-md bg-indigo-500/10 text-indigo-400 text-xs font-semibold mb-4">
                {tabs[activeTab].badge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                {tabs[activeTab].headline}
              </h3>
              <p className="text-slate-300 text-base leading-relaxed mb-8">
                {tabs[activeTab].description}
              </p>

              <div className="space-y-3 mb-8">
                {tabs[activeTab].metrics.map((metric, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-200 text-sm font-medium">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    <span>{metric}</span>
                  </div>
                ))}
              </div>

              <a
                href="#pricing"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold border border-slate-700 transition"
              >
                <Zap className="w-4 h-4 text-indigo-400" />
                <span>Explore {tabs[activeTab].title}</span>
              </a>
            </div>

            {/* Feature Visual Mockup */}
            <div className="bg-slate-950 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-inner">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-slate-700" />
                  <div className="w-3 h-3 rounded-full bg-slate-700" />
                  <div className="w-3 h-3 rounded-full bg-slate-700" />
                </div>
                <span className="text-xs text-indigo-400 font-mono">Active AI Module: {tabs[activeTab].title}</span>
              </div>

              {/* Simulated interactive card screen */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-xs text-slate-400 mb-1">Query Prompt Executed</div>
                  <div className="text-sm font-mono text-indigo-300">
                    &quot;Analyze user engagement trends for enterprise tier last 90 days&quot;
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-slate-400">Confidence Score</span>
                    <span className="text-xs font-bold text-emerald-400">99.8%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[99.8%] rounded-full animate-pulse" />
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-950/50 to-purple-950/50 border border-indigo-500/30 flex items-center justify-between">
                  <div className="text-xs text-slate-300">
                    <span className="font-bold text-indigo-400">AI Recommendation:</span> 14 accounts flagged for upgrade upsell.
                  </div>
                  <span className="text-xs bg-indigo-600 text-white px-2.5 py-1 rounded font-semibold">Review</span>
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