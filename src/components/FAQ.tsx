import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How secure is my data warehouse connection?",
      answer: "NexusAI connects securely via read-only credentials with SSL/TLS encryption. We are SOC2 Type II certified and GDPR compliant. We never store raw PII data and never train public foundational LLM models on your private corporate databases."
    },
    {
      question: "How long does setup and data warehouse integration take?",
      answer: "Most teams connect Snowflake, BigQuery, Redshift, or PostgreSQL in under 60 seconds. Simply paste your read-only connection string, and NexusAI automatically maps schemas and metadata instantly."
    },
    {
      question: "Can non-technical team members use the SQL Copilot?",
      answer: "Yes! That is the core superpower of NexusAI. Product managers, marketers, and executives can ask questions in plain English, and the AI translates them into optimized SQL queries and generates visual charts."
    },
    {
      question: "Can I cancel or change my subscription anytime?",
      answer: "Absolutely. You can upgrade, downgrade, or cancel your plan at any time directly from your workspace billing dashboard with zero cancellation fees."
    },
    {
      question: "Do you offer custom enterprise security or on-prem deployments?",
      answer: "Yes, our Enterprise tier supports custom VPC deployments, SAML/SSO integrations (Okta, Azure AD), dedicated account managers, and custom fine-tuned LLM models for regulated industries."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-[#090D16] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-300 text-lg">
            Everything you need to know about NexusAI security, pricing, and deployment.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-slate-900/60 rounded-2xl border border-slate-800 overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-white hover:text-indigo-400 transition"
                >
                  <span className="text-base sm:text-lg">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-indigo-400' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-slate-300 text-sm leading-relaxed border-t border-slate-800/60 pt-4">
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
