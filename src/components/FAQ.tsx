import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: &quot;How does NexusAI connect to our existing database?&quot;,
      answer: &quot;NexusAI offers secure, read-only connectors for PostgreSQL, MySQL, Snowflake, BigQuery, Redshift, and Databricks. Setup takes under 5 minutes with OAuth or encrypted connection strings.&quot;
    },
    {
      question: &quot;Is our company data secure and private?&quot;,
      answer: &quot;Yes. We are SOC-2 Type II certified. Your data is never used to train public foundational LLMs. All queries are encrypted in transit (TLS 1.3) and at rest (AES-256).&quot;
    },
    {
      question: &quot;Do team members need to know SQL to use NexusAI?&quot;,
      answer: &quot;Not at all! Our natural language parser converts plain English prompts directly into optimized SQL queries behind the scenes, making BI accessible to every department.&quot;
    },
    {
      question: &quot;Can I cancel or change my subscription anytime?&quot;,
      answer: &quot;Yes, you can upgrade, downgrade, or cancel your subscription instantly from your billing dashboard with zero hidden termination fees.&quot;
    },
    {
      question: &quot;Do you offer custom enterprise deployments?&quot;,
      answer: &quot;Yes, our Enterprise tier includes dedicated VPC deployment, custom LLM fine-tuning on your proprietary historical datasets, and SLA guarantees.&quot;
    }
  ];

  return (
    <section id="faq" className="py-24 bg-slate-950 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-3">
            Got Questions?
          </h2>
          <p className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
            Frequently Asked Questions
          </p>
          <p className="text-slate-400 text-lg">
            Everything you need to know about NexusAI security, billing, and technical architecture.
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
                  className="w-full flex items-center justify-between p-6 text-left font-semibold text-white hover:text-indigo-300 transition"
                >
                  <span className="text-base sm:text-lg">{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-indigo-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-slate-300 text-sm sm:text-base leading-relaxed border-t border-slate-800/50 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};