import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How secure is our enterprise data with CognitiveAI?',
      answer: 'We maintain SOC2 Type II certification, end-to-end AES-256 encryption, and a strict zero-retention LLM policy. Your raw data is never used to train public foundational AI models.',
    },
    {
      question: 'How long does it take to connect our data warehouse?',
      answer: 'Most data warehouses like Snowflake, BigQuery, and PostgreSQL take under 5 minutes to connect using our secure OAuth or read-only credential integrations.',
    },
    {
      question: 'Can non-technical team members use the natural language query?',
      answer: 'Yes! That is the core advantage of CognitiveAI. Anyone in marketing, sales, or executive leadership can ask questions in plain English without knowing SQL.',
    },
    {
      question: 'Can I cancel or change my subscription anytime?',
      answer: 'Absolutely. You can upgrade, downgrade, or cancel your subscription directly from your billing dashboard with no cancellation penalties.',
    },
    {
      question: 'Do you offer custom enterprise deployment options?',
      answer: 'Yes, our Enterprise plan includes dedicated VPC deployment, custom LLM fine-tuning, and tailored data pipeline engineering.',
    },
  ];

  return (
    <section id="faq" className="py-28 bg-[#030712] relative">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
            Got Questions? We Have Answers.
          </h2>
          <p className="text-slate-400 text-base md:text-lg">
            Everything you need to know about the product, security, and billing.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-semibold text-white hover:text-indigo-400 transition"
                >
                  <span className="text-base md:text-lg">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-indigo-400' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-slate-300 text-sm md:text-base leading-relaxed border-t border-slate-800/60 pt-4">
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
