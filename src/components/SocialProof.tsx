import React from 'react';
import { Shield, Zap, Globe, Cpu, Award } from 'lucide-react';

export default function SocialProof() {
  const clients = [
    { name: 'VortexScale', icon: Zap },
    { name: 'OmniMetrics', icon: Globe },
    { name: 'HyperFlow', icon: Cpu },
    { name: 'ApexData', icon: Shield },
    { name: 'ZenithAI', icon: Award },
  ];

  return (
    <section className="py-16 bg-slate-900/50 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase mb-8">
          Trusted by data leaders and fast-growing unicorns worldwide
        </p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center opacity-75">
          {clients.map((client, idx) => {
            const IconComponent = client.icon;
            return (
              <div key={idx} className="flex items-center gap-2.5 text-slate-300 hover:text-white transition">
                <IconComponent className="w-6 h-6 text-indigo-400" />
                <span className="font-bold text-lg tracking-tight">{client.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}