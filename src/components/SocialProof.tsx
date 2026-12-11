import React from 'react';
import { TrendingUp, Users, Zap, Globe } from 'lucide-react';

export default function SocialProof() {
  const metrics = [
    { label: 'Data Points Processed / Sec', value: '1.2 Billion+', icon: Zap, color: 'text-amber-400' },
    { label: 'Global Enterprise Clients', value: '2,500+', icon: Users, color: 'text-indigo-400' },
    { label: 'Average Query Response Time', value: '< 0.5s', icon: TrendingUp, color: 'text-emerald-400' },
    { label: 'Data Sources Supported', value: '150+', icon: Globe, color: 'text-violet-400' },
  ];

  const logos = [
    'Acme Corp', 'Quantum AI', 'Apex Global', 'Nexus Systems', 'HyperScale', 'Stellar Cloud'
  ];

  return (
    <section className="py-20 bg-[#030712] border-y border-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs md:text-sm font-semibold tracking-wider text-slate-400 uppercase mb-10">
          TRUSTED BY LEADING DATA TEAMS AT WORLD-CLASS COMPANIES
        </p>

        {/* Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6 items-center justify-center mb-20">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="h-12 bg-slate-900/60 border border-slate-800/80 rounded-xl flex items-center justify-center text-slate-400 font-bold tracking-wider hover:border-indigo-500/50 hover:text-white transition group"
            >
              <span className="group-hover:scale-105 transition duration-300">{logo}</span>
            </div>
          ))}
        </div>

        {/* Key Metrics Counter Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <div
                key={idx}
                className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl relative overflow-hidden group hover:border-indigo-500/40 transition"
              >
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition">
                  <Icon className={`w-12 h-12 ${metric.color}`} />
                </div>
                <div className={`w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center mb-4 ${metric.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-3xl font-extrabold text-white tracking-tight mb-1">{metric.value}</div>
                <div className="text-sm text-slate-400 font-medium">{metric.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
