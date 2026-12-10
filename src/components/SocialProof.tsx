import React from 'react';
import { Shield, Zap, Users, Globe2, BarChart2 } from 'lucide-react';

export default function SocialProof() {
  const metrics = [
    { label: 'Data Points Processed / Day', value: '10 Billion+', icon: BarChart2 },
    { label: 'Global Enterprise Clients', value: '2,400+', icon: Globe2 },
    { label: 'Average ROI Increase', value: '4.8x', icon: Zap },
    { label: 'User Satisfaction Score', value: '99.4%', icon: Users },
  ];

  const logos = [
    'Acme Corp', 'Starlight Tech', 'Velocity Systems', 'Quantum Metrics', 'Apex Global', 'Hyperion Cloud'
  ];

  return (
    <section className="py-16 bg-[#0F172A]/50 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <p className="text-center text-sm font-semibold uppercase tracking-wider text-slate-400 mb-8">
          Trusted by data-driven leaders at world-class companies
        </p>

        {/* Logos */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6 items-center justify-center mb-16">
          {logos.map((logo, idx) => (
            <div key={idx} className="flex items-center justify-center p-4 bg-slate-900/40 rounded-xl border border-slate-800/60 hover:border-slate-700 transition">
              <span className="text-slate-400 font-bold tracking-tight text-base opacity-75 hover:opacity-100 transition">
                {logo}
              </span>
            </div>
          ))}
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {metrics.map((m, i) => {
            const IconComp = m.icon;
            return (
              <div key={i} className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800 text-center hover:border-indigo-500/50 transition">
                <div className="w-10 h-10 mx-auto mb-3 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                  <IconComp className="w-5 h-5" />
                </div>
                <div className="text-3xl md:text-4xl font-extrabold text-white mb-1">
                  {m.value}
                </div>
                <div className="text-xs text-slate-400 font-medium">
                  {m.label}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
