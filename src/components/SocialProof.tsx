import React from 'react';
import { Shield, Zap, Globe, Award, Users } from 'lucide-react';

export const SocialProof: React.FC = () => {
  const stats = [
    { label: 'Enterprise Data Processed', value: '4.8 PB / day', icon: Globe },
    { label: 'Forecast Accuracy Rate', value: '99.4%', icon: Award },
    { label: 'Active Data Leaders', value: '1,200+', icon: Users },
    { label: 'Query Latency', value: '< 12ms', icon: Zap },
  ];

  const logos = [
    'HyperScale', 'DataVector', 'CloudSync', 'Nexis AI', 'OmniMetrics', 'VeloStack'
  ];

  return (
    <section className="py-16 bg-[#090D16] border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 mb-10">
          Trusted by data engineering teams at category-defining companies
        </p>

        {/* Logos ticker */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60 mb-16">
          {logos.map((logo, idx) => (
            <div key={idx} className="text-xl md:text-2xl font-bold tracking-tighter text-slate-300 font-mono">
              {logo}
            </div>
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <div key={idx} className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-center hover:border-slate-700 transition">
                <div className="w-10 h-10 rounded-xl bg-indigo-950/80 text-indigo-400 flex items-center justify-center mx-auto mb-3 border border-indigo-800/40">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="text-2xl md:text-3xl font-extrabold text-white mb-1">{stat.value}</div>
                <div className="text-xs text-slate-400">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
