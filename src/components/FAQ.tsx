import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How secure is my company data with OmniPulse?",
      a: "We take security extremely seriously. OmniPulse is SOC-2 Type II certified, GDPR compliant, and utilizes AES-256 encryption. We never use your private queries or database rows to train public AI models."
    },
    {
      q: "How long does setup take?",
      a: "Most teams connect their data warehouse (Snowflake, BigQuery, Postgres) or billing provider (Stripe) in under 5 minutes using our one-click secure OAuth integrations."
    },
    {
      q: "Do I need a data engineer to write SQL queries?",
      a: "Not at all! OmniPulse AI translates your plain English questions into optimized SQL queries instantly, allowing anyone on your product, marketing, or executive team to analyze data."
    },
    {
      q: "Can I cancel my subscription at any time?",
      a: "Yes, absolutely. You can cancel your subscription directly from your billing dashboard with a single click. No cancellation fees or long-term lock-ins for monthly plans."
    },
    {
      q: "What data sources do you support?",
      a: "We support Snowflake, BigQuery, Redshift, PostgreSQL, MySQL, Stripe, HubSpot, Salesforce, and over 100+ standard SaaS connectors via our secure pipeline partner."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-slate-950 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-300 text-xs font-semibold mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            Everything you need to know about getting started with OmniPulse AI.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-bold text-white text-base sm:text-lg">{faq.q}</span>
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center flex-shrink-0 text-slate-400">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-slate-300 text-sm sm:text-base leading-relaxed border-t border-slate-800/60 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}