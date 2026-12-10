import React, { useState } from 'react';
import { Check, Sparkles, Zap, ArrowRight } from 'lucide-react';

export const Pricing: React.FC = () => {
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: 'Starter AI',
      description: 'Ideal for fast-growing startups and lean analytics teams.',
      priceMonthly: 49,
      priceAnnual: 39,
      features: [
        'Up to 3 team members',
        '100k automated queries /mo',
        'Standard LLM query copilot',
        'Daily anomaly alerts',
        'Email & Slack support'
      ],
      popular: false,
      cta: 'Start Free Trial'
    },
    {
      name: 'Growth Scale',
      description: 'For data-driven companies scaling telemetry and predictive pipelines.',
      priceMonthly: 199,
      priceAnnual: 159,
      features: [
        'Up to 15 team members',
        '2M automated queries /mo',
        'Advanced predictive simulation',
        'Real-time webhook & anomaly detection',
        'Snowflake & BigQuery native sync',
        'Priority 24/7 support'
      ],
      popular: true,
      cta: 'Start 14-Day Free Trial'
    },
    {
      name: 'Enterprise Neural',
      description: 'Custom security, dedicated GPU clusters, and custom ML models.',
      priceMonthly: 599,
      priceAnnual: 479,
      features: [
        'Unlimited team members',
        'Unlimited queries & streaming',
        'Custom fine-tuned LLM models',
        'Dedicated VPC & SOC-2 compliance',
        'Custom data warehouse connectors',
        'Dedicated Customer Success Manager'
      ],
      popular: false,
      cta: 'Contact Sales'
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-900 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/80 border border-cyan-800 px-3.5 py-1.5 rounded-full">
            Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-6">
            Simple plans for every stage of growth
          </h2>
          <p className="text-lg text-slate-300 mb-8">
            All plans include a 14-day free trial. No credit card required.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-3 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition ${
                !annual ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-xl text-sm font-medium transition flex items-center gap-1.5 ${
                annual ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Annual Billing
              <span className="text-[10px] bg-cyan-400 text-slate-950 px-2 py-0.5 rounded-full font-bold">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => {
            const price = annual ? plan.priceAnnual : plan.priceMonthly;
            return (
              <div 
                key={idx}
                className={`rounded-3xl p-8 flex flex-col justify-between relative transition ${
                  plan.popular 
                    ? 'bg-slate-950 border-2 border-indigo-500 shadow-2xl shadow-indigo-500/10' 
                    : 'bg-slate-950/60 border border-slate-800 hover:border-slate-700'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Most Popular
                  </div>
                )}

                <div>
                  <div className="text-xl font-bold text-white mb-2">{plan.name}</div>
                  <p className="text-slate-400 text-sm mb-6 min-h-[40px]">{plan.description}</p>

                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-4xl sm:text-5xl font-extrabold text-white font-mono">
                      ${price}
                    </span>
                    <span className="text-slate-400 text-sm">/ month {annual && 'billed annually'}</span>
                  </div>

                  <div className="space-y-3.5 mb-8 pt-6 border-t border-slate-800">
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-cyan-500/10 text-cyan-400 flex items-center justify-center flex-shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-sm text-slate-300 font-medium">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href="#demo"
                  className={`w-full py-4 rounded-xl font-semibold text-center flex items-center justify-center gap-2 transition ${
                    plan.popular
                      ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 hover:opacity-95 text-white shadow-lg shadow-indigo-600/30'
                      : 'bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};