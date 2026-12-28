import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "How secure is NexusAI with our enterprise database?",
    answer: "NexusAI is SOC2 Type II and HIPAA compliant. We use zero-retention LLM APIs, column-level security masking, and role-based access control (RBAC). Your raw database credentials never leave encrypted secure enclaves."
  },
  {
    question: "Which data warehouses and SQL dialects are supported?",
    answer: "We natively support Snowflake, Google BigQuery, Amazon Redshift, PostgreSQL, MySQL, Databricks, and SQLite. Our natural language parser automatically adapts to your specific schema and dialect."
  },
  {
    question: "Do I need to know SQL to use NexusAI?",
    answer: "Not at all! NexusAI is designed specifically for business stakeholders, product managers, and executives who can type questions in plain English. However, data analysts also love it for generating rapid base SQL queries."
  },
  {
    question: "Can I try NexusAI before purchasing a subscription?",
    answer: "Yes! We offer a full-featured 14-day free trial with no credit card required. You can connect your warehouse and start querying immediately."
  },
  {
    question: "How accurate is the AI in generating correct queries?",
    answer: "NexusAI achieves a 99.4% accuracy rate across enterprise benchmarks. It features self-correcting validation loops that verify query syntax against your schema before execution."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-slate-900 text-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold border border-indigo-500/20 mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Got Questions? We&apos;ve Got Answers
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Everything you need to know about security, data integration, and pricing.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden transition"
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-semibold text-base sm:text-lg text-white hover:text-indigo-400 transition"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-indigo-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-slate-300 text-sm sm:text-base leading-relaxed border-t border-slate-900/80 pt-4">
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
