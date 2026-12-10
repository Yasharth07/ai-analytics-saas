import React, { useState } from 'react';
import { Check, Sparkles, Zap } from 'lucide-react';

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: 'Starter',
      desc: 'For small teams and growing startups getting started with AI analytics.',
      monthlyPrice: 49,
      annualPrice: 39,
      popular: false,
      features: [
        'Up to 3 team members',
        '1 Million data points / mo',
        'Basic natural language queries',
        'Standard SQL & CSV connectors',
        'Email support'
      ]
    },
    {
      name: 'Growth',
      desc: 'For scaling companies needing advanced predictive modeling & real-time sync.',
      monthlyPrice: 149,
      annualPrice: 119,
      popular: true,
      features: [
        'Up to 15 team members',
        '25 Million data points / mo',
        'Unlimited AI copilot queries',
        'Predictive churn & LTV models',
        'Snowflake & BigQuery sync',
        'Priority 24/7 support'
      ]
    },
    {
      name: 'Enterprise',
      desc: 'For large organizations requiring custom security, SSO, and dedicated support.',
      monthlyPrice: 499,
      annualPrice: 399,
      popular: false,
      features: [
        'Unlimited team members',
        'Unlimited data points',
        'Custom LLM fine-tuning',
        'SOC-2 Compliance & HIPAA',
        'Dedicated Customer Success Manager',
        'Custom SLA'
      ]
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-[#0F172A]/50 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold mb-4 border border-indigo-500/20">
            <Zap className="w-3.5 h-3.5" /> Flexible Plans
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-slate-400 text-lg">
            Start free with our 14-day trial. No credit card required.
          </p>
        </div>

        {/* Monthly / Annual Toggle */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <span className={`text-sm font-medium ${!annual ? 'text-white' : 'text-slate-400'}`}>Monthly</span>
          <button 
            onClick={() => setAnnual(!annual)}
            className="w-14 h-8 rounded-full bg-slate-800 border border-slate-700 p-1 relative transition"
          >
            <div className={`w-6 h-6 rounded-full bg-indigo-600 transition-transform ${annual ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
          <span className={`text-sm font-medium flex items-center gap-1.5 ${annual ? 'text-white' : 'text-slate-400'}`>
            Annual <span className="text-[10px] bg-pink-500/20 text-pink-400 px-2 py-0.5 rounded-full font-bold">Save 20%</span>
          </span>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => {
            const price = annual ? plan.annualPrice : plan.monthlyPrice;
            return (
              <div 
                key={idx}
                className={`relative bg-slate-900 rounded-3xl p-8 border flex flex-col justify-between transition ${
                  plan.popular 
                    ? 'border-indigo-500 shadow-2xl shadow-indigo-500/20 md:-translate-y-2' 
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-pink-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                    Most Popular
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-slate-400 text-xs mb-6 leading-relaxed">{plan.desc}</p>

                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl md:text-5xl font-extrabold text-white">${price}</span>
                    <span className="text-slate-400 text-sm">/ month</span>
                  </div>

                  <div className="space-y-3 mb-8">
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm text-slate-300">
                        <div className="w-5 h-5 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3" />
                        </div>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button className={`w-full py-3.5 rounded-xl font-semibold text-sm transition shadow-lg ${
                  plan.popular
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white shadow-indigo-600/30'
                    : 'bg-slate-800 hover:bg-slate-700 text-white'
                }`}>
                  Start 14-Day Free Trial
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </div>
</section>
  );
}
