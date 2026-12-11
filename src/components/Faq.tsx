import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How secure is CognitivePulse with our data warehouse?",
      a: "We utilize SOC2 Type II certified infrastructure with AES-256 encryption at rest and in transit. We maintain a strict zero-data retention policy for AI model training, meaning your raw warehouse data never trains public LLMs."
    },
    {
      q: "How long does onboarding and data warehouse setup take?",
      a: "Most teams connect Snowflake, BigQuery, or PostgreSQL in under 3 minutes via secure OAuth or IAM role assumption. Initial autonomous model training completes in less than 15 minutes."
    },
    {
      q: "Can non-technical team members use natural language queries?",
      a: "Yes! CognitivePulse features an intuitive conversational BI assistant designed specifically for business users, executives, and customer success teams who don't know SQL."
    },
    {
      q: "What data warehouses are supported?",
      a: "We support Snowflake, Google BigQuery, Amazon Redshift, Databricks, PostgreSQL, MySQL, and modern data stack sync tools like Fivetran and Stitch."
    },
    {
      q: "Can I cancel my subscription at any time?",
      a: "Yes, all monthly and annual plans can be canceled directly from your billing dashboard with no hidden cancellation fees."
    },
  ];

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-28 bg-[#090D16] border-t border-slate-800/80">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-800/50 text-indigo-400 text-xs font-semibold mb-4">
            <HelpCircle className="w-4 h-4" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            Everything you need to know about security, deployment, and AI accuracy.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden transition"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 font-semibold text-white text-base md:text-lg hover:text-indigo-300 transition"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                    openIndex === idx ? 'rotate-180 text-indigo-400' : ''
                  }`}
                />
              </button>
              {openIndex === idx && (
                <div className="px-6 pb-6 text-slate-400 text-sm md:text-base leading-relaxed border-t border-slate-800/60 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
