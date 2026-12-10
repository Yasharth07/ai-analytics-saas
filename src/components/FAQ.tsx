import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How long does it take to connect our data warehouse?",
      answer: "Setup takes less than 2 minutes. We offer native read-only secure connectors for Snowflake, BigQuery, PostgreSQL, Redshift, and Databricks. Your data never leaves your infrastructure; our neural copilot queries metadata schemas securely."
    },
    {
      question: "Is my company data secure and compliant?",
      answer: "Yes. CognitivePulse is SOC-2 Type II certified and GDPR compliant. We do not use your proprietary business data to train public foundation models. All telemetry streams are encrypted in transit and at rest using AES-256."
    },
    {
      question: "Can non-technical team members use the AI query copilot?",
      answer: "Absolutely. Product managers, founders, and marketing leads can ask complex business questions in plain English without knowing SQL. The AI instantly translates prompts into optimized queries and intuitive charts."
    },
    {
      question: "What happens after my 14-day free trial?",
      answer: "You can choose any of our paid plans or your account automatically transitions to our free community tier. No surprise charges, and you can cancel anytime with a single click."
    },
    {
      question: "Do you support custom enterprise LLM deployments?",
      answer: "Yes! Our Enterprise Neural plan supports custom fine-tuned models hosted in your dedicated VPC with air-gapped security requirements."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400 bg-cyan-950/80 border border-cyan-800 px-3.5 py-1.5 rounded-full">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-300">
            Everything you need to know about the product, billing, and security.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-semibold text-white text-base sm:text-lg flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-slate-300 text-sm sm:text-base leading-relaxed border-t border-slate-800/60 pt-4">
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