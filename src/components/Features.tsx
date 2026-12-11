import React, { useState } from 'react';
import { MessageSquareCode, LineChart, Cpu, Lock, Zap, RefreshCw, ArrowRight, Check } from 'lucide-react';

export default function Features() {
  const [activeTab, setActiveTab] = useState(0);

  const featuresList = [
    {
      title: 'Natural Language BI',
      tagline: 'Talk to your database like a senior data analyst',
      description: 'Skip writing complex SQL joins and python scripts. Type questions like "What caused our churn spike last Tuesday?" and get instant visual answers.',
      icon: MessageSquareCode,
      metrics: '10x Faster Time-to-Insight',
      highlights: [
        'Zero SQL required for non-technical stakeholders',
        'Context-aware memory across multi-turn conversations',
        'Automatic chart and graph type recommendation'
      ]
    },
    {
      title: 'Autonomous Forecasting',
      tagline: 'Predict churn, demand, and cash flow with 98.2% accuracy',
      description: 'Our proprietary transformer models continuously scan your historical metrics to forecast future trends before they impact your bottom line.',
      icon: LineChart,
      metrics: '98.2% Predictive Accuracy',
      highlights: [
        'Automated Monte Carlo simulations',
        'Real-time confidence intervals for all projections',
        'Early warning alerts for metric anomalies'
      ]
    },
    {
      title: 'Enterprise Data Mesh',
      tagline: 'Connect Snowflake, Postgres, BigQuery and REST APIs in seconds',
      description: 'Unified connectors with automated schema mapping. Bring all your siloed data sources into a single blazing-fast vector semantic layer.',
      icon: Cpu,
      metrics: '50+ Native Integrations',
      highlights: [
        'Zero-ETL direct database querying',
        'Auto-updating vector embeddings for unstructured data',
        'Real-time streaming ingestion pipelines'
      ]
    },
    {
      title: 'Bank-Grade Security',
      tagline: 'Your corporate data stays private, encrypted, and compliant',
      description: 'We adhere to the strictest security standards including SOC 2 Type II, HIPAA, GDPR, and end-to-end AES-256 encryption at rest.',
      icon: Lock,
      metrics: 'SOC2 Type II & GDPR Ready',
      highlights: [
        'Role-based access control (RBAC) down to row level',
        'On-premise deployment options for air-gapped networks',
        'Zero data retention policy for AI model training'
      ]
    },
  ];

  return (
    <section id="features" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 uppercase tracking-wider">
            Next-Gen Capabilities
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
            Engineered for Modern Data Teams
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Everything you need to transform passive business metrics into active revenue growth.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto mb-12">
          {featuresList.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeTab === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`flex flex-col items-start p-4 rounded-xl border text-left transition-all ${
                  isActive 
                    ? 'bg-indigo-600/10 border-indigo-500/50 text-white shadow-lg shadow-indigo-500/10' 
                    : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                }`}
              >
                <div className={`p-2.5 rounded-lg mb-3 ${isActive ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-semibold text-sm mb-1 text-white">{item.title}</span>
                <span className="text-xs text-indigo-400 font-mono">{item.metrics}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Detail Card */}
        <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-block px-3 py-1 rounded bg-indigo-500/10 text-indigo-400 text-xs font-semibold mb-3">
                {featuresList[activeTab].metrics}
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                {featuresList[activeTab].title}
              </h3>
              <p className="text-indigo-300 text-sm font-medium mb-4">
                {featuresList[activeTab].tagline}
              </p>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                {featuresList[activeTab].description}
              </p>

              <ul className="space-y-3 mb-6">
                {featuresList[activeTab].highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <div className="p-1 rounded-full bg-emerald-500/10 text-emerald-400 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <a 
                href="#pricing" 
                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300"
              >
                <span>Explore {featuresList[activeTab].title} in action</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Feature Mock Graphic */}
            <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 blur-3xl rounded-full" />
              
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-800">
                <span className="text-xs font-mono text-slate-400">Simulation Engine v3</span>
                <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Active Pipeline</span>
              </div>

              <div className="space-y-4">
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 font-mono">
                  &gt; cognitive-iq run model --target=arr_growth
                </div>
                <div className="p-4 rounded-lg bg-indigo-950/30 border border-indigo-800/40">
                  <div className="text-xs text-indigo-300 font-semibold mb-1">AI Analysis Result:</div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Identified positive correlation between onboarding completion speed and 12-month LTV (+42%). Recommendation: Streamline step 3 of user flow.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-3 bg-slate-900 rounded border border-slate-800 text-center">
                    <div className="text-lg font-bold text-white">99.4%</div>
                    <div className="text-[10px] text-slate-400">Confidence Score</div>
                  </div>
                  <div className="p-3 bg-slate-900 rounded border border-slate-800 text-center">
                    <div className="text-lg font-bold text-emerald-400">+$420K</div>
                    <div className="text-[10px] text-slate-400">Est. Value Impact</div>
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
