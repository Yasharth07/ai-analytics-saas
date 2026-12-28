import React, { useState } from 'react';
import { Check, Sparkles, ArrowRight } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    description: 'For growing startups and small data teams starting with AI analytics.',
    monthlyPrice: 49,
    annualPrice: 39,
    badge: 'Standard',
    features: [
      'Up to 5 team members',
      'Connect 1 Data Warehouse (Postgres/MySQL)',
      '1,000 AI queries per month',
      'Standard SQL generation & charts',
      'Email & Slack support'
    ],
    popular: false
  },
  {
    name: 'Pro',
    description: 'For scaling companies needing advanced natural language models and multi-warehouse sync.',
    monthlyPrice: 199,
    annualPrice: 159,
    badge: 'Most Popular',
    features: [
      'Up to 25 team members',
      'Connect up to 3 Warehouses (Snowflake, BigQuery, Postgres)',
      'Unlimited AI queries',
      'Autonomous dashboards & automated alerts',
      'Row & column-level security',
      'Priority 24/7 support'
    ],
    popular: true
  },
  {
    name: 'Enterprise',
    description: 'For large organizations with strict security, compliance, and custom LLM requirements.',
    monthlyPrice: 499,
    annualPrice: 399,
    badge: 'Custom Security',
    features: [
      'Unlimited team members',
      'Unlimited data warehouse connections',
      'Dedicated fine-tuned LLM instance',
      'SOC2 Type II compliance & audit logs',
      'On-premise deployment option',
      'Dedicated Customer Success Manager'
    ],
    popular: false
  }
];

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold border border-indigo-500/20 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transparent Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Simple, Predictable Plans for Every Team
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Start your 14-day free trial today. No credit card required. Upgrade or downgrade anytime.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm font-medium ${!isAnnual ? 'text-white' : 'text-slate-400'}`}>Monthly Billing</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="w-14 h-8 rounded-full bg-slate-800 p-1 relative transition"
            >
              <div className={`w-6 h-6 rounded-full bg-indigo-600 transition-transform ${isAnnual ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
            <span className={`text-sm font-medium flex items-center gap-2 ${isAnnual ? 'text-white' : 'text-slate-400'}`}>
              Annual Billing
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => {
            const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
            return (
              <div
                key={idx}
                className={`rounded-3xl p-8 flex flex-col justify-between transition duration-300 relative ${
                  plan.popular
                    ? 'bg-slate-900 border-2 border-indigo-500 shadow-2xl shadow-indigo-600/20 lg:-translate-y-2' 
                    : 'bg-slate-900/60 border border-slate-800 hover:border-slate-700'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-indigo-600 text-white text-xs font-semibold shadow-lg">
                    Most Popular Plan
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                      {plan.badge}
                    </span>
                  </div>

                  <p className="text-sm text-slate-400 mb-6">{plan.description}</p>

                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-4xl sm:text-5xl font-extrabold text-white font-mono">${price}</span>
                    <span className="text-slate-400 text-sm">/ month {isAnnual ? '(billed annually)' : ''}</span>
                  </div>

                  <div className="space-y-4 mb-8 pt-6 border-t border-slate-800">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">What&apos;s included:</span>
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-slate-300">
                        <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href="#sandbox"
                  className={`w-full py-4 rounded-2xl font-semibold text-center flex items-center justify-center gap-2 transition shadow-lg ${
                    plan.popular
                      ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30' 
                      : 'bg-slate-800 hover:bg-slate-700 text-white'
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
    </div>
</section>
  );
}
