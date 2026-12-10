import React, { useState } from 'react';
import { Check, Sparkles, Zap, Shield } from 'lucide-react';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: 'Starter',
      description: 'Ideal for early-stage startups and lean data teams starting out.',
      monthlyPrice: 49,
      annualPrice: 39,
      popular: false,
      features: [
        'Up to 3 data warehouse integrations',
        '10,000 AI queries per month',
        'Basic predictive churn alerts',
        'Standard Slack notification webhook',
        'Community support'
      ]
    },
    {
      name: 'Professional',
      description: 'For growing companies scaling revenue and requiring advanced ML models.',
      monthlyPrice: 149,
      annualPrice: 119,
      popular: true,
      features: [
        'Unlimited data warehouse integrations',
        '100,000 AI queries per month',
        'Advanced predictive churn AI (94.8% accuracy)',
        'Autonomous SQL natural language generator',
        'Real-time anomaly ops & PagerDuty sync',
        'Dedicated customer success manager'
      ]
    },
    {
      name: 'Enterprise',
      description: 'Custom security, tailored models, and dedicated compute infrastructure.',
      monthlyPrice: 499,
      annualPrice: 399,
      popular: false,
      features: [
        'Everything in Professional',
        'Unlimited AI queries & custom LLM fine-tuning',
        'SOC-2 Type II & HIPAA compliance',
        'Custom data pipeline connectors',
        '99.99% uptime SLA guarantee',
        '24/7 priority phone & slack support'
      ]
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-900/40 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>Transparent Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Simple Plans for Every Stage of Growth
          </h2>
          <p className="text-slate-400 text-base sm:text-lg mb-8">
            All plans include a 14-day free trial. No credit card required to start.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-3 p-1.5 rounded-2xl bg-slate-900 border border-slate-800">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                !isAnnual ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition ${
                isAnnual ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => {
            const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
            return (
              <div
                key={idx}
                className={`bg-slate-900 border rounded-3xl p-8 flex flex-col justify-between relative transition ${
                  plan.popular
                    ? 'border-indigo-500 shadow-2xl shadow-indigo-500/20 scale-105 z-10'
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full shadow">
                    Most Popular
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-slate-400 text-sm mb-6 min-h-[40px]">{plan.description}</p>

                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-4xl sm:text-5xl font-extrabold text-white">${price}</span>
                    <span className="text-slate-400 text-sm">/ month</span>
                  </div>

                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-1" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href="#"
                  className={`w-full py-3.5 rounded-xl font-semibold text-sm text-center transition shadow-lg ${
                    plan.popular
                      ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
                      : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                  }`}
                >
                  Start 14-Day Free Trial
                </a>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}