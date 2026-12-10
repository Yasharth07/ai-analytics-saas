import React, { useState } from 'react';
import { Brain, Cpu, Lock, Sparkles, Workflow, LineChart, Database, Zap } from 'lucide-react';

export default function Features() {
  const [activeTab, setActiveTab] = useState(0);

  const featuresList = [
    {
      title: 'Natural Language AI Queries',
      description: 'Ask complex business questions in plain English. Nexus translates your prompt into optimized SQL and live visualizations instantly.',
      icon: Brain,
      tag: 'Core AI',
      previewStats: ['Prompt accuracy: 99.4%', 'Latency: < 400ms', 'Supported dialects: 15+']
    },
    {
      title: 'Autonomous Predictive Modeling',
      description: 'Forecast churn, lifetime value, and inventory requirements automatically with machine learning models trained on your historical data.',
      icon: LineChart,
      tag: 'Forecasting',
      previewStats: ['30-day forecast horizon', 'Automated anomaly detection', 'Confidence intervals included']
    },
    {
      title: 'Unified Multi-Source Sync',
      description: 'Connect Snowflake, PostgreSQL, BigQuery, Stripe, HubSpot, and Salesforce with one-click secure connectors in seconds.',
      icon: Database,
      tag: 'Integrations',
      previewStats: ['50+ Native Connectors', 'Real-time webhook sync', 'Zero data duplication']
    },
    {
      title: 'Enterprise Security & Governance',
      description: 'Bank-grade encryption in transit and at rest, role-based access control, and automated compliance auditing for HIPAA & SOC2.',
      icon: Lock,
      tag: 'Security',
      previewStats: ['SOC-2 Type II Certified', 'End-to-end AES-256', 'Granular RBAC controls']
    }
  ];

  return (
    <section id="features" className="py-24 bg-[#0B0F19] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold mb-4 border border-indigo-500/20">
            <Sparkles className="w-3.5 h-3.5" /> Next-Gen Capabilities
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Engineered for Modern Data Teams
          </h2>
          <p className="text-slate-400 text-lg">
            Everything you need to ingest, analyze, and act on your business metrics without writing a single line of code.
          </p>
        </div>

        {/* Feature Tabs / Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Interactive Feature Selectors */}
          <div className="lg:col-span-5 space-y-4">
            {featuresList.map((feature, idx) => {
              const Icon = feature.icon;
              const isActive = activeTab === idx;
              return (
                <div 
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`cursor-pointer p-6 rounded-2xl transition-all duration-300 border ${
                    isActive 
                      ? 'bg-slate-800/90 border-indigo-500 shadow-xl shadow-indigo-500/10' 
                      : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${
                      isActive ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-800 text-slate-400'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                          {feature.tag}
                        </span>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Dynamic Preview Box */}
          <div className="lg:col-span-7">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-3xl blur-xl opacity-20" />
              <div className="relative bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
                
                <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600/20 flex items-center justify-center text-indigo-400 border border-indigo-500/30">
                      {React.createElement(featuresList[activeTab].icon, { className: 'w-5 h-5' })}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">{featuresList[activeTab].title}</h4>
                      <p className="text-xs text-slate-400">Interactive Feature Preview</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
                    Active Module
                  </span>
                </div>

                <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                  {featuresList[activeTab].description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  {featuresList[activeTab].previewStats.map((stat, i) => (
                    <div key={i} className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/50 text-center">
                      <div className="text-xs font-medium text-slate-300">{stat}</div>
                    </div>
                  ))}
                </div>

                <div className="bg-indigo-950/40 p-4 rounded-xl border border-indigo-800/40 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Zap className="w-5 h-5 text-indigo-400" />
                    <span className="text-sm text-slate-200 font-medium">Ready to integrate with your stack</span>
                  </div>
                  <a href="#demo" className="text-xs font-bold text-indigo-400 hover:text-indigo-300">
                    Test in Sandbox &rarr;
                  </a>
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
