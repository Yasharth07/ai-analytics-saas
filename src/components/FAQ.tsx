import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "How secure is my data with Nexus AI?",
      a: "We take security extremely seriously. Nexus is SOC-2 Type II certified, uses end-to-end AES-256 encryption, and never uses your proprietary business data to train public LLM models."
    },
    {
      q: "How long does setup and integration take?",
      a: "Most teams connect their data warehouses (Snowflake, Postgres, BigQuery) and BI tools in under 5 minutes using our one-click secure OAuth connectors."
    },
    {
      q: "Can non-technical team members use Nexus?",
      a: "Yes! That is our core mission. Anyone in your company can ask questions in natural English and receive instant visualizations without knowing SQL."
    },
    {
      q: "What data sources do you support?",
      a: "We support over 50+ data sources including PostgreSQL, MySQL, Snowflake, BigQuery, Redshift, Stripe, Salesforce, HubSpot, and custom REST APIs."
    },
    {
      q: "Can I cancel my subscription anytime?",
      a: "Yes, all plans are month-to-month or annual with no lock-in contracts. You can cancel or change your plan anytime right from your dashboard."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-[#0B0F19] border-t border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-semibold mb-4 border border-purple-500/20">
            <HelpCircle className="w-3.5 h-3.5" /> Got Questions?
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-lg">
            Everything you need to know about the product and billing.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx}
                className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition"
              >
                <button 
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <span className="text-base md:text-lg font-bold text-white">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-slate-300 text-sm md:text-base leading-relaxed border-t border-slate-800/60 pt-4">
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
