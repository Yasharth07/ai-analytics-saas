import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';

interface PricingProps {
  onOpenDemo: () => void;
}

export const Pricing: React.FC<PricingProps> = ({ onOpenDemo }) => {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: 'Starter',
      price: isAnnual ? 49 : 59,
      description: 'Ideal for early-stage startups and lean data teams.',
      features: [
        'Up to 3 team members',
        '1 Connected Data Source (Postgres / MySQL)',
        '1,000 AI Queries / month',
        'Basic anomaly detection',
        'Standard email support'
      ],
      popular: false,
      cta: 'Start Free Trial'
    },
    {
      name: 'Growth',
      price: isAnnual ? 149 : 179,
      description: 'For growing companies scaling their analytics workflows.',
      features: [
        'Up to 10 team members',
        '5 Connected Data Sources (Snowflake, BigQuery)',
        '10,000 AI Queries / month',
        'Advanced predictive forecasting',
        'Real-time Slack & Webhook alerts',
        'Priority 24/7 support'
      ],
      popular: true,
      cta: 'Start 14-Day Trial'
    },
    {
      name: 'Enterprise',
      price: isAnnual ? 399 : 449,
      description: 'Maximum security, custom AI models, and dedicated scale.',
      features: [
        'Unlimited team members',
        'Unlimited Data Sources & Custom Connectors',
        'Unlimited AI Queries',
        'Custom fine-tuned LLM agents',
        'Dedicated VPC & SOC-2 compliance package',
        'Dedicated Customer Success Manager'
      ],
      popular: false,
      cta: 'Contact Sales'
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">
            Flexible Pricing
          </h2>
          <p className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
            Simple, transparent plans for every team
          </p>
          <p className="text-slate-400 text-lg">
            Start with our 14-day free trial. No credit card required.
          </p>

          {/* Billing Toggle */}
          <div className="mt-8 inline-flex items-center gap-3 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                !isAnnual ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition flex items-center gap-1.5 ${
                isAnnual ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="text-[10px] bg-pink-500 text-white px-2 py-0.5 rounded-full uppercase font-bold">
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
              className={`relative bg-slate-900 rounded-3xl p-8 border flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? 'border-indigo-500 shadow-2xl shadow-indigo-600/20 ring-2 ring-indigo-500/55 lg:-translate-y-2'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-pink-500 text-white text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Most Popular</span>
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-sm mb-6 min-h-[40px]">{plan.description}</p>

                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white">
                    ${plan.price}
                  </span>
                  <span className="text-slate-400 text-sm">/month</span>
                </div>

                <div className="space-y-3 mb-8">
                  {plan.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-indigo-950 text-indigo-400 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-sm text-slate-300">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={onOpenDemo}
                className={`w-full py-4 rounded-xl font-semibold text-sm transition shadow-lg ${
                  plan.popular
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};