import React from 'react';
import { Shield, Award, Zap, CheckCircle2 } from 'lucide-react';

export default function SocialProof() {
  const logos = [
    { name: 'Acme Corp', symbol: '⚡ ACME' },
    { name: 'PulseAI', symbol: '🔮 PULSE' },
    { name: 'Vortex Cloud', symbol: '🌀 VORTEX' },
    { name: 'Nexus Global', symbol: '🌐 NEXUS' },
    { name: 'Quantum Labs', symbol: '⚛️ QUANTUM' },
    { name: 'HyperScale', symbol: '🚀 HYPER' },
  ];

  return (
    <section className="py-16 bg-slate-900/60 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold tracking-wider text-slate-400 uppercase mb-10">
          Trusted by data leaders and forward-thinking engineering teams worldwide
        </p>

        {/* Logo Ticker */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-75">
          {logos.map((logo, index) => (
            <div key={index} className="flex items-center gap-2 text-slate-300 font-mono text-lg font-bold tracking-tight hover:text-white transition cursor-default">
              <span>{logo.symbol}</span>
            </div>
          ))}
        </div>

        {/* Stats metrics row */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto pt-12 border-t border-slate-800/80">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">$2.4B+</div>
            <div className="text-sm text-slate-400">Data points analyzed daily</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">99.99%</div>
            <div className="text-sm text-slate-400">Platform uptime SLA</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">4.8 / 5</div>
            <div className="text-sm text-slate-400">Average G2 user satisfaction</div>
          </div>
        </div>

      </div>
    </section>
  );
}
