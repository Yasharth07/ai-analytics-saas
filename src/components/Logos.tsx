import React from 'react';

export default function Logos() {
  const logos = [
    { name: 'Acme Corp', symbol: '⚡ ACME' },
    { name: 'Quantum AI', symbol: '🔮 QUANTUM' },
    { name: 'HyperScale', symbol: '🚀 HYPERSCALE' },
    { name: 'Nexus Cloud', symbol: '🌐 NEXUS' },
    { name: 'Vortex Data', symbol: '🌀 VORTEX' },
  ];

  return (
    <section className="py-16 bg-slate-950 border-y border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-8">
          Trusted by data-driven leaders at modern tech giants and scale-ups
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-75">
          {logos.map((logo, idx) => (
            <div
              key={idx}
              className="text-slate-400 font-extrabold text-lg tracking-wider hover:text-white transition cursor-default"
            >
              {logo.symbol}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}