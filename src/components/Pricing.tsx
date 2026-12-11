import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: 'Starter',
      desc: 'Perfect for fast-growing startups and early analytics teams.',
      monthlyPrice: 49,
      annualPrice: 39,
      features: [
        'Up to 3 team members',
        '10,000 AI queries / month',
        'Snowflake & PostgreSQL connectors',
        'Standard BI dashboards',
        'Email support',
      ],
      popular: false,
    },
    {
      name: 'Pro Analytics',
      desc: 'Ideal for scaling businesses requiring advanced predictive AI models.',
      monthlyPrice: 149,
      annualPrice: 119,
      features: [
        'Up to 15 team members',
        '100,000 AI queries / month',
        '150+ Data Warehouse connectors',
        'Advanced Predictive Modeling',
        'Role-Based Access Control (RBAC)',
        'Priority 24/7 Support',
      ],
      popular: true,
    },
    {
      name: 'Enterprise',
      desc: 'Custom data solutions with dedicated AI instance and security.',
      monthlyPrice: 499,
      annualPrice: 399,
      features: [
        'Unlimited team members',
        'Unlimited AI queries',
        'Dedicated LLM instance',
        'Custom data pipeline development',
        'SOC2 Type II compliance guarantee',
        'Dedicated Customer Success Manager',
      ],
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-28 bg-[#090D16] border-y border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transparent Pricing</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
            Invest in Intelligent Analytics
          </h2>
          <p className="text-slate-400 text-base md:text-lg mb-8">
            Simple, predictable pricing with no hidden fees. Upgrade or cancel anytime.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="inline-flex items-center p-1.5 rounded-xl bg-slate-900 border border-slate-800">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition ${
                !annual ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly billing
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition flex items-center gap-2 ${
                annual ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual billing</span>
              <span className="text-[10px] font-bold bg-emerald-500 text-slate-950 px-2 py-0.5 rounded-full">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-8 flex flex-col justify-between relative transition ${
                plan.popular
                  ? 'bg-slate-900 border-2 border-indigo-500 shadow-2xl shadow-indigo-600/20 scale-105 z-10'
                  : 'bg-slate-900/60 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-violet-500 text-white text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full shadow-lg">
                  Most Popular Choice
                </div>
              )}
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-sm mb-6 min-h-[40px]">{plan.desc}</p>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl md:text-5xl font-extrabold text-white">
                    ${annual ? plan.annualPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-slate-400 text-sm">/ month</span>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    What&apos;s included:
                  </div>
                  {plan.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm text-slate-300">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="#"
                className={`w-full py-3.5 rounded-xl font-semibold text-center text-sm transition block shadow-lg ${
                  plan.popular
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
                    : 'bg-slate-800 hover:bg-slate-700 text-white'
                }`}
              >
                Start 14-Day Free Trial
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
