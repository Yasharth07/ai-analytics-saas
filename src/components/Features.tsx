import React from 'react';
import { Brain, Zap, LineChart, ShieldCheck, Database, Sliders, ArrowUpRight } from 'lucide-react';

export default function Features() {
  return (
    <section id="features" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-3">Advanced Capabilities</h2>
          <p className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
            Everything you need to predict, optimize, & scale
          </p>
          <p className="text-slate-400 text-lg">
            Built for modern engineering and data science teams who demand speed, accuracy, and enterprise-grade reliability.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Bento Card 1 - Large */}
          <div className="md:col-span-2 bg-slate-900/80 p-8 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden group hover:border-indigo-500/50 transition">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
            <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-6">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Deep Predictive Intelligence</h3>
            <p className="text-slate-300 max-w-xl mb-6">
              Our neural net processes millions of historical customer interaction data points to forecast churn, conversion drops, and market opportunities weeks before they happen.
            </p>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Autonomous Insights Generated</div>
                  <div className="text-xs text-slate-400">1,420 insights delivered this week</div>
                </div>
              </div>
              <span className="text-xs text-indigo-400 font-semibold flex items-center gap-1">
                Explore <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Bento Card 2 */}
          <div className="bg-slate-900/80 p-8 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden group hover:border-cyan-500/50 transition">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6">
              <LineChart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Real-Time Streaming</h3>
            <p className="text-slate-300 text-sm mb-6">
              Stream telemetry from Kafka, Snowflake, or BigQuery with sub-millisecond latency and zero data loss.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 bg-cyan-950/50 p-3 rounded-lg border border-cyan-800/40">
              <span>⚡ Latency: 1.4ms</span>
            </div>
          </div>

          {/* Bento Card 3 */}
          <div className="bg-slate-900/80 p-8 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden group hover:border-indigo-500/50 transition">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Enterprise Governance</h3>
            <p className="text-slate-300 text-sm mb-6">
              Role-based access control, end-to-end encryption at rest, and automated GDPR compliance auditing.
            </p>
            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
              SOC2 & HIPAA Ready
            </span>
          </div>

          {/* Bento Card 4 */}
          <div className="bg-slate-900/80 p-8 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden group hover:border-indigo-500/50 transition">
            <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-6">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">1-Click Connectors</h3>
            <p className="text-slate-300 text-sm mb-6">
              Instantly sync with PostgreSQL, MongoDB, HubSpot, Stripe, Salesforce, and 40+ other data sources.
            </p>
            <div className="flex items-center gap-2">
              {['Postgres', 'Stripe', 'Snowflake'].map((src, i) => (
                <span key={i} className="px-2.5 py-1 rounded bg-slate-950 text-slate-300 text-xs font-mono border border-slate-800">
                  {src}
                </span>
              ))}
            </div>
          </div>

          {/* Bento Card 5 */}
          <div className="bg-slate-900/80 p-8 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden group hover:border-cyan-500/50 transition">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6">
              <Sliders className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Custom ML Playbooks</h3>
            <p className="text-slate-300 text-sm mb-6">
              Build custom Python/SQL scoring logic or deploy pre-trained transformer pipelines with zero friction.
            </p>
            <span className="text-xs text-cyan-400 font-semibold">
              Custom API & Webhooks enabled
            </span>
          </div>

        </div>

      </div>
    </div>
</section>
  );
}