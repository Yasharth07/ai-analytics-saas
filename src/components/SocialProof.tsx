import React from 'react';
import { Shield, Award, Zap, Globe, Users } from 'lucide-react';

export default function SocialProof() {
  const metrics = [
    { value: '99.98%', label: 'Query Accuracy', icon: Shield },
    { value: '$450M+', label: 'Revenue Optimized', icon: Zap },
    { value: '10x', label: 'Faster Than Traditional BI', icon: Award },
    { value: '4,000+', label: 'Enterprise Teams', icon: Users },
  ];

  const logos = [
    'HyperScale', 'DataPulse', 'VentureStack', 'CloudScale', 'OmniFlow', 'NextGen AI'
  ];

  return (
    <section className="py-16 bg-[#090D16] border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-slate-400 mb-8">
          Trusted by data leaders at fast-growing unicorns &amp; Fortune 500 enterprises
        </p>

        {/* Logos */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 items-center justify-center mb-16 opacity-70">
          {logos.map((logo, i) => (
            <div key={i} className="flex items-center justify-center">
              <span className="text-xl font-bold tracking-tight text-slate-300 font-mono hover:text-white transition cursor-default">
                {logo}
              </span>
            </div>
          ))}
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {metrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 text-center hover:border-indigo-500/50 transition">
                <div className="w-10 h-10 mx-auto rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-3xl md:text-4xl font-extrabold text-white mb-1">{item.value}</div>
                <div className="text-sm text-slate-400 font-medium">{item.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
