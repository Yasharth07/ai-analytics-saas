import React from 'react';
import { Cpu, Zap, LineChart, ShieldCheck, Database, Bot, ArrowUpRight } from 'lucide-react';

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-28 bg-[#090D16] relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-800/50 text-indigo-400 text-xs font-semibold mb-4">
            <Cpu className="w-4 h-4" />
            <span>Next-Gen Architecture</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Engineered for Extreme Speed & Deep AI Insights
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            Everything your data team needs to replace brittle SQL pipelines with autonomous neural analytics.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Predictive Modeling */}
          <div className="md:col-span-2 bg-gradient-to-br from-slate-900 to-slate-950 p-8 rounded-3xl border border-slate-800 relative overflow-hidden flex flex-col justify-between group hover:border-indigo-500/50 transition">
            <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center mb-6 border border-indigo-500/30">
                <LineChart className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Autonomous Predictive Modeling</h3>
              <p className="text-slate-400 max-w-xl text-sm leading-relaxed">
                Stop waiting on data science backlogs. CognitivePulse automatically trains deep neural networks on your warehouse tables, continuously forecasting revenue, churn, and inventory requirements.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-indigo-300 font-mono">Auto-ARIMA</span>
                <span className="px-2.5 py-1 rounded-md bg-slate-800 text-indigo-300 font-mono">Transformer LLM</span>
              </div>
              <span className="text-indigo-400 text-sm font-semibold flex items-center gap-1 group-hover:translate-x-1 transition">
                Learn more <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Card 2: Real-time Streaming */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-8 rounded-3xl border border-slate-800 relative overflow-hidden flex flex-col justify-between group hover:border-indigo-500/50 transition">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center mb-6 border border-emerald-500/30">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Sub-Second Streaming</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Process millions of events per second with in-memory columnar indexing. Real-time anomaly alerts sent straight to Slack or PagerDuty.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-800/80">
              <div className="w-full bg-slate-800/80 rounded-full h-2 overflow-hidden">
                <div className="bg-emerald-400 h-full w-[94%] rounded-full" />
              </div>
              <div className="flex justify-between items-center mt-2 text-[11px] text-slate-400">
                <span>Stream Health</span>
                <span className="text-emerald-400 font-bold">99.999% uptime</span>
              </div>
            </div>
          </div>

          {/* Card 3: Natural Language BI */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-8 rounded-3xl border border-slate-800 relative overflow-hidden flex flex-col justify-between group hover:border-indigo-500/50 transition">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-violet-600/20 text-violet-400 flex items-center justify-center mb-6 border border-violet-500/30">
                <Bot className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Natural Language Queries</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Ask complex business questions in plain English. &quot;What caused the spike in EMEA churn last Tuesday?&quot; and get instant visual answers.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-800/80 text-xs font-mono text-violet-300 bg-violet-950/40 p-3 rounded-xl border border-violet-900/30">
              &gt; Query: Show top 5 LTV segments in Q3
            </div>
          </div>

          {/* Card 4: Enterprise Security */}
          <div className="md:col-span-2 bg-gradient-to-br from-slate-900 to-slate-950 p-8 rounded-3xl border border-slate-800 relative overflow-hidden flex flex-col justify-between group hover:border-indigo-500/50 transition">
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center mb-6 border border-blue-500/30">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Bank-Grade Data Governance</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  End-to-end encryption with zero data retention for AI training. SOC2 Type II, HIPAA, and GDPR compliant out of the box with granular role-based access control (RBAC).
                </p>
              </div>
              <div className="space-y-3">
                <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-300 font-medium">AES-256 Encryption at Rest</span>
                  <span className="text-emerald-400 font-bold">Verified</span>
                </div>
                <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-300 font-medium">Zero-Data Retention Policy</span>
                  <span className="text-emerald-400 font-bold">Active</span>
                </div>
                <div className="bg-slate-900/90 p-3.5 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-300 font-medium">Column-Level Masking</span>
                  <span className="text-emerald-400 font-bold">Enabled</span>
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
};
