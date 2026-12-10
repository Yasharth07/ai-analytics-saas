import React from 'react';
import { Cpu, Zap, Database, LineChart, ShieldCheck, Layers, ArrowRight, Lock, RefreshCw } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Cpu,
      title: 'Autonomous SQL Copilot',
      description: 'Stop writing complex joins. Ask questions in plain English and let NexusAI write, optimize, and execute high-performance queries instantly.',
      badge: 'Core AI',
      color: 'from-indigo-500 to-purple-500'
    },
    {
      icon: Database,
      title: '1-Click Warehouse Sync',
      description: 'Connect Snowflake, BigQuery, Redshift, PostgreSQL, and MySQL in under 60 seconds with zero data replication required.',
      badge: 'Integration',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: LineChart,
      title: 'Predictive Revenue Modeling',
      description: 'Forecast churn, LTV, cash flow, and pipeline velocity with machine learning models trained on millions of enterprise data sets.',
      badge: 'Forecasting',
      color: 'from-blue-500 to-indigo-500'
    },
    {
      icon: ShieldCheck,
      title: 'Enterprise Security & Governance',
      description: 'SOC2 Type II certified, GDPR & HIPAA compliant with row-level permissioning and zero AI training on your private data.',
      badge: 'Security',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: Zap,
      title: 'Real-Time Anomaly Detection',
      description: 'Get instant Slack or PagerDuty alerts when key metrics deviate from expected baselines before revenue is impacted.',
      badge: 'Alerts',
      color: 'from-amber-500 to-orange-500'
    },
    {
      icon: Layers,
      title: 'Embeddable Analytics Portals',
      description: 'White-label NexusAI dashboards and natural language query bars directly into your customer-facing SaaS product.',
      badge: 'Developer',
      color: 'from-pink-500 to-rose-500'
    }
  ];

  return (
    <section id="features" className="py-24 bg-[#090D16] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-4">
            <Zap className="w-3.5 h-3.5 text-indigo-400" />
            <span>Unmatched Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Engineered for High-Growth Data Teams
          </h2>
          <p className="text-slate-300 text-lg">
            Everything you need to replace sluggish BI tools with lightning-fast autonomous intelligence.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="group bg-slate-900/60 p-8 rounded-2xl border border-slate-800 hover:border-indigo-500/50 hover:bg-slate-900 transition-all duration-300 flex flex-col justify-between shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${feat.color} p-0.5 shadow-md`}>
                      <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-400 transition">
                    {feat.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {feat.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center text-xs font-semibold text-indigo-400 group-hover:translate-x-1 transition">
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
