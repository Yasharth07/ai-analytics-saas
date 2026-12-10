import React from 'react';
import { Shield, Zap, Globe, Cpu, Award } from 'lucide-react';

export const SocialProof: React.FC = () => {
  const logos = [
    { name: 'Acme Corp', icon: Globe },
    { name: 'Quantum AI', icon: Cpu },
    { name: 'Nexus Global', icon: Zap },
    { name: 'HyperScale', icon: Shield },
    { name: 'Apex Metrics', icon: Award },
  ];

  const stats = [
    { value: '$4.2B+', label: 'Analyzed Data Volume' },
    { value: '99.98%', label: 'Prediction Accuracy' },
    { value: '10x', label: 'Faster Query Resolution' },
    { value: '500+', label: 'Enterprise Customers' },
  ];

  return (
    <section className="py-16 bg-slate-900 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 mb-10">
          Trusted by data-driven engineering & analytics teams worldwide
        </p>

        {/* Logos */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-center mb-16">
          {logos.map((logo, idx) => {
            const Icon = logo.icon;
            return (
              <div 
                key={idx} 
                className="flex items-center justify-center gap-2.5 text-slate-400 hover:text-white transition group py-3"
              >
                <Icon className="w-5 h-5 text-indigo-400 group-hover:scale-110 transition" />
                <span className="font-bold text-lg tracking-tight font-mono">{logo.name}</span>
              </div>
            );
          })}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-slate-950/60 p-6 rounded-2xl border border-slate-800/80 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-slate-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};