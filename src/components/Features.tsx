import React from 'react';
import { Brain, Sparkles, LineChart, Shield, Cpu, Zap, ArrowRight, Layers } from 'lucide-react';

export default function Features() {
  return (
    <section id="features" className="py-28 bg-[#030712] relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Next-Gen Analytics Engine</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
            Engineered for High-Velocity Data Teams
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            Combine the power of conversational LLMs with enterprise-grade data warehousing to uncover hidden trends instantly.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 - Large Feature */}
          <div className="md:col-span-2 bg-slate-900/60 border border-slate-800 p-8 rounded-2xl relative overflow-hidden group hover:border-indigo-500/40 transition flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/10 blur-3xl rounded-full pointer-events-none" />
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-6">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Conversational BI & Natural Language Queries</h3>
              <p className="text-slate-400 text-sm md:text-base mb-6 max-w-xl">
                No SQL? No problem. Ask complex questions like &quot;Show me customer churn rate segmented by subscription tier over the last 6 months&quot; and get instant visual charts.
              </p>
            </div>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-indigo-300 flex items-center justify-between">
              <span>&gt; query: &quot;Forecast Q4 customer lifetime value by region&quot;</span>
              <span className="text-emerald-400 flex items-center gap-1"><Zap className="w-3 h-3" /> Done (0.28s)</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl relative overflow-hidden group hover:border-indigo-500/40 transition flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                <LineChart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Predictive Modeling</h3>
              <p className="text-slate-400 text-sm mb-6">
                Autonomous machine learning models predict revenue trends, inventory bottlenecks, and customer behavior with 99.4% accuracy.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Auto-retrains weekly</span>
              <span className="text-emerald-400 font-semibold">Active Model #894</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl relative overflow-hidden group hover:border-indigo-500/40 transition flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center text-violet-400 mb-6">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Enterprise Security & RBAC</h3>
              <p className="text-slate-400 text-sm mb-6">
                End-to-end encryption, SOC2 Type II compliance, and granular Role-Based Access Control ensure your data remains strictly confidential.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-800 flex items-center gap-2 text-xs text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Zero-Retention LLM Policy</span>
            </div>
          </div>

          {/* Card 4 - Large Feature */}
          <div className="md:col-span-2 bg-slate-900/60 border border-slate-800 p-8 rounded-2xl relative overflow-hidden group hover:border-indigo-500/40 transition flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 blur-3xl rounded-full pointer-events-none" />
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Real-Time Data Pipelines & 150+ Connectors</h3>
              <p className="text-slate-400 text-sm md:text-base mb-6 max-w-xl">
                Sync seamlessly with Snowflake, BigQuery, PostgreSQL, Salesforce, Stripe, and custom REST APIs in minutes with zero engineering overhead.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-300">
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-center font-medium">Snowflake</div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-center font-medium">BigQuery</div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-center font-medium">PostgreSQL</div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-center font-medium">Stripe</div>
            </div>
          </div>
        </div>
      </div>
    </div>
</div>
</section>
  );
}
