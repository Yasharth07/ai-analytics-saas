import React, { useState } from 'react';
import { Check, Sparkles, ArrowRight } from 'lucide-react';

export const Pricing: React.FC = () => {
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: "Starter",
      desc: "Perfect for growing startups and early-stage analytics teams.",
      price: annual ? 49 : 59,
      features: [
        "Up to 5 team members",
        "10M rows synced / month",
        "Standard forecasting models",
        "Email & Slack alerts",
        "Community support",
      ],
      highlight: false,
    },
    {
      name: "Growth AI",
      desc: "For scaling companies needing advanced predictive modeling & real-time streaming.",
      price: annual ? 149 : 179,
      features: [
        "Up to 25 team members",
        "100M rows synced / month",
        "Advanced deep learning ARIMA & LLM queries",
        "Sub-second real-time streams",
        "Dedicated Slack channel & support",
        "SOC2 compliance package",
      ],
      highlight: true,
    },
    {
      name: "Enterprise",
      desc: "Custom deployment for large organizations with strict security & scale demands.",
      price: annual ? 499 : 599,
      features: [
        "Unlimited team members",
        "Unlimited data warehouse sync",
        "Custom trained proprietary models",
        "Zero-data retention guarantee",
        "Dedicated Customer Success Manager",
        "Custom SLA & SSO/SAML",
      ],
      highlight: false,
    },
  ];

  return (
    <section id="pricing" className="py-28 bg-[#090D16] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-800/50 text-indigo-400 text-xs font-semibold mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Transparent Pricing</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Simple, Predictable Plans for Every Team
          </h2>
          <p className="text-slate-400 text-base md:text-lg mb-8">
            Start free for 14 days. No credit card required.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="inline-flex items-center gap-3 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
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
              Annual Billing
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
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
              className={`rounded-3xl p-8 flex flex-col justify-between relative transition ${
                plan.highlight
                  ? 'bg-gradient-to-b from-indigo-950/90 via-slate-900 to-slate-950 border-2 border-indigo-500 shadow-2xl shadow-indigo-600/20 scale-105 md:-translate-y-2'
                  : 'bg-slate-900/60 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-xs font-bold shadow-md">
                  Most Popular
                </div>
              )}

              <div>
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-xs mb-6 min-h-[36px]">{plan.desc}</p>

                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl md:text-5xl font-extrabold text-white font-mono">
                    ${plan.price}
                  </span>
                  <span className="text-xs text-slate-400">/ month {annual ? 'billed annually' : ''}</span>
                </div>

                <div className="space-y-3 pt-6 border-t border-slate-800 mb-8">
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3 text-xs text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="#pricing"
                className={`w-full py-3.5 rounded-xl font-medium text-sm transition flex items-center justify-center gap-2 ${
                  plan.highlight
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30'
                    : 'bg-slate-800 hover:bg-slate-700 text-white'
                }`}
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
