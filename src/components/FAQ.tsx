import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How secure is my company data when connected to Nexus AI?",
      answer: "We take security extremely seriously. Nexus AI is SOC-2 Type II and GDPR compliant. All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We never use your proprietary data to train public LLM models."
    },
    {
      question: "How long does the setup process take?",
      answer: "Most data warehouses or analytics tools (Snowflake, BigQuery, Stripe, PostgreSQL) can be connected in under 5 minutes using our secure 1-click native connectors."
    },
    {
      question: "Can I cancel my subscription at any time?",
      answer: "Yes, absolutely. You can cancel your subscription directly from your billing dashboard with a single click. No cancellation fees or lengthy phone calls required."
    },
    {
      question: "Do your AI models require SQL knowledge to operate?",
      answer: "Not at all. Our Autonomous SQL Generator allows anyone on your team to ask complex questions in plain English and instantly receive charts, tables, and insights."
    },
    {
      question: "Do you offer custom enterprise deployments?",
      answer: "Yes! For enterprise customers, we offer dedicated VPC deployments, custom fine-tuned neural network models, and bespoke data pipeline integrations. Contact our sales team for details."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-400 text-base">
            Everything you need to know about Nexus AI platform, security, and billing.
          </p>
        </div>

        {/* Accordion list */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left font-semibold text-white hover:text-indigo-400 transition"
                >
                  <span className="text-base sm:text-lg">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-indigo-400' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-slate-300 text-sm sm:text-base leading-relaxed border-t border-slate-800/60 pt-4">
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
}