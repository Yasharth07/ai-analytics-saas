import React, { useState } from 'react';
import { Check, Sparkles, ArrowRight } from 'lucide-react';

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: 'Starter',
      description: 'Ideal for early-stage startups and lean data teams.',
      monthlyPrice: 49,
      annualPrice: 39,
      popular: false,
      features: [
        'Up to 3 team members',
        '2 Data source connectors',
        '10,000 AI queries / month',
        'Standard anomaly detection',
        'Email & community support'
      ]
    },
    {
      name: 'Growth',
      description: 'For scaling companies needing advanced forecasting & speed.',
      monthlyPrice: 199,
      annualPrice: 159,
      popular: true,
      features: [
        'Up to 15 team members',
        '10 Data source connectors',
        '100,000 AI queries / month',
        'Predictive churn & revenue forecasting',
        'SOC 2 compliance logs',
        'Dedicated Slack support channel'
      ]
    },
    {
      name: 'Enterprise',
      description: 'Maximum security, custom models, and unlimited scale.',
      monthlyPrice: 599,
      annualPrice: 479,
      popular: false,
      features: [
        'Unlimited team members',
        'Unlimited native connectors',
        'Unlimited AI queries',
        'Custom fine-tuned transformer models',
        'Air-gapped deployment option',
        '24/7 Priority SLA & dedicated CSM'
      ]
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-900/30 border-y border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 uppercase tracking-wider">
            Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
            Invest in Clear, Actionable Data
          </h2>
          <p className="text-slate-400 text-base sm:text-lg mb-8">
            Start your 14-day free trial. No credit card required.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="inline-flex items-center gap-3 p-1.5 rounded-xl bg-slate-900 border border-slate-800">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                !annual ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                annual ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px]">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice;
            return (
              <div 
                key={index}
                className={`rounded-2xl p-8 flex flex-col justify-between transition-all relative ${
                  plan.popular 
                    ? 'bg-slate-900 border-2 border-indigo-500 shadow-2xl shadow-indigo-600/20' 
                    : 'bg-slate-950 border border-slate-800'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-indigo-600 text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-1 shadow-md">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-xs text-slate-400 min-h-[32px] mb-6">{plan.description}</p>

                  <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-slate-800">
                    <span className="text-4xl sm:text-5xl font-extrabold text-white">
                      ${price}
                    </span>
                    <span className="text-xs text-slate-400">/ month {annual ? '(billed annually)' : ''}</span>
                  </div>

                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <div className="p-1 rounded-full bg-indigo-500/10 text-indigo-400 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#pricing"
                  className={`w-full py-3.5 rounded-xl font-semibold text-sm transition flex items-center justify-center gap-2 ${
                    plan.popular
                      ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30'
                      : 'bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white'
                  }`}
                >
                  <span>Start 14-Day Free Trial</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
