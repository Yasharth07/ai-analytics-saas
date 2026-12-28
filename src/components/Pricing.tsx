import React, { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: "Starter",
      desc: "For fast-growing startups and early-stage analytics teams.",
      priceMonthly: 79,
      priceAnnual: 63,
      features: [
        "Up to 3 data source connectors",
        "100,000 events / month",
        "Standard AI predictive models",
        "Daily anomaly alerts",
        "Email & community support"
      ],
      popular: false
    },
    {
      name: "Pro AI",
      desc: "For scaling companies needing advanced deep learning insights.",
      priceMonthly: 199,
      priceAnnual: 159,
      features: [
        "Unlimited data source connectors",
        "5,000,000 events / month",
        "Advanced neural churn forecasting",
        "Real-time anomaly radar & webhooks",
        "Custom ML playbook builder",
        "Priority 24/7 Slack support"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      desc: "For large organizations requiring bespoke security and scale.",
      priceMonthly: 499,
      priceAnnual: 399,
      features: [
        "Unlimited events & data ingestion",
        "Dedicated GPU cluster deployment",
        "Custom transformer model training",
        "SOC2 Type II & HIPAA compliance",
        "Dedicated Customer Success Manager",
        "SLA 99.99% uptime guarantee"
      ],
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-900 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-3">Simple, Transparent Pricing</h2>
          <p className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
            Invest in intelligence that pays for itself
          </p>
          <p className="text-slate-400 text-lg">
            Start your 14-day free trial. No credit card required.
          </p>

          {/* Billing Toggle */}
          <div className="mt-8 inline-flex items-center gap-3 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                !isAnnual ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                isAnnual ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              Annual Billing <span className="text-[10px] bg-cyan-400 text-slate-950 font-bold px-1.5 py-0.5 rounded">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`bg-slate-950 p-8 rounded-2xl border flex flex-col justify-between relative transition ${
                plan.popular
                  ? 'border-indigo-500 shadow-2xl shadow-indigo-600/20 md:-translate-y-2'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-indigo-600 text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1 shadow">
                  <Sparkles className="w-3.5 h-3.5" /> Most Popular
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-xs mb-6 min-h-[32px]">{plan.desc}</p>
                
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white">
                    ${isAnnual ? plan.priceAnnual : plan.priceMonthly}
                  </span>
                  <span className="text-slate-400 text-xs">/month {isAnnual && 'billed annually'}</span>
                </div>

                <div className="space-y-3 mb-8 pt-6 border-t border-slate-800">
                  {plan.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="#"
                className={`w-full py-3.5 rounded-xl font-semibold text-sm text-center transition shadow-lg ${
                  plan.popular
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
                    : 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-800'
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