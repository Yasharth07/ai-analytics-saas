import React from 'react';
import { Zap, ShieldCheck, Database, Users } from 'lucide-react';

export const Metrics: React.FC = () => {
  const metrics = [
    {
      icon: <Zap className="w-6 h-6 text-indigo-400" />,
      value: "10x",
      label: "Faster Insight Generation",
      description: "Query millions of rows instantly with natural language"
    },
    {
      icon: <Database className="w-6 h-6 text-emerald-400" />,
      value: "99.99%",
      label: "Query Accuracy",
      description: "Verified against existing data warehouses"
    },
    {
      icon: <Users className="w-6 h-6 text-amber-400" />,
      value: "4,500+",
      label: "Data Teams Enabled",
      description: "From fast-growing startups to Fortune 500"
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-violet-400" />,
      value: "$42M+",
      label: "Revenue Optimized",
      description: "Identified by autonomous AI anomaly detectors"
    }
  ];

  return (
    <section className="py-16 bg-slate-900 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((item, index) => (
            <div key={index} className="bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition">
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center mb-4 border border-slate-800">
                  {item.icon}
                </div>
                <div className="text-3xl font-extrabold text-white mb-1 tracking-tight">
                  {item.value}
                </div>
                <div className="text-sm font-semibold text-slate-200 mb-2">
                  {item.label}
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};