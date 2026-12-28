import React from 'react';
import { Cpu, Zap, Database, ShieldCheck } from 'lucide-react';

const stats = [
  {
    icon: Cpu,
    label: 'AI Accuracy Rate',
    value: '99.4%',
    detail: 'Verified against human SQL'
  },
  {
    icon: Zap,
    label: 'Avg Query Latency',
    value: '240ms',
    detail: 'Real-time response'
  },
  {
    icon: Database,
    label: 'Data Processed Daily',
    value: '14.2 TB',
    detail: 'Across 450+ enterprises'
  },
  {
    icon: ShieldCheck,
    label: 'Security Compliance',
    value: 'SOC2 / HIPAA',
    detail: 'End-to-end encryption'
  }
];

export default function MetricsTicker() {
  return (
    <section className="py-12 bg-slate-950 border-y border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800/80 flex items-center gap-4 hover:border-indigo-500/50 transition duration-300 shadow-sm"
              >
                <div className="p-3 rounded-xl bg-indigo-600/10 text-indigo-400 border border-indigo-500/20">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-white tracking-tight">{stat.value}</div>
                  <div className="text-sm font-semibold text-slate-300">{stat.label}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{stat.detail}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
