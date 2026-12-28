import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How long does it take to connect my data warehouse?",
      a: "Most data warehouses like Snowflake, BigQuery, or PostgreSQL take less than 2 minutes to connect using our secure read-only OAuth or connection string integration."
    },
    {
      q: "Is my company's data secure and compliant?",
      a: "Yes. CogniPulse is SOC-2 Type II certified, GDPR compliant, and HIPAA ready. All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We never train public models on your proprietary data."
    },
    {
      q: "How accurate are the AI revenue and churn predictions?",
      a: "Our deep learning forecasting models achieve an average predictive accuracy of 99.4% across established SaaS and e-commerce enterprises after a 14-day calibration period."
    },
    {
      q: "Can I cancel my subscription at any time?",
      a: "Yes, you can cancel your subscription instantly from your billing dashboard with zero cancellation fees or hidden lock-ins."
    },
    {
      q: "Do you offer custom AI model training for enterprise accounts?",
      a: "Yes. Enterprise tier customers receive dedicated GPU clusters to train bespoke transformer models fine-tuned specifically on their proprietary business metrics."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-slate-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-3">Got Questions?</h2>
          <p className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Frequently Asked Questions
          </p>
          <p className="text-slate-400 text-lg">
            Everything you need to know about the product and billing.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden transition"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left font-bold text-white text-base sm:text-lg hover:text-indigo-400 transition"
              >
                <span>{faq.q}</span>
                {openIndex === idx ? (
                  <ChevronUp className="w-5 h-5 text-indigo-400 shrink-0 ml-4" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 shrink-0 ml-4" />
                )}
              </button>
              {openIndex === idx && (
                <div className="px-6 pb-6 text-slate-300 text-sm leading-relaxed border-t border-slate-800/60 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}