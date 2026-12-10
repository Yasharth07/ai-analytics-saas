import React from 'react';
import { Shield, Zap, Globe, Cpu } from 'lucide-react';

export const SocialProof: React.FC = () => {
  const logos = [
    { name: 'Acme Corp', icon: Globe },
    { name: 'Quantum AI', icon: Cpu },
    { name: 'Vertex Labs', icon: Zap },
    { name: 'HyperScale', icon: Shield },
    { name: 'DataStream', icon: Globe },
  ];

  const metrics = [
    { label: 'Data Points Processed', value: '10B+' },
    { label: 'Query Speed Improvement', value: '45x' },
    { label: 'Enterprise Customers', value: '2,500+' },
    { label: 'Uptime Guarantee', value: '99.99%' },
  ];

  return (
    <section className="py-20 bg-slate-900 border-t border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest mb-10">
          Trusted by data-driven engineering & analytics teams worldwide
        </p>

        {/* Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-center mb-20">
          {logos.map((logo, index) => {
            const IconComponent = logo.icon;
            return (
              <div 
                key={index}
                className="flex items-center justify-center gap-3 p-4 rounded-xl bg-slate-950/50 border border-slate-800/80 text-slate-300 hover:text-white hover:border-indigo-500/50 transition duration-300"
              >
                <IconComponent className="w-5 h-5 text-indigo-400" />
                <span className="font-bold tracking-tight text-base">{logo.name}</span>
              </div>
            );
          })}
        </div>

        {/* Metrics Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <div 
              key={index}
              className="bg-slate-950/60 p-6 rounded-2xl border border-slate-800 text-center"
            >
              <div className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent mb-2">
                {metric.value}
              </div>
              <div className="text-sm text-slate-400 font-medium">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};