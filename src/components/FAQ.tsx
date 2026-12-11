import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How secure is my corporate database when connected to CognitiveIQ?",
      a: "We take security extremely seriously. CognitiveIQ is SOC 2 Type II certified and GDPR compliant. All data is encrypted in transit and at rest using AES-256. We also offer zero-data-retention options and private VPC / on-premise deployment for enterprise accounts."
    },
    {
      q: "Do team members need to know SQL to use the platform?",
      a: "Not at all. The core superpower of CognitiveIQ is its natural language query engine. Anyone on your marketing, product, or executive team can type questions in plain English and instantly receive clean charts, summaries, and SQL breakdowns."
    },
    {
      q: "How long does it take to set up initial integrations?",
      a: "Most data warehouses like Snowflake, BigQuery, and Postgres can be connected in under 5 minutes through our secure OAuth connectors or read-only connection strings."
    },
    {
      q: "Can I cancel my subscription at any time?",
      a: "Yes. You can cancel your subscription instantly from your workspace settings with a single click. There are no long-term lock-ins for monthly plans."
    },
    {
      q: "What kind of support is included during the free trial?",
      a: "All trial users have access to 24/7 live chat support, documentation, and automated onboarding walkthroughs to ensure you get immediate value."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 uppercase tracking-wider">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Everything you need to know about the product and billing.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-semibold text-white text-base">
                    {faq.q}
                  </span>
                  <div className="p-1 rounded-lg bg-slate-800 text-slate-300 flex-shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 pt-4">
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
