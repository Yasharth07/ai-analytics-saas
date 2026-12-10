import React, { useState } from 'react';
import { Cpu, ShieldAlert, Workflow, Zap, Database, LineChart, Lock, Sliders } from 'lucide-react';

export const Features: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const features = [
    {
      icon: <Cpu className="w-6 h-6 text-indigo-400" />,
      title: "Autonomous Query Engine",
      subtitle: "Natural Language to SQL",
      description: "Type questions in plain English or Slack. CognitiveAI instantly queries Snowflake, BigQuery, Postgres, and Redshift without writing manual joins.",
      highlights: ["Zero SQL required for stakeholders", "Sub-second execution cache", "Auto-optimizes query performance"]
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-rose-400" />,
      title: "Real-Time Anomaly Detection",
      subtitle: "Instant Revenue Leak Alerts",
      description: "Machine learning models continuously monitor every funnel metric. Get alerted on Slack or PagerDuty the moment conversion rates dip or churn spikes.",
      highlights: ["Custom sensitivity thresholds", "Root cause auto-analysis", "Zero false positive tuning"]
    },
    {
      icon: <Workflow className="w-6 h-6 text-emerald-400" />,
      title: "Predictive Forecasting",
      subtitle: "Look Around Corners",
      description: "Accurately forecast MRR, churn risk, and cash flow for the next 12 months using multi-variate time-series neural networks.",
      highlights: ["Scenario planning simulations", "Confidence interval bounds", "Seasonal trend adjustments"]
    },
    {
      icon: <Database className="w-6 h-6 text-amber-400" />,
      title: "Universal Data Stack Connect",
      subtitle: "100+ Prebuilt Connectors",
      description: "Connect Stripe, Salesforce, HubSpot, GitHub, and your data warehouse in two clicks. No complex ETL pipelines needed.",
      highlights: ["Secure OAuth integrations", "Real-time webhook sync", "SOC2 Type II & GDPR compliant"]
    }
  ];

  return (
    <section id="features" className="py-24 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-medium mb-4">
            Enterprise-Grade Capabilities
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Built for Modern High-Growth Teams
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Everything your engineering, product, and finance teams need to turn data silos into unified intelligence.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {features.map((feat, index) => (
            <div 
              key={index}
              className="bg-slate-950 p-8 rounded-2xl border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center border border-slate-800 group-hover:scale-105 transition">
                    {feat.icon}
                  </div>
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
                    Module 0{index + 1}
                  </span>
                </div>

                <div className="text-xs text-indigo-400 font-semibold uppercase tracking-wider mb-1">
                  {feat.subtitle}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  {feat.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {feat.description}
                </p>
              </div>

              <div className="border-t border-slate-900 pt-4">
                <ul className="space-y-2">
                  {feat.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};