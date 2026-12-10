import React, { useState } from 'react';
import { Check, Zap, Sparkles } from 'lucide-react';

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: 'Starter',
      description: 'Ideal for early-stage startups and small analytical teams.',
      monthlyPrice: 99,
      annualPrice: 79,
      features: [
        'Up to 5 Team Members',
        '1 Data Warehouse Connection',
        '10,000 Autonomous Queries / mo',
        'Standard SQL Copilot',
        'Email & Community Support',
        '7-Day Data History'
      ],
      popular: false,
      cta: 'Start Free Trial'
    },
    {
      name: 'Growth',
      description: 'For scaling companies needing robust predictive BI and anomaly alerts.',
      monthlyPrice: 299,
      annualPrice: 239,
      features: [
        'Up to 25 Team Members',
        '3 Data Warehouse Connections',
        '100,000 Autonomous Queries / mo',
        'Advanced Predictive Churn & LTV',
        'Real-time Slack & PagerDuty Alerts',
        'Priority 24/7 Support',
        'Unlimited Data History'
      ],
      popular: true,
      cta: 'Start 14-Day Free Trial'
    },
    {
      name: 'Enterprise',
      description: 'For large organizations requiring custom security, SSO, and white-labeling.',
      monthlyPrice: 899,
      annualPrice: 719,
      features: [
        'Unlimited Team Members',
        'Unlimited Data Warehouses',
        'Unlimited Autonomous Queries',
        'Custom LLM Fine-Tuning',
        'SOC2 Type II & HIPAA Compliance',
        'Dedicated Account Manager',
        'Custom Embeddable Dashboards'
      ],
      popular: false,
      cta: 'Contact Sales'
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-[#090D16] via-[#0F172A] to-[#090D16] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-4">
            <Zap className="w-3.5 h-3.5 text-purple-400" />
            <span>Transparent Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Invest in Instant Intelligence
          </h2>
          <p className="text-slate-300 text-lg">
            Choose the right plan for your team. Scale up or downgrade anytime with zero hassle.
          </p>

          {/* Billing Toggle */}
          <div className="mt-8 inline-flex items-center gap-3 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-medium transition ${
                !annual ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-medium transition flex items-center gap-1.5 ${
                annual ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice;
            return (
              <div
                key={idx}
                className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 relative ${
                  plan.popular
                    ? 'bg-gradient-to-b from-indigo-950/80 via-slate-900 to-slate-950 border-2 border-indigo-500 shadow-2xl shadow-indigo-600/20 scale-105 lg:-translate-y-2'
                    : 'bg-slate-950/80 border border-slate-800 hover:border-slate-700'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Most Popular Choice
                  </div>
                )}

                <div>
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{plan.description}</p>
                  </div>

                  <div className="mb-6 pb-6 border-b border-slate-800">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl sm:text-5xl font-extrabold text-white font-mono">
                        ${price}
                      </span>
                      <span className="text-slate-400 text-sm">/ month</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      {annual ? 'Billed annually ($' + price * 12 + '/yr)' : 'Billed monthly'}
                    </p>
                  </div>

                  <div className="space-y-3 mb-8">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">What&apos;s included:</p>
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-slate-300">
                        <div className="w-5 h-5 rounded-full bg-indigo-500/10 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 text-indigo-400" />
                        </div>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href="#pricing"
                  className={`w-full py-4 rounded-xl font-bold text-sm text-center shadow-lg transition block ${
                    plan.popular
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-indigo-600/30'
                      : 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-700'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
