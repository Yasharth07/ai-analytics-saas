import React, { useState } from 'react';
import { Check, Sparkles, ArrowRight } from 'lucide-react';

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: "Starter",
      desc: "Ideal for early-stage startups and founding data teams.",
      priceMonthly: 49,
      priceAnnual: 39,
      features: [
        "Up to 3 team members",
        "1 Data Source (Stripe or Postgres)",
        "Basic AI Chat Queries (500/mo)",
        "Daily automated data sync",
        "Email & community support"
      ],
      popular: false,
      cta: "Start Free Trial"
    },
    {
      name: "Growth AI",
      desc: "For scaling SaaS companies needing predictive intelligence.",
      priceMonthly: 149,
      priceAnnual: 119,
      features: [
        "Up to 15 team members",
        "Unlimited Data Sources (Snowflake, Stripe, etc.)",
        "Unlimited AI Chat & Auto-SQL",
        "Predictive Churn & LTV Modeling",
        "Slack & Webhook instant alerts",
        "Priority 24/7 support"
      ],
      popular: true,
      cta: "Start Free Trial"
    },
    {
      name: "Enterprise",
      desc: "Advanced governance, custom models, and dedicated support.",
      priceMonthly: 399,
      priceAnnual: 329,
      features: [
        "Unlimited team members",
        "Custom LLM fine-tuning on your warehouse",
        "Dedicated Customer Success Manager",
        "SOC-2 Type II custom addendums & BAA",
        "Custom data retention policies",
        "99.99% Uptime SLA"
      ],
      popular: false,
      cta: "Contact Sales"
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-[#020617] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transparent Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Simple Plans, Powerful AI Insights
          </h2>
          <p className="text-slate-300 text-base sm:text-lg mb-8">
            Start with a 14-day free trial. No credit card required.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="inline-flex items-center gap-3 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition ${!annual ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-2 ${annual ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
            >
              <span>Annual Billing</span>
              <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500 text-slate-950 rounded-full">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((p, i) => (
            <div 
              key={i} 
              className={`bg-slate-900 rounded-3xl p-8 border flex flex-col justify-between relative transition shadow-xl ${p.popular ? 'border-indigo-500 ring-2 ring-indigo-500/30' : 'border-slate-800'}`}
            >
              {p.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-sky-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                  MOST POPULAR
                </div>
              )}

              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{p.name}</h3>
                <p className="text-slate-400 text-sm mb-6 min-h-[40px]">{p.desc}</p>
                
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white">
                    ${annual ? p.priceAnnual : p.priceMonthly}
                  </span>
                  <span className="text-slate-400 text-sm">/month</span>
                </div>

                <div className="space-y-4 mb-8 pt-6 border-t border-slate-800">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">What&apos;s included:</p>
                  {p.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className={`w-full py-4 rounded-xl font-semibold text-sm transition flex items-center justify-center gap-2 shadow-lg ${p.popular ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30' : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'}`}>
                <span>{p.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}