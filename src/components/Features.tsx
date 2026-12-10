import React from 'react';
import { Cpu, ShieldCheck, Zap, LineChart, Layers, BellRing, Sparkles, ArrowUpRight } from 'lucide-react';

export default function Features() {
  return (
    <section id="features" className="py-24 bg-[#020617] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Next-Generation Intelligence</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
            Engineered for Modern Data Teams
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Everything you need to move from reactive analytics to proactive business growth.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Predictive Modeling */}
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-indigo-500/50 transition duration-300 shadow-xl flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 flex items-center justify-between">
                <span>Predictive AI Modeling</span>
                <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-indigo-400 transition" />
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Anticipate customer churn, seasonal revenue dips, and expansion opportunities weeks before they manifest in your P&L.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-800">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Model Accuracy</span>
                <span className="text-indigo-400 font-bold">99.4%</span>
              </div>
              <div className="mt-2 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="bg-indigo-500 h-full w-[94%]"></div>
              </div>
            </div>
          </div>

          {/* Card 2: Real-time Alerts */}
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-indigo-500/50 transition duration-300 shadow-xl flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 mb-6 group-hover:scale-110 transition">
                <BellRing className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 flex items-center justify-between">
                <span>Instant Slack & Webhook Alerts</span>
                <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-sky-400 transition" />
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Get notified the second an enterprise account exhibits high churn risk or when daily MRR hits a new milestone.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs text-slate-300 font-mono">Real-time webhook active</span>
              </div>
            </div>
          </div>

          {/* Card 3: Autonomous BI Agent */}
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-indigo-500/50 transition duration-300 shadow-xl flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 flex items-center justify-between">
                <span>Autonomous SQL & Reports</span>
                <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 transition" />
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                No data engineer needed. Ask questions in natural English and get executive-ready charts and tables instantly.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-800">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Query Generation</span>
                <span className="text-emerald-400 font-bold">&lt; 1.2s</span>
              </div>
            </div>
          </div>

          {/* Card 4: Enterprise Security (Span 2) */}
          <div className="md:col-span-2 bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-indigo-500/50 transition duration-300 shadow-xl flex flex-col justify-between">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  Bank-Grade Security & Privacy
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed max-w-xl">
                  Your data is encrypted in transit and at rest with AES-256. We are fully SOC-2 Type II certified, GDPR compliant, and never use your private business metrics to train public foundational models.
                </p>
              </div>
              <div className="flex flex-col gap-2.5 bg-slate-950 p-4 rounded-2xl border border-slate-800 w-full md:w-auto">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>SOC-2 Type II Certified</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>GDPR & HIPAA Ready</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Zero Data Retention AI Policy</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 5: Multi-Source Sync */}
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-indigo-500/50 transition duration-300 shadow-xl flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 flex items-center justify-between">
                <span>Unified Data Sync</span>
                <ArrowUpRight className="w-5 h-5 text-slate-500 group-hover:text-amber-400 transition" />
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Connect Snowflake, Postgres, Stripe, HubSpot, and Google Analytics in one unified semantic layer.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-800">
              <span className="text-xs font-mono text-slate-400">100+ One-Click Connectors</span>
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