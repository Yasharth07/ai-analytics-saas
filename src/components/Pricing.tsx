import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';

interface PricingProps {
  onOpenTrial: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ onOpenTrial }) => {
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: "Starter",
      desc: "For fast-growing startups starting their data journey.",
      price: annual ? "$49" : "$59",
      period: "per month",
      features: [
        "Up to 3 team members",
        "1 Data Warehouse connector",
        "100 AI Queries / month",
        "Standard anomaly detection",
        "Community support"
      ],
      highlighted: false,
      badge: "Great for Startups"
    },
    {
      name: "Growth Pro",
      desc: "For scaling teams that need advanced predictive modeling.",
      price: annual ? "$149" : "$179",
      period: "per month",
      features: [
        "Up to 15 team members",
        "Unlimited data warehouse connectors",
        "Unlimited AI Queries & SQL gen",
        "Real-time anomaly alerts (Slack/PagerDuty)",
        "Predictive 12-month forecasting",
        "Priority 24/7 support"
      ],
      highlighted: true,
      badge: "Most Popular"
    },
    {
      name: "Enterprise",
      desc: "For large organizations requiring bespoke security & scale.",
      price: annual ? "$499" : "$549",
      period: "per month",
      features: [
        "Unlimited team members",
        "Custom VPC & On-Premise deployment",
        "Dedicated AI Agent fine-tuning",
        "SOC2 Type II & HIPAA compliance",
        "Dedicated Customer Success Manager",
        "99.99% Uptime SLA"
      ],
      highlighted: false,
      badge: "Custom Security"
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-medium mb-4">
            Flexible Plans
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Transparent, Predictable Pricing
          </h2>
          <p className="text-slate-400 text-base sm:text-lg mb-8">
            Start with our 14-day free trial. No credit card required.
          </p>

          {/* Billing Switch */}
          <div className="inline-flex items-center gap-3 p-1.5 rounded-xl bg-slate-900 border border-slate-800">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                !annual ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5 ${
                annual ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`rounded-2xl p-8 flex flex-col justify-between relative transition ${
                plan.highlighted 
                  ? 'bg-slate-900 border-2 border-indigo-500 shadow-2xl shadow-indigo-600/20 scale-105 z-10' 
                  : 'bg-slate-950 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-bold uppercase tracking-wider shadow-md">
                  {plan.badge}
                </div>
              )}

              <div>
                {!plan.highlighted && (
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    {plan.badge}
                  </div>
                )}
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-xs sm:text-sm mb-6 leading-relaxed">{plan.desc}</p>

                <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-slate-900">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">{plan.price}</span>
                  <span className="text-xs text-slate-400">{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button 
                onClick={onOpenTrial}
                className={`w-full py-3.5 rounded-xl font-semibold text-sm transition shadow-lg ${
                  plan.highlighted 
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30' 
                    : 'bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800'
                }`}
              >
                Start 14-Day Free Trial
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};